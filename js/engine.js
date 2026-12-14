/* Planner: turns "the wines / cheeses / condiments I have" into a full menu using the pairing database.
   Pure lookup + a small greedy optimiser. No AI, no network. */
(function () {
  const W = (window.WCP = window.WCP || {});
  const norm = W.norm;

  /* ---------- ordering helpers ---------- */
  function wineRank(w) {
    const t = (w.type || "").toLowerCase();
    const b = (w.body || "").toLowerCase();
    const s = (w.sweetness || "").toLowerCase();
    if (t.includes("sparkling")) return s.includes("sweet") ? 5 : 1;
    if (t.includes("fortified")) return s.includes("sweet") ? 9.5 : b === "light" ? 1.5 : 9;
    if (t.includes("dessert")) return 10;
    if (t.includes("ros")) return 3;
    if (t.includes("white")) return b === "light" ? 2 : b === "medium" ? 4 : 5;
    if (t.includes("red")) return b === "light" ? 6 : b === "medium" ? 7 : 8;
    return 6.5;
  }
  const TEX = ["fresh", "bloomy", "semi-soft", "semi-hard", "washed rind", "hard", "blue"];
  const INT = ["mild", "medium", "strong"];
  function cheeseRank(c) {
    const t = TEX.indexOf((c.texture || "").toLowerCase());
    const i = INT.indexOf((c.intensity || "").toLowerCase());
    const blue = (c.texture || "").toLowerCase() === "blue";
    return (blue ? 100 : 0) + (i < 0 ? 1 : i) * 10 + (t < 0 ? 3 : t);
  }
  W.wineRank = wineRank;
  W.cheeseRank = cheeseRank;

  /* ---------- "why it works" text when the spreadsheet has no note ---------- */
  function reason(wine, cheese) {
    const t = (wine.type || "").toLowerCase();
    const b = (wine.body || "").toLowerCase();
    const sw = (wine.sweetness || "").toLowerCase();
    const tx = (cheese.texture || "").toLowerCase();
    const it = (cheese.intensity || "").toLowerCase();
    const creamy = ["bloomy", "fresh", "semi-soft"].includes(tx);
    if (t.includes("sparkling") && sw !== "sweet") return creamy ? "Bubbles and acidity cut through the creamy richness" : "Crisp bubbles refresh the salty, nutty bite";
    if (sw === "sweet" || sw === "very sweet") return tx === "blue" ? "Sweet wine balances the salty, tangy blue" : "Sweetness plays off the savory, nutty notes";
    if (t.includes("fortified")) return "Nutty, savory flavors echo each other";
    if (t.includes("red") && b === "full") return it === "strong" || tx === "hard" ? "Bold tannins stand up to an aged, intense cheese" : "Structured and rich enough to match the cheese";
    if (t.includes("red")) return creamy || tx === "washed rind" ? "Soft tannins and earthy fruit echo the creamy, savory paste" : "Fruit and gentle tannins flatter the nutty, savory cheese";
    if (t.includes("white") && sw.includes("off")) return tx === "washed rind" || it === "strong" ? "A touch of sweetness tames the pungency" : "Hint of sweetness balances the salt and richness";
    if (t.includes("white") && b === "light") return tx === "fresh" ? "Bright acidity mirrors the tang of a fresh cheese" : "Zippy acidity keeps the palate fresh";
    if (t.includes("white") && b === "full") return creamy ? "Round, rich wine matches the buttery texture" : "Weight and richness match the cheese";
    if (t.includes("ros")) return "Crisp, fruity and flexible with lighter cheeses";
    return `${wine.body || "A"} ${t} suits a ${it} ${tx} cheese`.replace(/\s+/g, " ").trim();
  }
  W.reason = reason;

  const top2 = (arr) => arr.sort((a, b) => b - a).slice(0, 2);
  const sumsq = (arr) => arr.reduce((a, s) => a + s * s, 0);

  /* ---------- main entry ---------- */
  /* build(): one planning pass.
     established = true  -> only what the user picked (plus their party-local pairing overrides); nothing is auto-added.
     established = false -> the same, plus auto-filled suggestions (wines, cheeses, condiments). */
  function build(db, idx, party, established) {
    const S = idx.score;
    const out = {
      empty: false,
      unknown: { wines: [], cheeses: [], condiments: [] },
      warnings: [],
      styles: [],
      cheeses: [],
      condiments: [],
      flights: [],
      board: [],
      quantities: null,
    };

    /* 1. owned wines, grouped by style */
    const entries = [];
    (party.wines || []).forEach((w) => {
      const info = idx.wines.get(norm(w.style));
      if (!info) return out.unknown.wines.push(w.style);
      entries.push({ id: w.id, label: (w.label || "").trim(), style: info.name, key: norm(info.name), info });
    });
    const styleMap = new Map();
    entries.forEach((e) => {
      if (!styleMap.has(e.key)) styleMap.set(e.key, { key: e.key, info: e.info, bottles: [], suggested: false });
      styleMap.get(e.key).bottles.push(e);
    });

    /* 2. owned cheeses / condiments */
    const ownedCheese = [];
    (party.cheeses || []).forEach((n) => {
      const k = norm(n);
      if (!idx.cheeses.has(k)) return out.unknown.cheeses.push(n);
      if (!ownedCheese.includes(k)) ownedCheese.push(k);
    });
    const ownedCond = [];
    (party.condiments || []).forEach((n) => {
      const k = norm(n);
      if (!idx.condiments.has(k)) return out.unknown.condiments.push(n);
      if (!ownedCond.includes(k)) ownedCond.push(k);
    });

    if (!styleMap.size && !ownedCheese.length && !ownedCond.length) {
      out.empty = true;
      return out;
    }

    /* 3. suggest wines when none were picked. Driven by the cheeses (and condiments) the party has or will have. */
    function suggestWines(cheeseKeys) {
      const wantWines = Math.max(1, party.targetWines || 3);
      const chosen = [];
      const typesSeen = new Set();
      while (chosen.length < wantWines) {
        let best = null;
        for (const [wk, info] of idx.wines) {
          if (chosen.includes(wk)) continue;
          let g = 0;
          for (const ck of cheeseKeys) {
            const s = S.wc(wk, ck);
            if (s < 3) continue;
            const cur = top2(chosen.map((x) => S.wc(x, ck)).filter((x) => x >= 3));
            const nw = top2([...cur, s]);
            g += sumsq(nw) - sumsq(cur) + 1.5 * (s - 2);
          }
          for (const kk of ownedCond) {
            const s = S.wk(wk, kk);
            if (s < 3) continue;
            const cur = top2(chosen.map((x) => S.wk(x, kk)).filter((x) => x >= 3));
            const nw = top2([...cur, s]);
            g += sumsq(nw) - sumsq(cur) + 1.5 * (s - 2);
          }
          if (g > 0 && !typesSeen.has(wineRank(info) | 0)) g += 8;
          if (!best || g > best.g) best = { wk, g, info };
        }
        if (!best || best.g <= 0) break;
        chosen.push(best.wk);
        typesSeen.add(wineRank(best.info) | 0);
        styleMap.set(best.wk, { key: best.wk, info: best.info, bottles: [], suggested: true });
      }
      styleKeys = [...styleMap.keys()];
    }
    let styleKeys = [...styleMap.keys()];
    if (!established && !styleMap.size && ownedCheese.length) suggestWines(ownedCheese);
    /* 4. choose cheeses (owned first, then fill) */
    const selCheese = [...ownedCheese];
    const suggestedCheese = new Set();
    const wantCheeses = established || (party.suggest === false && selCheese.length) ? selCheese.length : Math.max(party.targetCheeses || 5, selCheese.length);

    function cheeseGain(ck) {
      let g = 0, any4 = false;
      for (const wk of styleKeys) {
        const s = S.wc(wk, ck);
        if (s < 3) continue;
        if (s >= 4) any4 = true;
        const cur = top2(selCheese.map((c) => S.wc(wk, c)).filter((x) => x >= 3));
        const nw = top2([...cur, s]);
        g += sumsq(nw) - sumsq(cur) + 1.5 * (s - 2);
      }
      for (const kk of ownedCond) {
        const s = S.cc(ck, kk);
        if (s < 3) continue;
        if (s >= 4) any4 = true;
        const cur = top2(selCheese.map((c) => S.cc(c, kk)).filter((x) => x >= 3));
        const nw = top2([...cur, s]);
        g += sumsq(nw) - sumsq(cur) + 1.5 * (s - 2);
      }
      if (g > 0 && any4) {
        const info = idx.cheeses.get(ck);
        const has = (f) => selCheese.some((c) => (idx.cheeses.get(c)[f] || "").toLowerCase() === (info[f] || "").toLowerCase());
        if (!has("texture")) g += 8;
        if (!has("milk")) g += 4;
        if (!has("intensity")) g += 3;
        // avoid a board that is mostly goat (or mostly sheep) cheeses
        const milk = (info.milk || "").toLowerCase();
        if (milk && milk !== "cow") g -= 5 * selCheese.filter((c) => (idx.cheeses.get(c).milk || "").toLowerCase() === milk).length;
      }
      return g;
    }
    while (selCheese.length < wantCheeses) {
      let best = null;
      for (const ck of idx.cheeses.keys()) {
        if (selCheese.includes(ck)) continue;
        const g = cheeseGain(ck);
        if (!best || g > best.g) best = { ck, g };
      }
      if (!best || best.g <= 0) break;
      selCheese.push(best.ck);
      suggestedCheese.add(best.ck);
    }
    /* only condiments were given: wines are suggested from the cheeses chosen for them */
    if (!established && !styleMap.size) suggestWines(selCheese);

    /* 4b. party-local pairing overrides: party.pairOv = { <cheese key>: <wine style name> }.
       A listed cheese is paired with that one wine for this party, replacing the database default. */
    const ovWine = new Map();
    const pairOv = party.pairOv || {};
    selCheese.forEach((ck) => {
      const wname = pairOv[ck];
      if (!wname) return;
      const wk = norm(wname);
      if (!idx.wines.has(wk)) return;
      ovWine.set(ck, wk);
      if (!styleMap.has(wk)) styleMap.set(wk, { key: wk, info: idx.wines.get(wk), bottles: [], suggested: !established });
    });
    styleKeys = [...styleMap.keys()];

    /* 5. wine <-> cheese pairs */
    const pairsByStyle = new Map();
    const pairsByCheese = new Map();
    const allPairs = [];
    for (const wk of styleKeys) {
      const winfo = styleMap.get(wk).info;
      const list = [];
      for (const ck of selCheese) {
        const ovk = ovWine.get(ck);
        if (ovk && ovk !== wk) continue;
        const s0 = S.wc(wk, ck);
        const s = ovk ? (s0 >= 3 ? s0 : 4) : s0;
        if (s < 3) continue;
        const row = (idx.wc.get(wk) || new Map()).get(ck) || {};
        const p = { wk, ck, score: s, local: !!ovk, reason: row.note || (ovk && s0 < 3 ? "Your pairing for this party" : reason(winfo, idx.cheeses.get(ck))), condiments: [] };
        list.push(p);
        allPairs.push(p);
        if (!pairsByCheese.has(ck)) pairsByCheese.set(ck, []);
        pairsByCheese.get(ck).push(p);
      }
      list.sort((a, b) => b.score - a.score || cheeseRank(idx.cheeses.get(a.ck)) - cheeseRank(idx.cheeses.get(b.ck)));
      pairsByStyle.set(wk, list);
    }

    /* 6. condiments */
    const pairCond = (wk, ck, kk) => {
      const cc = S.cc(ck, kk);
      if (cc < 3) return 0;
      const wc = S.wk(wk, kk);
      return 1.2 * cc + 0.8 * (wc || 1.5);
    };
    let selCond = [...ownedCond];
    const suggestedCond = new Set();
    const onlyOwned = established || (!!party.onlyOwnedCondiments && ownedCond.length > 0);
    const wantCond = onlyOwned ? ownedCond.length : Math.max(party.targetCondiments || 6, ownedCond.length);
    const catOf = (k) => (idx.condiments.get(k).category || "").toLowerCase();

    function condGain(kk) {
      let g = 0;
      for (const p of allPairs) {
        const v = pairCond(p.wk, p.ck, kk);
        if (!v) continue;
        const cur = top2(selCond.map((k) => pairCond(p.wk, p.ck, k)).filter(Boolean));
        const nw = top2([...cur, v]);
        g += p.score * p.score * (nw.reduce((a, x) => a + x, 0) - cur.reduce((a, x) => a + x, 0));
      }
      if (g > 0 && !selCond.some((k) => catOf(k) === catOf(kk))) g *= 1.2;
      return g;
    }
    while (!onlyOwned && selCond.length < wantCond) {
      let best = null;
      for (const kk of idx.condiments.keys()) {
        if (selCond.includes(kk)) continue;
        const g = condGain(kk);
        if (!best || g > best.g) best = { kk, g };
      }
      if (!best || best.g <= 0) break;
      selCond.push(best.kk);
      suggestedCond.add(best.kk);
    }

    /* every cheese should have at least one good condiment on the table */
    if (!onlyOwned) {
      selCheese.forEach((ck) => {
        if (selCond.some((k) => S.cc(ck, k) >= 3)) return;
        const best = [...(idx.cc.get(ck) || new Map()).entries()].filter(([, r]) => r.score >= 3).sort((a, b) => b[1].score - a[1].score)[0];
        if (best && !selCond.includes(best[0])) {
          selCond.push(best[0]);
          suggestedCond.add(best[0]);
        }
      });
    }

    allPairs.forEach((p) => {
      p.condiments = selCond
        .map((k) => ({ key: k, v: pairCond(p.wk, p.ck, k) }))
        .filter((x) => x.v > 0)
        .sort((a, b) => b.v - a.v)
        .slice(0, 2)
        .map((x) => idx.condiments.get(x.key).name);
    });

    /* 7. per-item rollups */
    const labelOf = (st) => {
      const named = st.bottles.map((b) => b.label).filter(Boolean);
      return named.length ? named.join(" / ") : st.info.name;
    };

    out.styles = styleKeys
      .map((wk) => {
        const st = styleMap.get(wk);
        const pairs = pairsByStyle.get(wk) || [];
        const tally = new Map();
        pairs.slice(0, 4).forEach((p) =>
          selCond.forEach((k) => {
            const v = pairCond(wk, p.ck, k);
            if (v) tally.set(k, (tally.get(k) || 0) + v * p.score);
          })
        );
        const condiments = [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => idx.condiments.get(k).name);
        return {
          key: wk,
          name: st.info.name,
          info: st.info,
          label: labelOf(st),
          bottles: st.bottles,
          suggested: st.suggested,
          pairs: pairs.map((p) => ({ cheese: idx.cheeses.get(p.ck).name, score: p.score, reason: p.reason, condiments: p.condiments, local: p.local })),
          condiments,
        };
      })
      .sort((a, b) => wineRank(a.info) - wineRank(b.info) || a.name.localeCompare(b.name));

    out.cheeses = selCheese
      .map((ck) => {
        const info = idx.cheeses.get(ck);
        const pairs = (pairsByCheese.get(ck) || []).slice().sort((a, b) => b.score - a.score);
        const condiments = selCond
          .map((k) => ({ k, cc: S.cc(ck, k) }))
          .filter((x) => x.cc >= 3)
          .sort((a, b) => b.cc - a.cc)
          .slice(0, 3)
          .map((x) => idx.condiments.get(x.k).name);
        /* card lines: up to 4 condiments (varied categories), each tagged with its best wine */
        const cands = selCond.map((k) => ({ k, cc: S.cc(ck, k) })).filter((x) => x.cc >= 3).sort((a, b) => b.cc - a.cc);
        const dbWines = [...(idx.cw.get(ck) || new Map()).entries()]
          .filter(([, r]) => r.score >= 3)
          .sort((a, b) => b[1].score - a[1].score)
          .slice(0, 3)
          .map(([wk]) => idx.wines.get(wk).name);
        const cats = new Set();
        const lines = [];
        while (lines.length < 4 && cands.length) {
          let bi = 0, bs = -99;
          cands.forEach((x, i) => {
            const s = x.cc - (cats.has(catOf(x.k)) ? 0.9 : 0);
            if (s > bs) { bs = s; bi = i; }
          });
          const x = cands.splice(bi, 1)[0];
          cats.add(catOf(x.k));
          let bestP = null, bestV = -1;
          pairs.forEach((p) => {
            const v = p.score + S.wk(p.wk, x.k);
            if (v > bestV) { bestV = v; bestP = p; }
          });
          const cinfo = idx.condiments.get(x.k);
          const line = { item: cinfo.name, wine: "", note: cinfo.notes || "" };
          if (bestP) line.wine = labelOf(styleMap.get(bestP.wk));
          else {
            /* none of the party's wines suit this cheese: use the best wine in the database */
            if (dbWines.length) { line.wine = dbWines[0]; line.suggestedWine = true; }
            else line.blankWine = true;
          }
          lines.push(line);
        }
        /* no usable condiment at all (e.g. "only mine" mode, or nothing in the database) */
        let condGap = null;
        if (!lines.length) {
          const best = [...(idx.cc.get(ck) || new Map()).entries()].filter(([, r]) => r.score >= 3).sort((a, b) => b[1].score - a[1].score).slice(0, 2);
          if (best.length) {
            condGap = "suggested";
            best.forEach(([k]) => {
              const cinfo = idx.condiments.get(k);
              const w = pairs[0] ? labelOf(styleMap.get(pairs[0].wk)) : "";
              lines.push({ item: cinfo.name, wine: w, note: cinfo.notes || "", suggestedItem: true, blankWine: !w });
            });
          } else {
            condGap = "blank";
            lines.push({ item: "", wine: pairs[0] ? labelOf(styleMap.get(pairs[0].wk)) : "", note: "", blankItem: true });
          }
        }
        const wineGap = pairs.length ? null : dbWines.length ? "suggested" : "blank";
        return {
          key: ck,
          name: info.name,
          info,
          suggested: suggestedCheese.has(ck),
          wines: pairs.map((p) => ({ style: styleMap.get(p.wk).info.name, label: labelOf(styleMap.get(p.wk)), score: p.score, local: p.local })),
          condiments,
          lines,
          wineGap,
          wineSuggestions: wineGap === "suggested" ? dbWines : [],
          condGap,
        };
      })
      .sort((a, b) => cheeseRank(a.info) - cheeseRank(b.info));
    out.board = out.cheeses.map((c) => c.name);

    out.condiments = selCond.map((k) => {
      const info = idx.condiments.get(k);
      const withCheeses = out.cheeses
        .map((c) => ({ c, s: S.cc(c.key, k) }))
        .filter((x) => x.s >= 4)
        .sort((a, b) => b.s - a.s)
        .slice(0, 4)
        .map((x) => x.c.name);
      const withWines = out.styles
        .map((st) => ({ st, s: S.wk(st.key, k) }))
        .filter((x) => x.s >= 4)
        .sort((a, b) => b.s - a.s)
        .slice(0, 2)
        .map((x) => x.st.label);
      return { key: k, name: info.name, info, suggested: suggestedCond.has(k), cheeses: withCheeses, wines: withWines };
    }).sort((a, b) => (a.info.category || "").localeCompare(b.info.category || "") || a.name.localeCompare(b.name));

    /* 8. flights (one per wine): up to 3 cheeses, and make sure every cheese lands somewhere */
    const used = new Set();
    out.flights = out.styles.map((st) => {
      let pick = st.pairs.filter((p) => p.score >= 4).slice(0, 3);
      if (!pick.length) pick = st.pairs.slice(0, 2);
      st.pairs.forEach((p) => p.local && !pick.includes(p) && pick.push(p));
      pick.forEach((p) => used.add(norm(p.cheese)));
      return { style: st, items: pick.slice() };
    });
    out.cheeses.forEach((c) => {
      if (used.has(c.key) || !c.wines.length) return;
      const best = c.wines[0];
      const f = out.flights.find((fl) => fl.style.name === best.style);
      const p = f && f.style.pairs.find((x) => norm(x.cheese) === c.key);
      if (p) f.items.push(p);
      used.add(c.key);
    });
    out.flights.forEach((f) => f.items.sort((a, b) => cheeseRank(idx.cheeses.get(norm(a.cheese))) - cheeseRank(idx.cheeses.get(norm(b.cheese)))));

    /* 9. warnings & suggestions */
    out.styles.forEach((st) => {
      if (!selCheese.length) return;
      const best = st.pairs.length ? st.pairs[0].score : 0;
      if (best >= 4) return;
      const alts = [...idx.cw.entries()]
        .map(([ck, m]) => ({ ck, s: (m.get(st.key) || {}).score || 0 }))
        .filter((x) => x.s >= 4 && !selCheese.includes(x.ck))
        .sort((a, b) => b.s - a.s)
        .slice(0, 3)
        .map((x) => idx.cheeses.get(x.ck).name);
      out.warnings.push({
        kind: "wine",
        text: best ? `${st.label} only has a "good" match on this board.` : `${st.label} has no good match on this board.`,
        fix: alts.length ? `Add ${alts.join(", ")}.` : "",
      });
    });
    /* Gaps: things the user may want to act on.
       "suggested" = we filled the card with the best match from the database;
       "blank"     = the database has nothing, so the card carries a blank to fill in locally. */
    out.gaps = [];
    out.cheeses.forEach((c) => {
      /* "suggested" gaps only matter once the user has picked wines / condiments that could have matched; blanks always matter */
      if (c.wineGap && (c.wineGap === "blank" || out.styles.length)) out.gaps.push({ kind: "wine", cheese: c.name, state: c.wineGap, suggestions: c.wineSuggestions });
      if (c.condGap && (c.condGap === "blank" || ownedCond.length)) out.gaps.push({ kind: "condiment", cheese: c.name, state: c.condGap, suggestions: c.lines.filter((l) => l.item).map((l) => l.item) });
    });

    /* 10. quantities */
    const guests = Math.max(1, Number(party.guests) || 8);
    const pour = Number(party.pour) || 2;
    const ozPer = Number(party.cheeseOz) || 4;
    const poursPerBottle = Math.floor(25.4 / pour);
    const perCheese = Math.max(1, ozPer / Math.max(1, out.cheeses.length));
    out.quantities = {
      guests,
      pour,
      wines: out.styles.map((st) => {
        const need = Math.max(1, Math.ceil(guests / poursPerBottle));
        return { name: st.label, style: st.name, need, have: st.bottles.length, suggested: st.suggested };
      }),
      cheeses: out.cheeses.map((c) => ({ name: c.name, oz: Math.max(2, Math.ceil(perCheese * guests)), suggested: c.suggested })),
    };

    return out;
  }

  /* Public entry. Returns the established plan (only what the user picked) and, in .suggestions,
     everything the app would add on top of it. Suggestions never leak into the plan's own lists. */
  W.plan = function (db, idx, party) {
    const out = build(db, idx, party, true);
    out.suggestions = { wines: [], cheeses: [], condiments: [] };
    const full = build(db, idx, party, false);
    if (full.empty) return out;
    const have = {
      wines: new Set(out.styles.map((s) => norm(s.name))),
      cheeses: new Set(out.cheeses.map((c) => norm(c.name))),
      condiments: new Set(out.condiments.map((k) => norm(k.name))),
    };
    const put = (kind, name, why) => {
      const k = norm(name);
      if (have[kind].has(k)) return;
      const list = out.suggestions[kind];
      let e = list.find((x) => norm(x.name) === k);
      if (!e) list.push((e = { name, why: [] }));
      if (why && !e.why.includes(why)) e.why.push(why);
    };
    full.styles.filter((s) => s.suggested).forEach((s) => put("wines", s.name, s.pairs.length ? "with " + s.pairs.slice(0, 2).map((x) => x.cheese).join(", ") : ""));
    full.cheeses.filter((c) => c.suggested).forEach((c) => put("cheeses", c.name, c.wines.length ? "with " + c.wines.slice(0, 2).map((x) => x.label).join(", ") : ""));
    full.condiments.filter((k) => k.suggested).forEach((k) => put("condiments", k.name, k.cheeses.length ? "with " + k.cheeses.slice(0, 2).join(", ") : ""));
    (out.gaps || []).forEach((g) => {
      if (g.kind === "wine" && g.state === "suggested" && g.suggestions.length) put("wines", g.suggestions[0], "for " + g.cheese);
      else if (g.kind === "condiment" && g.state === "suggested") g.suggestions.forEach((n) => put("condiments", n, "for " + g.cheese));
    });
    return out;
  };
})();