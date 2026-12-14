/* UI controller */
(function () {
  const W = window.WCP;
  const { norm, esc } = W;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

  const S = {
    db: null,
    idx: null,
    parties: [],
    curId: null,
    design: { ...W.DEFAULT_DESIGN },
    designImg: null,
    tpl: { ...W.PRESETS[0] },
    view: "plan",
    browse: "wines",
    pending: null,
    outline: false,
    plan: null,
    backup: null,
    ov: W.EMPTY_OVERRIDES(),
    edb: null,
  };

  function rebuild() {
    S.edb = W.applyOverrides(S.db, S.ov);
    S.idx = W.buildIndex(S.edb);
  }

  const uid = () => Math.random().toString(36).slice(2, 10);
  const P = () => S.parties.find((p) => p.id === S.curId);

  function newParty(title) {
    return {
      id: uid(), title: title || "", date: "", guests: 8, pour: 2, cheeseOz: 4,
      wines: [], cheeses: [], condiments: [],
      targetCheeses: 5, targetCondiments: 6, targetWines: 3,
      suggest: true, onlyOwnedCondiments: false, pairOv: {},
    };
  }

  /* ---------- persistence ---------- */
  let saveTimer = null;
  function saveSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      W.store.set("parties", S.parties);
      W.store.set("cur", S.curId);
      W.store.set("design", S.design);
      W.store.set("tpl", S.tpl);
    }, 250);
  }
  function invalidate() {
    S.plan = null;
  }
  function getPlan() {
    if (!S.plan) S.plan = W.plan(S.edb, S.idx, P());
    return S.plan;
  }
  function toast(msg, ms) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), ms || 2600);
  }

  /* ---------- boot ---------- */
  async function init() {
    S.db = (await W.store.get("db")) || null;
    if (!S.db) {
      S.db = W.buildSeedDb();
      await W.store.set("db", S.db);
    }
    S.ov = { ...W.EMPTY_OVERRIDES(), ...((await W.store.get("overrides")) || {}) };
    rebuild();
    S.backup = (await W.store.get("dbBackup")) || null;
    /* one-time reset: open index.html?reset=parties to forget saved parties (wines, cheeses, condiments, party details).
       The pairing database, local pairing edits and card design are left alone. */
    if (new URLSearchParams(location.search).get("reset") === "parties") {
      await W.store.del("parties");
      await W.store.del("cur");
      const u = new URL(location.href);
      u.searchParams.delete("reset");
      history.replaceState(null, "", u.pathname + u.search + u.hash);
    }
    S.parties = (await W.store.get("parties")) || [];
    if (!S.parties.length) S.parties = [newParty()];
    S.curId = (await W.store.get("cur")) || S.parties[0].id;
    if (!P()) S.curId = S.parties[0].id;
    const savedDesign = (await W.store.get("design")) || {};
    S.design = { ...W.DEFAULT_DESIGN, ...(savedDesign.frame === undefined ? {} : savedDesign) };
    S.designImg = (await W.store.get("designImg")) || null;
    const t = await W.store.get("tpl");
    if (t && t.id !== "5829") S.tpl = { ...S.tpl, ...t };

    fillDatalists();
    fillSelects();
    bind();
    renderAll();
    W.store.persist();
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  function fillDatalists() {
    const opt = (arr) => arr.map((x) => `<option value="${esc(x.name)}">`).join("");
    $("#dlWines").innerHTML = opt(S.db.wines);
    $("#dlCheeses").innerHTML = opt(S.db.cheeses);
    $("#dlConds").innerHTML = opt(S.db.condiments);
  }

  function fillSelects() {
    const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => `<option>${a + i}</option>`).join("");
    $("#pTargetCheeses").innerHTML = range(2, 12);
    $("#pTargetCond").innerHTML = range(2, 12);
    $("#tPreset").innerHTML = W.PRESETS.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
  }

  /* ---------- navigation ---------- */
  function show(view) {
    S.view = view;
    const det = $("#partyDetails");
    const slot = view === "menu" ? $("#menuPartySlot") : view === "plan" ? $("#planPartySlot") : null;
    if (slot && det.parentElement !== slot) slot.appendChild(det);
    $$("#tabs button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + view));
    window.scrollTo(0, 0);
    if (view === "menu") renderMenu();
    if (view === "cards") renderCards();
    if (view === "library") renderLibrary();
  }

  /* ---------- helpers ---------- */
  function resolve(map, text) {
    const k = norm(text);
    if (!k) return { info: null, candidates: [], exact: false };
    if (map.has(k)) return { info: map.get(k), candidates: [], exact: true };
    const c = [...map.entries()].filter(([kk]) => kk.includes(k) || k.includes(kk)).map(([, v]) => v);
    return { info: c.length === 1 ? c[0] : null, candidates: c, exact: false };
  }
  const stars = (n) => "\u2605".repeat(n) + "\u2606".repeat(Math.max(0, 5 - n));
  const meta = (...a) => a.filter(Boolean).join(" \u00b7 ");

  /* ---------- PLAN view ---------- */
  function renderPlan() {
    const p = P();
    $("#partySel").innerHTML = S.parties
      .map((x) => `<option value="${x.id}"${x.id === p.id ? " selected" : ""}>${esc(x.title || "Untitled party")}${x.date ? " (" + esc(x.date) + ")" : ""}</option>`)
      .join("");
    $("#pTitle").value = p.title;
    $("#pDate").value = p.date;
    $("#pGuests").value = p.guests;
    $("#pPour").value = String(p.pour);
    $("#pCheeseOz").value = String(p.cheeseOz);
    $("#pTargetCheeses").value = String(p.targetCheeses);
    $("#pSuggest").checked = p.suggest !== false;
    $("#pTargetCond").value = String(p.targetCondiments);
    $("#pOnlyOwned").checked = !!p.onlyOwnedCondiments;
    $("#pTargetWines").value = String(p.targetWines || 3);
    updatePartyBrief();
    renderLists();
  }

  function renderLists() {
    const p = P();
    const chip = (label, sub, btn, bad) =>
      `<span class="chip${bad ? " bad" : ""}">${esc(label)}${sub ? ` <span class="sub">${esc(sub)}</span>` : ""}<button ${btn} aria-label="Remove">&times;</button></span>`;
    $("#wineChips").innerHTML = p.wines
      .map((w) => {
        const known = S.idx.wines.has(norm(w.style));
        return chip(w.label || w.style, known ? (w.label ? w.style : "") : "not in database anymore", `data-action="rmWine" data-id="${w.id}"`, !known);
      })
      .join("");
    $("#cheeseChips").innerHTML = p.cheeses.map((n, i) => chip(n, "", `data-action="rmCheese" data-i="${i}"`)).join("");
    $("#condChips").innerHTML = p.condiments.map((n, i) => chip(n, "", `data-action="rmCond" data-i="${i}"`)).join("");
    $("#wineEmpty").hidden = p.wines.length > 0;
    $("#cheeseEmpty").hidden = p.cheeses.length > 0;
    $("#condEmpty").hidden = p.condiments.length > 0;
    $("#targetWinesRow").hidden = !(p.wines.length === 0 && (p.cheeses.length > 0 || p.condiments.length > 0));    renderSuggestions();
  }

  function updatePartyBrief() {
    const p = P();
    const bits = [p.title, p.date, p.guests ? p.guests + " guests" : ""].filter(Boolean);
    $("#partyBrief").textContent = bits.length ? "\u00b7 " + bits.join(" \u00b7 ") : "";
  }

  /* Suggestions: whatever is picked in any category produces suggestions in the other two.
     They are listed apart from the menu and only join it (and the cards) once the user adds them. */
  function suggestionsMarkup(plan) {
    const sg = plan.suggestions || { wines: [], cheeses: [], condiments: [] };
    /* each suggestion is its own row: name first, the reasons as quiet supporting lines, a clear Add button */
    const whyText = (w) => w.replace(/^with /, "Pairs with ").replace(/^for /, "Fills the gap for ");
    const group = (title, list, action, attr) =>
      list.length
        ? `<div class="sugroup"><div class="sugtitle">${title}</div><ul class="suglist">${list
            .map((x) => `<li class="sugrow"><div class="sugmain"><b class="sugname">${esc(x.name)}</b>${x.why.map((w) => `<div class="sugwhy">${esc(whyText(w))}</div>`).join("")}</div><button type="button" class="btn small" data-action="${action}" data-${attr}="${esc(x.name)}" aria-label="Add ${esc(x.name)}">Add</button></li>`)
            .join("")}</ul></div>`
        : "";    let html = group("Wines to consider", sg.wines, "addSuggestedWine", "wine") + group("Cheeses to consider", sg.cheeses, "addSuggestedCheese", "name") + group("Condiments to consider", sg.condiments, "addSuggestedCond", "name");
    if (html) html = `<p class="hint">Based on what you picked. These are not on your menu or cards until you tap to add them.</p>` + html;
    const blanks = (plan.gaps || []).filter((g) => g.state === "blank").map((g) => `${g.cheese} (${g.kind})`);
    if (blanks.length) html += `<div class="alert">The database has no pairing for: ${esc(blanks.join(", "))}. Those cards get a blank; fill it on the <a href="#" data-action="goMenu">Menu</a> tab.</div>`;
    return html;
  }

  function renderSuggestions() {
    const box = $("#suggestions");
    if (!box) return;
    const plan = getPlan();
    if (plan.empty) {
      box.innerHTML = `<p class="hint">Pick anything above: a wine, a cheese or a condiment. None of them is required. Whatever you pick, the app suggests the other two here.</p>`;
      return;
    }
    box.innerHTML = suggestionsMarkup(plan) || `<p class="hint">Nothing more to suggest. What you picked covers each other well.</p>`;
  }
  /* ---------- dropdown pickers (chevron next to each add box) ---------- */
  const COMBO = {
    wines: { input: "#wineStyle", map: () => S.idx.wines, sub: (x) => meta(x.type, x.body), have: () => new Set(), pick: (name) => { $("#wineStyle").value = name; addWine(); } },
    cheeses: { input: "#cheeseIn", map: () => S.idx.cheeses, sub: (x) => meta(x.milk, x.texture), have: () => new Set(P().cheeses.map(norm)), pick: (name) => { $("#cheeseIn").value = name; addToList("#cheeseIn", S.idx.cheeses, "cheeses", "cheese"); } },
    condiments: { input: "#condIn", map: () => S.idx.condiments, sub: (x) => x.category || "", have: () => new Set(P().condiments.map(norm)), pick: (name) => { $("#condIn").value = name; addToList("#condIn", S.idx.condiments, "condiments", "condiment"); } },
  };
  function fillCombo(box, filtered) {
    const c = COMBO[box.dataset.combo];
    const q = filtered ? norm($(c.input).value) : "";
    const have = c.have();
    const items = [...c.map().values()].filter((x) => !q || norm(x.name).includes(q)).sort((a, b) => a.name.localeCompare(b.name));
    $(".combo-list", box).innerHTML = items.length
      ? items.map((x) => `<button type="button" role="option" class="combo-item${have.has(norm(x.name)) ? " on" : ""}" data-name="${esc(x.name)}">${esc(x.name)}<span class="sub">${esc(c.sub(x))}</span>${have.has(norm(x.name)) ? ` <span class="sub">\u2713 added</span>` : ""}</button>`).join("")
      : `<div class="combo-none">No match in the database</div>`;
  }
  function setCombo(box, open, filtered) {
    const list = $(".combo-list", box);
    if (open) {
      $$(".combo").forEach((b) => b !== box && setCombo(b, false));
      fillCombo(box, filtered);
    }
    list.hidden = !open;
    $(".combo-btn", box).setAttribute("aria-expanded", String(open));
  }
  function bindCombos() {
    $$(".combo").forEach((box) => {
      $(".combo-btn", box).addEventListener("click", () => setCombo(box, $(".combo-list", box).hidden, false));
      $(COMBO[box.dataset.combo].input).addEventListener("input", () => setCombo(box, true, true));
      $(".combo-list", box).addEventListener("click", (e) => {
        const b = e.target.closest(".combo-item");
        if (!b) return;
        setCombo(box, false);
        COMBO[box.dataset.combo].pick(b.dataset.name);
      });
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".combo")) $$(".combo").forEach((b) => setCombo(b, false)); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") $$(".combo").forEach((b) => setCombo(b, false)); });
  }

  function addWine() {
    const styleIn = $("#wineStyle");
    const typed = styleIn.value.trim();
    if (!typed) return toast("Type or pick a wine style first");
    const r = resolve(S.idx.wines, typed);
    if (!r.info) {
      return toast(r.candidates.length ? "Be more specific: " + r.candidates.slice(0, 4).map((c) => c.name).join(", ") : "Not in the database. Pick a style from the list (or add it in your spreadsheet).", 4200);
    }
    let label = "";
    if (!label && !r.exact && norm(typed).includes(norm(r.info.name))) label = typed;
    P().wines.push({ id: uid(), style: r.info.name, label });
    styleIn.value = "";
    styleIn.focus();
    changed();
  }

  function addToList(inputId, map, listKey, noun) {
    const input = $(inputId);
    const r = resolve(map, input.value);
    if (!input.value.trim()) return;
    if (!r.info) return toast(r.candidates.length ? "Be more specific: " + r.candidates.slice(0, 4).map((c) => c.name).join(", ") : `That ${noun} is not in the database.`, 4200);
    const list = P()[listKey];
    if (!list.some((n) => norm(n) === norm(r.info.name))) list.push(r.info.name);
    input.value = "";
    changed();
  }

  function changed() {
    invalidate();
    saveSoon();
    renderLists();
    if (S.view === "menu") renderMenu();
    if (S.view === "cards") renderCards();
  }

  /* ---------- MENU view ---------- */
  function renderMenu() {
    const out = $("#menuOut");
    const plan = getPlan();
    const p = P();
    if (plan.empty) {
      out.innerHTML = `<div class="panel"><p>Pick any wine, cheese or condiment on the <a href="#" data-action="goPlan">Plan</a> tab (all three are optional) and the menu builds itself.</p></div>`;
      return;
    }
    const dateStr = p.date ? new Date(p.date + "T12:00:00").toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "";
    let html = `<div class="menuhead"><h1>${esc(p.title || "Wine & Cheese Night")}</h1><div class="sub">${esc(meta(dateStr, p.guests + " guests"))}</div></div>`;

    const unknown = [...plan.unknown.wines, ...plan.unknown.cheeses, ...plan.unknown.condiments];
    if (unknown.length) html += `<div class="alert noprint">These items are no longer in the database and were skipped: ${esc(unknown.join(", "))}.</div>`;
    plan.warnings.forEach((w) => {
      html += `<div class="alert noprint"><b>${esc(w.text)}</b> ${esc(w.fix)}</div>`;
    });

    if ((plan.gaps || []).length) {
      const wineOpts = [...S.idx.wines.values()].sort((a, b) => a.name.localeCompare(b.name)).map((w) => `<option>${esc(w.name)}</option>`).join("");
      const condOpts = [...S.idx.condiments.values()].sort((a, b) => a.name.localeCompare(b.name)).map((w) => `<option>${esc(w.name)}</option>`).join("");
      html += `<div class="panel gaps attention noprint"><h3 style="margin-top:0">Needs your attention</h3>`;
      plan.gaps.forEach((g) => {
        if (g.kind === "wine" && g.state === "suggested") {
          const best = g.suggestions[0];
          html += `<div class="gap"><b>${esc(g.cheese)}</b>: none of your wines pair with it, so its card shows the best match from the database, <b>${esc(best)}</b>${g.suggestions.length > 1 ? ` (also ${esc(g.suggestions.slice(1).join(", "))})` : ""}.
            <button class="btn small" data-action="addSuggestedWine" data-wine="${esc(best)}">Add ${esc(best)} to my wines</button></div>`;
        } else if (g.kind === "wine") {
          html += `<div class="gap blankgap"><b>${esc(g.cheese)}</b>: the database has no wine pairing for this cheese, so its card has a <span class="blank">blank</span>. Choose a wine to save a local pairing on this device:
            <span class="row gap wrap"><select>${wineOpts}</select><button class="btn small" data-action="saveGap" data-kind="wine" data-cheese="${esc(g.cheese)}">Save pairing</button></span></div>`;
        } else if (g.state === "suggested") {
          html += `<div class="gap"><b>${esc(g.cheese)}</b>: none of your listed condiments suit it; its card shows the best from the database (${esc(g.suggestions.join(", "))}).
            <button class="btn small" data-action="addSuggestedCond" data-name="${esc(g.suggestions[0])}">Add ${esc(g.suggestions[0])} to my condiments</button></div>`;
        } else {
          html += `<div class="gap blankgap"><b>${esc(g.cheese)}</b>: the database has no condiment pairing for this cheese, so its card has a <span class="blank">blank</span>. Choose a condiment to save a local pairing:
            <span class="row gap wrap"><select>${condOpts}</select><button class="btn small" data-action="saveGap" data-kind="condiment" data-cheese="${esc(g.cheese)}">Save pairing</button></span></div>`;
        }
      });
      html += `</div>`;
    }

    /* wine picker used on every pairing row (party-local override) */
    const onMenu = plan.styles.map((s) => s.name);
    const otherWines = [...S.idx.wines.values()].map((w) => w.name).filter((n) => !onMenu.includes(n)).sort((a, b) => a.localeCompare(b));
    /* Override controls stay out of sight: a tiny pencil opens them inline, on demand. */
    const pairEdit = (cheese, cur, local) =>
      `<details class="pe noprint"><summary title="${cur ? "Change this pairing" : "Choose a wine"}" aria-label="${cur ? "Change pairing for" : "Choose a wine for"} ${esc(cheese)}">${cur ? "\u270E" : "\u270E choose a wine"}</summary><div class="pe-body"><label>Wine <select class="pair-sel" data-cheese="${esc(cheese)}" aria-label="Wine for ${esc(cheese)}">${cur ? "" : `<option value="">Choose a wine</option>`}<optgroup label="On your menu">${onMenu.map((n) => `<option${n === cur ? " selected" : ""}>${esc(n)}</option>`).join("")}</optgroup><optgroup label="More wines">${otherWines.map((n) => `<option>${esc(n)}</option>`).join("")}</optgroup></select></label>${local ? `<button type="button" class="linkbtn" data-action="resetPair" data-cheese="${esc(cheese)}">Use database default</button>` : ""}</div></details>`;
    const addCheeseEdit = (wine, free) =>
      free.length
        ? `<details class="pe noprint"><summary title="Pair another cheese with this wine" aria-label="Pair another cheese with ${esc(wine)}">\u270E</summary><div class="pe-body"><label>Add cheese <select class="pair-add" data-wine="${esc(wine)}" aria-label="Pair another cheese with ${esc(wine)}"><option value="">Choose a cheese</option>${free.map((c) => `<option>${esc(c.name)}</option>`).join("")}</select></label></div></details>`
        : "";    html += `<h3>Tasting order</h3>`;
    if (!plan.styles.length) html += `<div class="panel"><p class="muted" style="margin:0">No wines on your menu yet. Add one on the Plan tab or from the suggestions below.</p></div>`;
    else if (!plan.cheeses.length) html += `<div class="panel"><p class="muted" style="margin:0">No cheeses on your menu yet. Add one on the Plan tab or from the suggestions below.</p></div>`;
    plan.flights.forEach((f, i) => {
      const st = f.style;
      const bottleIn = (st.bottles.length ? st.bottles : [{ id: "", label: "" }])
        .map((b) => `<input class="bottle-in noprint" type="text" maxlength="80" autocomplete="off" placeholder="bottle name (optional)" aria-label="Bottle name for ${esc(st.name)}" value="${esc(b.label || "")}" data-wid="${esc(b.id)}" data-style="${esc(st.name)}">`)
        .join("");
      const free = plan.cheeses.filter((c) => !f.items.some((x) => x.cheese === c.name));
      html += `<div class="flight"><div class="whead"><div class="wname">${i + 1}. <span data-wkey="${esc(st.key)}">${esc(st.label)}</span>${st.suggested ? '<span class="tag sug">suggested</span>' : ""}</div><span class="bottles">${bottleIn}</span></div>
        <div class="wmeta">${esc(meta(st.label !== st.name ? st.name : "", st.info.type, st.info.body, st.info.sweetness, st.info.notes))}${addCheeseEdit(st.name, free)}</div>`;
      if (!f.items.length) html += `<div class="pair"><span class="why">No good cheese match on this board.</span></div>`;
      f.items.forEach((it) => {
        const c = plan.cheeses.find((x) => x.name === it.cheese);
        html += `<div class="pair${it.local ? " local" : ""}"><div class="cname">${esc(it.cheese)} <span class="stars">${stars(it.score)}</span>${c && c.suggested ? '<span class="tag sug">suggested</span>' : ""}${it.local ? '<span class="tag loc" title="Your pairing for this party; the database is unchanged">your pairing</span>' : ""}${pairEdit(it.cheese, st.name, it.local)}</div>
          <div class="why">${esc(it.reason)}</div>
          ${it.condiments.length ? `<div class="with">${it.condiments.map((x) => `<span class="cond">${esc(x)}</span>`).join("")}</div>` : ""}</div>`;
      });
      html += `</div>`;
    });
    const unpaired = plan.cheeses.filter((c) => !c.wines.length);
    if (unpaired.length) {
      html += `<div class="flight"><div class="wname">Cheeses with no wine yet</div><div class="wmeta">Pick a wine for each, for this party only.</div>${unpaired.map((c) => `<div class="pair"><div class="cname">${esc(c.name)}${pairEdit(c.name, "", false)}</div></div>`).join("")}</div>`;
    }

    html += `<div class="cols2"><div class="panel"><h3 style="margin-top:0">Board order (mild to bold)</h3><ol class="list">${plan.cheeses
      .map((c) => `<li><b>${esc(c.name)}</b> <span class="muted">${esc(meta(c.info.milk, c.info.texture))}</span>${c.suggested ? '<span class="tag sug">suggested</span>' : ""}</li>`)
      .join("")}</ol></div>`;

    const byCat = {};
    plan.condiments.forEach((k) => ((byCat[k.info.category || "Other"] = byCat[k.info.category || "Other"] || []).push(k)));
    html += `<div class="panel"><h3 style="margin-top:0">Condiments to set out</h3>${
      Object.keys(byCat).length
        ? Object.entries(byCat)
            .map(([cat, arr]) => `<div class="muted" style="margin-top:6px">${esc(cat)}</div>` + arr.map((k) => `<span class="cond">${esc(k.name)}${k.suggested ? " *" : ""}</span>`).join(""))
            .join("")
        : '<div class="muted">None needed.</div>'
    }${plan.condiments.some((k) => k.suggested) ? '<div class="hint">* suggested, not on your list</div>' : ""}</div></div>`;

    const q = plan.quantities;
    html += `<div class="panel"><h3 style="margin-top:0">Shopping &amp; quantities for ${q.guests} guests</h3><div class="cols2"><div><b>Wine</b> <span class="muted">(${q.pour} oz pours)</span><ul class="list">${q.wines
      .map((w) => {
        const status = w.suggested ? `<span class="tag sug">buy ${w.need}</span>` : w.have >= w.need ? `<span class="tag own">have ${w.have}</span>` : `<span class="tag sug">have ${w.have}, need ${w.need}</span>`;
        return `<li><span data-wkey="${esc(norm(w.style))}">${esc(w.name)}</span> ${status}</li>`;
      })
      .join("")}</ul></div><div><b>Cheese</b><ul class="list">${q.cheeses
      .map((c) => `<li>${esc(c.name)} \u2013 about ${c.oz >= 16 ? (c.oz / 16).toFixed(1).replace(/\.0$/, "") + " lb" : c.oz + " oz"} ${c.suggested ? '<span class="tag sug">buy</span>' : '<span class="tag own">have</span>'}</li>`)
      .join("")}</ul></div></div>
      ${plan.condiments.some((k) => k.suggested) ? `<div><b>Condiments to buy</b><ul class="list">${plan.condiments.filter((k) => k.suggested).map((k) => `<li>${esc(k.name)}</li>`).join("")}</ul></div>` : ""}</div>`;

    const sugHtml = suggestionsMarkup(plan);
    if (sugHtml) html += `<div class="panel suggest-panel noprint"><h3 style="margin-top:0">Suggestions <span class="muted">(not on your menu yet)</span></h3>${sugHtml}</div>`;

    out.innerHTML = html;
  }

  /* ---------- CARDS view ---------- */
  function renderCardSettings() {
    const d = S.design, t = S.tpl;
    $("#dFit").value = d.fit;
    $("#dFont").value = d.font;
    $("#dAlign").value = d.align;
    $("#dBase").value = d.baseSize;
    $("#dColor").value = d.color;
    $("#dAccent").value = d.accent;
    $("#dInsetT").value = d.insetT;
    $("#dInsetR").value = d.insetR;
    $("#dInsetB").value = d.insetB;
    $("#dInsetL").value = d.insetL;
    $("#dDivider").value = d.divider;
    $("#dLayout").value = d.layout;
    $("#dFrame").value = d.frame;
    $("#dFrameInset").value = d.frameInset;
    $("#dMaxLines").value = String(d.maxLines);
    $("#dShowDesc").checked = !!d.showDesc;
    $("#dShowNotes").checked = !!d.showNotes;
    if (document.activeElement !== $("#dTip")) $("#dTip").value = d.tip;    $("#tPreset").value = W.PRESETS.some((p) => p.id === t.id) ? t.id : "custom";
    $("#tCols").value = t.cols;
    $("#tRows").value = t.rows;
    $("#tW").value = t.cellW;
    $("#tH").value = t.cellH;
    $("#tLeft").value = t.left;
    $("#tTop").value = t.top;
    $("#tHGap").value = t.hGap;
    $("#tVGap").value = t.vGap;
    $("#tFold").checked = !!t.fold;
    $("#tNote").textContent =
      t.id === "5302"
        ? "Matches the published Avery 5302 layout: 4 cards per sheet, each 3.5 x 4 in flat, folding to 2 x 3.5 in. Each card prints on both halves, the top half upside down. Do a plain-paper alignment test first."
        : t.id === "custom" ? "Custom layout: measure your sheet and enter the numbers." : "Approximate grid for this product family. Run the alignment test before printing on real stock.";  }

  function setPageStyle(kind) {
    const t = S.tpl;
    $("#pageStyle").textContent = kind === "menu" ? "@page { size: 8.5in 11in; margin: 0; }" : `@page { size: ${t.pageW}in ${t.pageH}in; margin: 0; }`;
  }

  async function renderCards() {
    renderCardSettings();
    setPageStyle("cards");
    const plan = getPlan();
    const root = $("#sheetsOut");
    const info = $("#cardsInfo");
    if (S.designImg) root.style.setProperty("--design", `url("${S.designImg}")`);
    else root.style.removeProperty("--design");

    if (plan.empty && !S.outline) {
      root.innerHTML = "";
      $("#printCardsBtn").disabled = true;
      info.textContent = "Pick a wine, cheese or condiment on the Plan tab first; cards are made from your menu.";
      return;
    }
    let cells = [];
    if (!S.outline) {
      const want = { Cheese: $("#cCheese").checked, Wine: $("#cWine").checked, Condiment: $("#cCond").checked, Tip: $("#cTip").checked };
      const copies = Math.max(1, Number($("#cCopies").value) || 1);
      W.buildCards(plan, want, S.design).forEach((c) => {
        for (let i = 0; i < copies; i++) cells.push(c);
      });
    }
    $("#printCardsBtn").disabled = !S.outline && !cells.length;
    const start = Math.max(0, (Number($("#cStart").value) || 1) - 1);
    const per = W.perSheet(S.tpl);
    root.innerHTML = W.sheetsHTML(cells, S.tpl, S.design, !!S.designImg, S.outline ? 0 : start, { outline: S.outline });
    W.scaleSheets(root);
    const token = (S.fitToken = (S.fitToken || 0) + 1);
    await W.imagesReady(root);
    if (token === S.fitToken) W.fitText(root, S.design);    const sheets = Math.ceil((cells.length + start) / per) || 1;
    const blanks = [...new Set(cells.filter((c) => c.lines.some((l) => l.blankWine || l.blankItem)).map((c) => c.title))];
    const fs = W.faceSize(S.tpl);
    info.innerHTML = S.outline
      ? "Alignment test"
      : !cells.length
      ? "No cards to print yet. Add cheeses on the Plan tab, or tick more card types under Customize cards below."
      : `${cells.length} card${cells.length === 1 ? "" : "s"} on ${sheets} sheet${sheets === 1 ? "" : "s"} (${per} per sheet). Each face is ${fs.w} x ${fs.h} in. ${S.designImg ? "Background artwork is on." : ""}` +
          (blanks.length ? ` <b style="color:#a8641a">Blank to fill in (highlighted): ${esc(blanks.join(", "))}.</b> Add a pairing on the <a href="#" data-action="goMenu">Menu</a> tab, or write it in by hand after printing.` : "");
  }

  function shrinkImage(file) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onerror = () => reject(fr.error);
      fr.onload = () => {
        if (file.type === "image/svg+xml") return resolve(fr.result);
        const img = new Image();
        img.onerror = () => reject(new Error("Could not read that image"));
        img.onload = () => {
          const max = 2400;
          const sc = Math.min(1, max / Math.max(img.width, img.height));
          if (sc === 1 && fr.result.length < 3.5e6) return resolve(fr.result);
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * sc);
          c.height = Math.round(img.height * sc);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(file.type === "image/png" ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.92));
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  function printNow(kind) {
    document.body.dataset.print = kind;
    setPageStyle(kind);
    setTimeout(() => window.print(), 80);
  }
  window.addEventListener("afterprint", () => {
    document.body.dataset.print = "";
    if (S.outline) {
      S.outline = false;
      renderCards();
    }
  });

  /* ---------- LIBRARY view ---------- */
  function renderLibrary() {
    const c = W.dbCounts(S.db);
    const stat = (n, l) => `<div class="stat"><b>${n}</b>${l}</div>`;
    $("#dbStatus").innerHTML =
      stat(c.wines, "wines") + stat(c.cheeses, "cheeses") + stat(c.condiments, "condiments") +
      stat(c.wineCheese, "wine\u2013cheese pairings") + stat(c.cheeseCondiment, "cheese\u2013condiment pairings") + stat(c.wineCondiment, "wine\u2013condiment pairings") +
      (ovCount() ? `<div class="stat"><b>${ovCount()}</b>local edits (on top)</div>` : "") + `<div class="stat"><b style="font-size:.9rem">${esc((S.db.meta && S.db.meta.source) || "")}</b>${S.db.meta && S.db.meta.updatedAt ? new Date(S.db.meta.updatedAt).toLocaleString() : ""}</div>`;
    $("#undoBtn").hidden = !S.backup;
    renderLocalEdits();
    const nOv = ovCount();
    $("#dlNote").textContent = nOv ? `Heads up: the full download includes your ${nOv} local edit${nOv === 1 ? "" : "s"}, merged in with no marking. To save just the local edits, use the download in "Your local edits".` : "";
    renderBrowse();
  }

  /* ---------- LIBRARY: local edits (device-wide pairings that sit on top of the database) ---------- */
  const OVK = {
    wineCheese: { label: "Wine + cheese", f: ["wine", "cheese"], names: ["Wine", "Cheese"], lists: ["wines", "cheeses"] },
    cheeseCondiment: { label: "Cheese + condiment", f: ["cheese", "condiment"], names: ["Cheese", "Condiment"], lists: ["cheeses", "condiments"] },
    wineCondiment: { label: "Wine + condiment", f: ["wine", "condiment"], names: ["Wine", "Condiment"], lists: ["wines", "condiments"] },
  };
  const ovKey = (k, x) => OVK[k].f.map((n) => norm(x[n])).join("|");
  const ovCount = () => Object.keys(OVK).reduce((n, k) => n + S.ov[k].length, 0);
  /* names a local edit refers to that the given database no longer has */
  function ovMissing(k, row, db) {
    const made = new Set(W.ovAdded(S.ov).map((a) => a.list + "|" + norm(a.name)));
    return OVK[k].f
      .map((fld, j) => ({ name: row[fld], ok: made.has(OVK[k].lists[j] + "|" + norm(row[fld])) || db[OVK[k].lists[j]].some((x) => norm(x.name) === norm(row[fld])) }))
      .filter((x) => !x.ok)
      .map((x) => x.name);
  }

  /* the pairing type comes from which two of wine / cheese / condiment are chosen */
  function ovInfer(w, c, k) {
    if (w && c && k) return ["wineCheese", "cheeseCondiment", "wineCondiment"];
    if (w && c) return ["wineCheese"];
    if (c && k) return ["cheeseCondiment"];
    if (w && k) return ["wineCondiment"];
    return [];
  }
  function ovHint(w, c, k) {
    const kinds = ovInfer(w, c, k);
    if (kinds.length === 3) return "All three chosen: saves three pairings (wine + cheese, cheese + condiment, wine + condiment).";
    if (kinds.length === 1) return `Saves as a ${OVK[kinds[0]].label.toLowerCase()} pairing.`;
    return "Choose two for one pairing (wine + cheese, cheese + condiment, or wine + condiment), or all three to save all three pairings at once.";
  }  /* what the form currently means: the typed new item takes the slot of its chosen type, replacing that selector */
  function ovRead() {
    const nn = $("#ovNewName").value.trim(), nt = $("#ovNewType").value;
    const v = { wine: $("#ovWine").value, cheese: $("#ovCheese").value, condiment: $("#ovCond").value };
    if (nn && nt) v[nt] = nn;
    return { v, nn, nt };
  }
  /* what is wrong with the new-item fields, if anything */
  function ovNewProblem(nn, nt) {
    if (nn && !nt) return "Choose whether the new item is a wine, a cheese or a condiment.";
    if (nt && !nn) return `You picked "${nt}" as the type of a new item but didn't type a name. Type a name, or set the type back to "Type...".`;
    if (nn && nt) {
      const other = ["wine", "cheese", "condiment"].find((t) => t !== nt && S.edb[t + "s"].some((x) => norm(x.name) === norm(nn)));
      if (other) return `"${nn}" already exists as a ${other}. Pick it from the ${other} list, or use a different name for the new ${nt}.`;
    }
    return "";
  }
  /* other local edits that use an item this edit created */
  function ovDependents(row) {
    if (!row || !row.added) return [];
    const name = row[row.added];
    if (S.db[row.added + "s"].some((x) => norm(x.name) === norm(name))) return [];
    const out = [];
    let otherCreator = false;
    Object.keys(OVK).forEach((k) => S.ov[k].forEach((r) => {
      if (r === row || !OVK[k].f.includes(row.added) || !r[row.added] || norm(r[row.added]) !== norm(name)) return;
      if (r.added === row.added) otherCreator = true;
      else out.push(r);
    }));
    return otherCreator ? [] : out;
  }
  const ovDesc = (r) => (r.wine ? [r.wine] : []).concat(r.cheese ? [r.cheese] : [], r.condiment ? [r.condiment] : []).join(" + ");
  function ovBreakWarning(row, why) {
    const dep = ovDependents(row);
    if (!dep.length) return "";
    return `${why} "${row[row.added]}", which ${dep.length} other local edit${dep.length === 1 ? " uses" : "s use"} (${dep.slice(0, 4).map(ovDesc).join("; ")}${dep.length > 4 ? "; ..." : ""}). ${dep.length === 1 ? "That edit" : "Those edits"} will break and stop working. Continue?`;
  }
  function ovRefresh() {
    const { v, nn, nt } = ovRead();
    [["wine", "#ovWine"], ["cheese", "#ovCheese"], ["condiment", "#ovCond"]].forEach(([t, sel]) => ($(sel).disabled = !!(nn && nt === t)));
    ovDetailsRefresh(nn, nt);
    const prob = ovNewProblem(nn, nt);
    $("#ovHint").textContent = prob || ovHint(v.wine, v.cheese, v.condiment);
    $("#ovHint").classList.toggle("bad", !!prob);
  }
  /* optional details for a brand-new item; plain fields, matching the spreadsheet columns the engine already reads */
  const OVD = {
    wine: [["type", "Type"], ["body", "Body"], ["sweetness", "Sweetness"], ["notes", "Region / notes"]],
    cheese: [["milk", "Milk type"], ["texture", "Texture"], ["intensity", "Intensity"], ["origin", "Origin"], ["notes", "Notes"]],
    condiment: [["category", "Category"], ["notes", "Notes"]],
  };
  /* does this name already exist as an item of that type that this form would not be creating? */
  function ovIsExisting(nn, nt) {
    const orig = S.ovForm && S.ovForm.mode === "edit" ? S.ovForm.row : null;
    if (orig && orig.added === nt && norm(orig[nt]) === norm(nn)) return false;
    return S.edb[nt + "s"].some((x) => norm(x.name) === norm(nn));
  }
  function ovDetailsRefresh(nn, nt) {
    const box = $("#ovDetails");
    const want = nn && nt && !ovIsExisting(nn, nt) ? nt : "";
    if (box.dataset.t === want) return;
    box.dataset.t = want;
    const base = S.ovForm && S.ovForm.row && S.ovForm.row.added === want ? S.ovForm.row.info || {} : {};
    box.innerHTML = want
      ? `<div class="ovd-h">Details for the new ${want} (all optional)</div><div class="ovd-grid">${OVD[want].map(([k, label]) => `<label>${label} <input type="text" data-d="${k}" maxlength="80" value="${esc(base[k] || "")}"></label>`).join("")}</div>`
      : "";
  }
  function ovInfo() {
    const info = {};
    $$("#ovDetails [data-d]").forEach((i) => { if (i.value.trim()) info[i.dataset.d] = i.value.trim(); });
    return Object.keys(info).length ? info : null;
  }

  function ovFormHtml(f) {
    const row = f.row || {};
    const cur = { wine: row.wine || "", cheese: row.cheese || "", condiment: row.condiment || "" };
    const newName = row.added ? cur[row.added] : "";
    if (row.added) cur[row.added] = "";
    const sel = (id, label, list, val) =>
      `<label>${label} <select id="${id}"><option value="">None</option>${S.edb[list].map((x) => x.name).sort((a, b) => a.localeCompare(b)).map((n) => `<option${norm(n) === norm(val) ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></label>`;
    return `<div class="ovform">
      <div class="ovsec"><h3 class="ovsec-h">Create new pairing</h3>
      <div class="ovgrid">
      ${sel("ovWine", "Wine", "wines", cur.wine)}
      ${sel("ovCheese", "Cheese", "cheeses", cur.cheese)}
      ${sel("ovCond", "Condiment", "condiments", cur.condiment)}
      <label>Score (optional) <select id="ovScore"><option value="">Not set</option>${[3, 4, 5].map((n) => `<option value="${n}"${Number(row.score) === n ? " selected" : ""}>${n} ${n === 5 ? "(classic)" : n === 4 ? "(great)" : "(good)"}</option>`).join("")}</select></label>
      <label class="grow">Note (optional) <input id="ovNote" type="text" maxlength="120" value="${esc(row.note || "")}" placeholder="Why it works"></label>
      </div></div>
      <div class="ovsec ovsec-item">
      <details class="grow ovnew"${row.added ? " open" : ""}><summary>Add new item</summary>
        <div class="ovnew-body">
          <div class="sub">Not in the lists above? Type its name and choose what kind of item it is. It takes the place of that type's selector in the pairing above, and is saved with it.</div>
          <div class="row gap wrap">
            <input id="ovNewName" type="text" maxlength="60" placeholder="Name" value="${esc(newName)}" autocomplete="off">
            <select id="ovNewType" aria-label="Type of new item"><option value="">Type...</option>${["wine", "cheese", "condiment"].map((t) => `<option value="${t}"${row.added === t ? " selected" : ""}>${t[0].toUpperCase() + t.slice(1)}</option>`).join("")}</select>
          </div>
          <div id="ovDetails" data-t=""></div>
        </div>
      </details>
      </div>
      <div class="ovhint" id="ovHint"></div>
      <div class="row gap"><button class="btn small primary" data-action="ovSave">Save</button><button class="btn small ghost" data-action="ovCancel">Cancel</button></div>
    </div>`;
  }
  function renderLocalEdits() {
    const box = $("#localEdits");
    const rows = [];
    Object.keys(OVK).forEach((k) => S.ov[k].forEach((r, i) => rows.push({ k, i, r })));
    const broken = rows.filter((x) => ovMissing(x.k, x.r, S.db).length).length;
    let html = "";
    if (broken) html += `<div class="alert"><b>${broken} local edit${broken === 1 ? " is" : "s are"} broken</b> because a wine, cheese or condiment it uses is no longer in the database. Broken edits do nothing; edit or remove them.</div>`;
    html += rows.length
      ? `<ul class="items ovlist">${rows
          .map(({ k, i, r }) => {
            const K = OVK[k];
            const miss = ovMissing(k, r, S.db);
            return `<li class="${miss.length ? "broken" : ""}"><div><span class="tag ovk">${K.label}</span> <b>${esc(r[K.f[0]])}</b>${r.added === K.f[0] ? `<span class="tag newi">new</span>` : ""} + <b>${esc(r[K.f[1]])}</b>${r.added === K.f[1] ? `<span class="tag newi">new</span>` : ""} ${r.score ? `<span class="stars" title="Score ${r.score}">${stars(Number(r.score))}</span>` : `<span class="muted" title="Counts as 4 when pairing">score not set</span>`}${r.note ? `<div class="sub">${esc(r.note)}</div>` : ""}${r.info ? `<div class="sub">New ${r.added}: ${esc(Object.values(r.info).join(" · "))}</div>` : ""}${miss.length ? `<div class="sub bad">Broken: ${esc(miss.join(", "))} ${miss.length === 1 ? "is" : "are"} not in the database.</div>` : ""}</div>
              <div class="row gap"><button class="btn small ghost" data-action="ovEdit" data-kind="${k}" data-i="${i}">Edit</button><button class="x" data-action="rmOv" data-kind="${k}" data-i="${i}" aria-label="Remove">&times;</button></div></li>`;
          })
          .join("")}</ul>`
      : `<div class="empty">None yet. They appear here when you save a pairing from the Menu tab, or add one below.</div>`;
    if (S.ovForm) html += ovFormHtml(S.ovForm);
    html += `<div class="row gap wrap">
      <button class="btn small" data-action="ovAdd">Add a local edit</button>
      <button class="btn small ghost" data-action="ovDownload"${rows.length ? "" : " disabled"} title="Just your local edits, in the spreadsheet's Wine-Cheese / Cheese-Condiment / Wine-Condiment format">Download local edits (.xlsx)</button>
      <button class="btn small ghost" data-action="ovClear"${rows.length ? "" : " disabled"}>Clear all</button>
    </div>`;
    box.innerHTML = html;
    if (S.ovForm) ovRefresh();
  }

  async function saveOverrides() {
    await W.store.set("overrides", S.ov);
    rebuild();
    invalidate();
  }

  async function ovSave() {
    const f = S.ovForm;
    if (!f) return;
    let { v, nn, nt } = ovRead();
    const prob = ovNewProblem(nn, nt);
    if (prob) return toast(prob);
    /* snap a retyped new item to the spelling that already exists (database, or created by another edit) */
    let inDb = false;
    if (nn && nt) {
      const ex = S.edb[nt + "s"].find((x) => norm(x.name) === norm(nn));
      if (ex) { nn = ex.name; v[nt] = ex.name; }
      inDb = S.db[nt + "s"].some((x) => norm(x.name) === norm(nn));
    }
    const kinds = ovInfer(v.wine, v.cheese, v.condiment);
    if (!kinds.length) return toast(ovHint(v.wine, v.cheese, v.condiment));
    const score = Number($("#ovScore").value) || ""; /* optional; stored blank, the engine counts blank as 4 */
    const note = $("#ovNote").value.trim();
    const orig = f.mode === "edit" ? f.row : null;
    /* a name another local edit already created is just referenced, not created again */
    const madeElsewhere = nn && nt && W.ovAdded(S.ov).some((a) => a.list === nt + "s" && norm(a.name) === norm(nn) && !(orig && orig.added === nt && norm(orig[nt]) === norm(nn)));
    const creates = nn && nt && !inDb && !madeElsewhere;
    /* one row per pairing; every row that uses the new item carries it, so removing one pairing never breaks its siblings */
    const rows = kinds.map((kind) => {
      const F = OVK[kind].f;
      const r = { [F[0]]: v[F[0]], [F[1]]: v[F[1]], score, note };
      if (creates && F.includes(nt)) { r.added = nt; const inf = ovInfo(); if (inf) r.info = inf; }
      return { kind, r };
    });
    /* editing the edit that created an item must not silently break the edits that use it */
    if (orig && orig.added && !(creates && nt === orig.added && norm(nn) === norm(orig[orig.added]))) {
      const warn = ovBreakWarning(orig, "This edit created");
      if (warn && !confirm(warn)) return;
    }
    Object.keys(OVK).forEach((kk) => { S.ov[kk] = S.ov[kk].filter((x) => x !== orig); });
    rows.forEach(({ kind, r }) => { S.ov[kind] = S.ov[kind].filter((x) => ovKey(kind, x) !== ovKey(kind, r)).concat(r); });
    const label = rows.length === 1 ? `${rows[0].r[OVK[rows[0].kind].f[0]]} + ${rows[0].r[OVK[rows[0].kind].f[1]]}` : `${v.wine} + ${v.cheese} + ${v.condiment} (3 pairings)`;    S.ovForm = null;
    await saveOverrides();
    renderLibrary();
    toast("Saved on this device: " + label);
  }
  /* before an upload: which local edits will win over the file, and which will stop working */
  function ovUploadNotes(pending) {
    const n = ovCount();
    if (!n) return "";
    const clash = [], willBreak = [];
    Object.keys(OVK).forEach((k) =>
      S.ov[k].forEach((r) => {
        const hit = pending[k].find((x) => ovKey(k, x) === ovKey(k, r));
        if (hit) clash.push(`${r[OVK[k].f[0]]} + ${r[OVK[k].f[1]]} (yours ${r.score || "not set, counts as 4"}, file ${hit.score})`);
        const miss = ovMissing(k, r, pending);
        if (miss.length) willBreak.push(`${r[OVK[k].f[0]]} + ${r[OVK[k].f[1]]}`);
      })
    );
    let html = `<div class="alert"><b>You have ${n} local edit${n === 1 ? "" : "s"}.</b> They stay after this upload, and where one covers the same pair as a row in the file, <b>your local edit wins</b> and the file's value is ignored.`;
    if (clash.length) html += `<br>Same pair in this file: ${esc(clash.slice(0, 6).join("; "))}${clash.length > 6 ? ` and ${clash.length - 6} more` : ""}. Edit or remove those local edits below if you want the file's value.`;
    if (willBreak.length) html += `<br>If you choose <b>Replace everything</b>, these will stop working because the file no longer has a wine, cheese or condiment they use: ${esc(willBreak.slice(0, 6).join("; "))}${willBreak.length > 6 ? ` and ${willBreak.length - 6} more` : ""}. They will be flagged as broken.`;
    return html + `</div>`;
  }
  function renderBrowse() {
    const q = norm($("#browseQ").value);
    $$("#browseSeg button").forEach((b) => b.classList.toggle("active", b.dataset.b === S.browse));
    const idx = S.idx;
    const list = S.edb[S.browse].filter((x) => !q || norm(x.name + " " + (x.type || x.texture || x.category || "")).includes(q));
    const top = (m, k, n) =>
      [...(m || new Map()).entries()]
        .sort((a, b) => b[1].score - a[1].score)
        .slice(0, n)
        .map(([key, r]) => `${esc(k.get(key) ? k.get(key).name : key)} <span class="stars">${stars(r.score)}</span>`)
        .join("<br>");
    const kName = (name) => norm(name);
    $("#browseOut").innerHTML = list
      .map((x) => {
        const k = kName(x.name);
        let body = "";
        if (S.browse === "wines") body = `<div class="pl"><b>Cheeses</b><br>${top(idx.wc.get(k), idx.cheeses, 12) || "-"}</div><div class="pl"><b>Condiments</b><br>${top(idx.wcond.get(k), idx.condiments, 8) || "-"}</div>`;
        if (S.browse === "cheeses") body = `<div class="pl"><b>Wines</b><br>${top(idx.cw.get(k), idx.wines, 12) || "-"}</div><div class="pl"><b>Condiments</b><br>${top(idx.cc.get(k), idx.condiments, 8) || "-"}</div>`;
        if (S.browse === "condiments") {
          const withCheese = S.edb.cheeseCondiment.filter((r) => norm(r.condiment) === k).sort((a, b) => b.score - a.score).slice(0, 10);
          body = `<div class="pl"><b>Cheeses</b><br>${withCheese.map((r) => `${esc(r.cheese)} <span class="stars">${stars(r.score)}</span>`).join("<br>") || "-"}</div>`;
        }
        const m = S.browse === "wines" ? meta(x.type, x.body, x.sweetness) : S.browse === "cheeses" ? meta(x.milk, x.texture, x.intensity, x.origin) : x.category;
        return `<details><summary>${esc(x.name)}<span class="m">${esc(m)}</span></summary>${x.notes ? `<div class="pl muted">${esc(x.notes)}</div>` : ""}${body}</details>`;
      })
      .join("") || '<div class="empty">No matches.</div>';
  }

  async function handleXlsx(file) {
    const out = $("#importReport");
    out.innerHTML = '<div class="report">Reading...</div>';
    let buf;
    try {
      buf = await file.arrayBuffer();
    } catch (e) {
      out.innerHTML = '<div class="report bad">Could not read that file.</div>';
      return;
    }
    const r = W.parseWorkbook(buf);
    if (!r.db) {
      out.innerHTML = `<div class="report bad"><b>Can't use this file</b><ul>${r.errors.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>Download the template from the buttons below to see the expected format.</div>`;
      S.pending = null;
      return;
    }
    S.pending = r.db;
    const nc = W.dbCounts(r.db), oc = W.dbCounts(S.db);
    out.innerHTML = `<div class="report"><b>${esc(file.name)}</b> is valid.
      <ul style="max-height:none"><li>Wines ${oc.wines} \u2192 ${nc.wines}</li><li>Cheeses ${oc.cheeses} \u2192 ${nc.cheeses}</li><li>Condiments ${oc.condiments} \u2192 ${nc.condiments}</li>
      <li>Wine\u2013cheese pairings ${oc.wineCheese} \u2192 ${nc.wineCheese}</li><li>Cheese\u2013condiment pairings ${oc.cheeseCondiment} \u2192 ${nc.cheeseCondiment}</li><li>Wine\u2013condiment pairings ${oc.wineCondiment} \u2192 ${nc.wineCondiment}</li></ul>
      ${ovUploadNotes(r.db)}
      ${r.warnings.length ? `<b>${r.warnings.length} note${r.warnings.length > 1 ? "s" : ""}</b><ul>${r.warnings.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      <div class="row gap"><button class="btn primary small" data-action="applyImport">Apply</button><button class="btn ghost small" data-action="cancelImport">Cancel</button></div></div>`;
  }

  async function applyImport() {
    if (!S.pending) return;
    const mode = ($('input[name="impMode"]:checked') || {}).value;
    S.backup = S.db;
    await W.store.set("dbBackup", S.backup);
    S.db = mode === "merge" ? W.mergeDb(S.db, S.pending) : S.pending;
    S.db.meta = { ...(S.db.meta || {}), source: (mode === "merge" ? "Merged" : "Uploaded") + " spreadsheet", updatedAt: new Date().toISOString() };
    await W.store.set("db", S.db);
    rebuild();
    S.pending = null;
    $("#importReport").innerHTML = "";
    $("#xlsFile").value = "";
    fillDatalists();
    invalidate();
    renderLists();
    renderLibrary();
    const nBroken = Object.keys(OVK).reduce((n, k) => n + S.ov[k].filter((r) => ovMissing(k, r, S.db).length).length, 0);
    toast(nBroken ? `Database updated. ${nBroken} local edit${nBroken === 1 ? " is" : "s are"} now broken (see Library > Your local edits)` : "Database updated", nBroken ? 6000 : undefined);
  }

  /* ---------- events ---------- */
  function bind() {
    bindCombos();
    $("#brand").addEventListener("click", () => show("plan"));
    $("#localEdits").addEventListener("change", (e) => {
      if (/^ov(Wine|Cheese|Cond|NewType)$/.test(e.target.id)) ovRefresh();
    });
    $("#localEdits").addEventListener("input", (e) => {
      if (e.target.id === "ovNewName") ovRefresh();
    });
    $("#menuOut").addEventListener("change", (e) => {
      const sel = e.target.closest(".pair-sel, .pair-add");
      if (!sel || !sel.value) return;
      const p = P();
      p.pairOv = p.pairOv || {};
      /* party-local override: this cheese is paired with that wine for this party only; the database is untouched */
      if (sel.classList.contains("pair-sel")) p.pairOv[norm(sel.dataset.cheese)] = sel.value;
      else p.pairOv[norm(sel.value)] = sel.dataset.wine;
      changed();
    });
    $("#menuOut").addEventListener("input", (e) => {
      const inp = e.target.closest(".bottle-in");
      if (!inp) return;
      const p = P();
      const val = inp.value.trim();
      let w = inp.dataset.wid ? p.wines.find((x) => x.id === inp.dataset.wid) : null;
      if (!w && val) {
        /* a suggested wine: typing a bottle name adds it to the party with that name */
        w = { id: uid(), style: inp.dataset.style, label: "" };
        p.wines.push(w);
        inp.dataset.wid = w.id;
        inp.dataset.created = "1";
      }
      if (w) w.label = val;
      if (w && !val && inp.dataset.created === "1") {
        p.wines = p.wines.filter((x) => x !== w);
        inp.dataset.wid = "";
        inp.dataset.created = "";
      }
      invalidate();
      saveSoon();
      /* keep the visible wine names in step without redrawing (which would drop focus) */
      const key = norm(inp.dataset.style);
      const names = p.wines.filter((x) => norm(x.style) === key).map((x) => x.label).filter(Boolean);
      const shown = names.length ? names.join(" / ") : inp.dataset.style;
      $$("[data-wkey]", $("#menuOut")).filter((el) => el.dataset.wkey === key).forEach((el) => (el.textContent = shown));
    });
    $("#tabs").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-view]");
      if (b) show(b.dataset.view);
    });

    document.addEventListener("click", async (e) => {
      const a = e.target.closest("[data-action]");
      if (!a) return;
      const act = a.dataset.action;
      if (a.tagName === "A") e.preventDefault();
      const p = P();
      switch (act) {
        case "addWine": addWine(); break;
        case "rmWine": p.wines = p.wines.filter((w) => w.id !== a.dataset.id); changed(); break;
        case "addCheese": addToList("#cheeseIn", S.idx.cheeses, "cheeses", "cheese"); break;
        case "rmCheese": p.cheeses.splice(Number(a.dataset.i), 1); changed(); break;
        case "addCond": addToList("#condIn", S.idx.condiments, "condiments", "condiment"); break;
        case "rmCond": p.condiments.splice(Number(a.dataset.i), 1); changed(); break;
        case "example":
          ["Champagne (Brut)", "Sauvignon Blanc", "Pinot Noir", "Cabernet Sauvignon"].forEach((n) => p.wines.push({ id: uid(), style: n, label: "" }));
          p.title = p.title || "Wine & Cheese Night";
          renderPlan();
          changed();
          break;
        case "resetPair":
          if (p.pairOv) delete p.pairOv[norm(a.dataset.cheese)];
          changed();
          break;
        case "addSuggestedWine": if (!p.wines.some((w) => norm(w.style) === norm(a.dataset.wine))) p.wines.push({ id: uid(), style: a.dataset.wine, label: "" }); changed(); toast("Added " + a.dataset.wine); break;
        case "addSuggestedCheese": if (!p.cheeses.some((n) => norm(n) === norm(a.dataset.name))) p.cheeses.push(a.dataset.name); changed(); toast("Added " + a.dataset.name); break;
        case "addSuggestedCond": if (!p.condiments.some((n) => norm(n) === norm(a.dataset.name))) p.condiments.push(a.dataset.name); changed(); toast("Added " + a.dataset.name); break;
        case "saveGap": {
          const sel = a.closest(".gap").querySelector("select");
          if (!sel || !sel.value) break;
          if (a.dataset.kind === "wine") S.ov.wineCheese = S.ov.wineCheese.filter((r) => !(norm(r.wine) === norm(sel.value) && norm(r.cheese) === norm(a.dataset.cheese))).concat({ wine: sel.value, cheese: a.dataset.cheese, score: 5, note: "Added by you" });
          else S.ov.cheeseCondiment = S.ov.cheeseCondiment.filter((r) => !(norm(r.condiment) === norm(sel.value) && norm(r.cheese) === norm(a.dataset.cheese))).concat({ cheese: a.dataset.cheese, condiment: sel.value, score: 5, note: "Added by you" });
          await W.store.set("overrides", S.ov);
          rebuild();
          invalidate();
          renderMenu();
          toast("Saved on this device: " + a.dataset.cheese + " + " + sel.value);
          break;
        }
        case "ovAdd": S.ovForm = { mode: "add", row: null }; renderLocalEdits(); break;
        case "ovEdit": S.ovForm = { mode: "edit", row: S.ov[a.dataset.kind][Number(a.dataset.i)] }; renderLocalEdits(); break;
        case "ovCancel": S.ovForm = null; renderLocalEdits(); break;
        case "ovSave": await ovSave(); break;
        case "ovClear":
          if (confirm(`Remove all ${ovCount()} local edits? The database itself is not changed.`)) {
            S.ov = W.EMPTY_OVERRIDES();
            S.ovForm = null;
            await saveOverrides();
            renderLibrary();
            toast("Local edits cleared");
          }
          break;
        case "ovDownload": {
          const made = (l) => W.ovAdded(S.ov).filter((a, i, all) => a.list === l && all.findIndex((b) => b.list === l && norm(b.name) === norm(a.name)) === i).map((a) => ({ ...(a.info || {}), name: a.name }));
          const wb = W.dbToWorkbook({ wines: made("wines"), cheeses: made("cheeses"), condiments: made("condiments"), wineCheese: S.ov.wineCheese, cheeseCondiment: S.ov.cheeseCondiment, wineCondiment: S.ov.wineCondiment }, false);
          [["Wines", "wines"], ["Cheeses", "cheeses"], ["Condiments", "condiments"]].filter(([, l]) => !made(l).length).map(([n]) => n).forEach((n) => { wb.SheetNames = wb.SheetNames.filter((x) => x !== n); delete wb.Sheets[n]; });
          XLSX.writeFile(wb, `local-edits-${new Date().toISOString().slice(0, 10)}.xlsx`);
          break;
        }
        case "rmOv": {
          const gone = S.ov[a.dataset.kind][Number(a.dataset.i)];
          const warn = ovBreakWarning(gone, "Removing this edit also removes the new item");
          if (warn && !confirm(warn)) break;
          S.ov[a.dataset.kind].splice(Number(a.dataset.i), 1);
          S.ovForm = null;
          await saveOverrides();
          renderLibrary();
          break;
        }
        case "goMenu": show("menu"); break;
        case "goCards": show("cards"); break;
        case "goPlan": show("plan"); break;
        case "newParty": {
          const np = newParty();
          S.parties.push(np);
          S.curId = np.id;
          invalidate();
          saveSoon();
          renderPlan();
          if (S.view === "menu") renderMenu();
          break;
        }
        case "delParty":
          if (S.parties.length === 1) { S.parties[0] = Object.assign(newParty(), { id: S.parties[0].id }); }
          else if (confirm("Delete this party?")) {
            S.parties = S.parties.filter((x) => x.id !== S.curId);
            S.curId = S.parties[0].id;
          } else break;
          invalidate(); saveSoon(); renderPlan();
          if (S.view === "menu") renderMenu();
          break;
        case "printMenu": printNow("menu"); break;
        case "printCards": await renderCards(); printNow("cards"); break;
        case "printTest": S.outline = true; await renderCards(); printNow("cards"); break;
        case "clearDesign":
          S.designImg = null;
          await W.store.del("designImg");
          renderCards();
          break;
        case "exportDb": W.exportDb(S.edb, `pairing-database-${new Date().toISOString().slice(0, 10)}.xlsx`); break;
        case "exportTemplate": W.exportTemplate(); break;
        case "applyImport": applyImport(); break;
        case "cancelImport": S.pending = null; $("#importReport").innerHTML = ""; $("#xlsFile").value = ""; break;
        case "undoImport":
          if (S.backup && confirm("Go back to the database you had before the last import?")) {
            S.db = S.backup;
            S.backup = null;
            await W.store.set("db", S.db);
            await W.store.del("dbBackup");
            rebuild();
            fillDatalists(); invalidate(); renderLists(); renderLibrary();
            toast("Restored previous database");
          }
          break;
        case "resetDb":
          if (confirm("Replace the current database with the built-in starter database?")) {
            S.backup = S.db;
            await W.store.set("dbBackup", S.backup);
            S.db = W.buildSeedDb();
            await W.store.set("db", S.db);
            rebuild();
            fillDatalists(); invalidate(); renderLists(); renderLibrary();
            toast("Starter database restored");
          }
          break;
      }
    });

    /* party fields */
    const bindField = (id, key, kind) => {
      $(id).addEventListener("input", () => {
        const el = $(id);
        const p = P();
        p[key] = kind === "bool" ? el.checked : kind === "num" ? Number(el.value) : el.value;
        invalidate();
        saveSoon();
        if (key === "title" || key === "date") {
          const o = $("#partySel").selectedOptions[0];
          if (o) o.textContent = (p.title || "Untitled party") + (p.date ? " (" + p.date + ")" : "");
        }
        if (key === "title" || key === "date" || key === "guests") updatePartyBrief();
        if (S.view === "plan") renderSuggestions();
        if (S.view === "menu") renderMenu();
      });
    };
    [["#pTitle", "title"], ["#pDate", "date"], ["#pGuests", "guests", "num"], ["#pPour", "pour", "num"], ["#pCheeseOz", "cheeseOz", "num"],
      ["#pTargetCheeses", "targetCheeses", "num"], ["#pSuggest", "suggest", "bool"], ["#pTargetCond", "targetCondiments", "num"],
      ["#pOnlyOwned", "onlyOwnedCondiments", "bool"], ["#pTargetWines", "targetWines", "num"]].forEach((a) => bindField(...a));

    $("#partySel").addEventListener("change", (e) => {
      S.curId = e.target.value;
      invalidate();
      saveSoon();
      renderPlan();
      if (S.view === "menu") renderMenu();
    });

    $("#wineStyle").addEventListener("keydown", (e) => e.key === "Enter" && addWine());
    $("#cheeseIn").addEventListener("keydown", (e) => e.key === "Enter" && addToList("#cheeseIn", S.idx.cheeses, "cheeses", "cheese"));
    $("#condIn").addEventListener("keydown", (e) => e.key === "Enter" && addToList("#condIn", S.idx.condiments, "condiments", "condiment"));

    /* design controls */
    const dField = (id, key, kind) =>
      $(id).addEventListener("input", () => {
        const el = $(id);
        S.design[key] = kind === "bool" ? el.checked : kind === "num" ? Number(el.value) : el.value;
        saveSoon();
        renderCards();
      });
    [["#dFit", "fit"], ["#dFont", "font"], ["#dAlign", "align"], ["#dBase", "baseSize", "num"], ["#dColor", "color"], ["#dAccent", "accent"],
      ["#dInsetT", "insetT", "num"], ["#dInsetR", "insetR", "num"], ["#dInsetB", "insetB", "num"], ["#dInsetL", "insetL", "num"],
      ["#dDivider", "divider"], ["#dLayout", "layout"], ["#dFrame", "frame"], ["#dFrameInset", "frameInset", "num"], ["#dMaxLines", "maxLines", "num"],
      ["#dShowDesc", "showDesc", "bool"], ["#dShowNotes", "showNotes", "bool"], ["#dTip", "tip"]]
      .forEach((a) => dField(...a));

    $("#designFile").addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        S.designImg = await shrinkImage(f);
        await W.store.set("designImg", S.designImg);
        renderCards();
        toast("Design loaded");
      } catch (err) {
        toast(err.message || "Could not load that image", 4000);
      }
    });

    /* template controls */
    $("#tPreset").addEventListener("change", (e) => {
      const pr = W.PRESETS.find((x) => x.id === e.target.value);
      if (pr.id === "custom") S.tpl.id = "custom";
      else S.tpl = { ...pr };
      saveSoon();
      renderCards();
    });
    const tField = (id, key, kind) =>
      $(id).addEventListener("input", () => {
        const el = $(id);
        const v = kind === "bool" ? el.checked : Number(el.value);
        if (kind !== "bool" && (!isFinite(v) || el.value === "")) return;
        S.tpl[key] = v;
        S.tpl.id = "custom";
        saveSoon();
        renderCards();
      });
    [["#tCols", "cols"], ["#tRows", "rows"], ["#tW", "cellW"], ["#tH", "cellH"], ["#tLeft", "left"], ["#tTop", "top"], ["#tHGap", "hGap"], ["#tVGap", "vGap"], ["#tFold", "fold", "bool"]]
      .forEach((a) => tField(...a));

    ["#cCheese", "#cWine", "#cCond", "#cTip", "#cStart", "#cCopies"].forEach((id) => $(id).addEventListener("input", renderCards));
    window.addEventListener("resize", () => S.view === "cards" && W.scaleSheets($("#sheetsOut")));

    /* library */
    $("#xlsFile").addEventListener("change", (e) => e.target.files[0] && handleXlsx(e.target.files[0]));
    $("#browseSeg").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-b]");
      if (b) { S.browse = b.dataset.b; renderBrowse(); }
    });
    $("#browseQ").addEventListener("input", renderBrowse);
  }

  function renderAll() {
    renderPlan();
    renderCardSettings();
    show(S.view);
  }

  W.app = S; // handy for debugging in the console
  init();
})();







