/* Pairing database: seed expansion, indexing, Excel import / export. */
(function () {
  const W = (window.WCP = window.WCP || {});

  /* Case/accent/punctuation-insensitive key so "Epoisses", "Époisses" and "epoisses " all match. */
  const norm = (s) =>
    String(s == null ? "" : s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  W.norm = norm;

  const SHEETS = {
    wines: { name: "Wines", cols: ["Name", "Type", "Body", "Sweetness", "Notes"] },
    cheeses: { name: "Cheeses", cols: ["Name", "Milk", "Texture", "Intensity", "Origin", "Notes"] },
    condiments: { name: "Condiments", cols: ["Name", "Category", "Notes"] },
    wineCheese: { name: "Wine-Cheese", cols: ["Wine", "Cheese", "Score", "Note"] },
    cheeseCondiment: { name: "Cheese-Condiment", cols: ["Cheese", "Condiment", "Score", "Note"] },
    wineCondiment: { name: "Wine-Condiment", cols: ["Wine", "Condiment", "Score", "Note"] },
  };
  W.SHEETS = SHEETS;

  /* ---------- seed ---------- */
  const lines = (t) =>
    t
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

  function parseTable(text, keys) {
    return lines(text).map((l) => {
      const p = l.split("|").map((x) => x.trim());
      const o = {};
      keys.forEach((k, i) => (o[k] = p[i] || ""));
      return o;
    });
  }

  function parsePairs(text, a, b) {
    const out = [];
    lines(text).forEach((l) => {
      const [k, v] = l.split("::");
      v.split(",").forEach((it) => {
        const i = it.lastIndexOf(":");
        out.push({ [a]: k.trim(), [b]: it.slice(0, i).trim(), score: Number(it.slice(i + 1)), note: "" });
      });
    });
    return out;
  }

  /* Optional "first | second | note" lines that attach a short reason to an existing pair. */
  function applyNotes(rows, text, a, b) {
    if (!text) return rows;
    const byKey = new Map(rows.map((r) => [r[a] + "\u0001" + r[b], r]));
    lines(text).forEach((l) => {
      const p = l.split("|").map((x) => x.trim());
      const r = byKey.get(p[0] + "\u0001" + p[1]);
      if (r && p[2]) r.note = p[2];
    });
    return rows;
  }

  W.buildSeedDb = function () {
    const S = window.SEED;
    const N = S.notes || {};
    return {
      meta: { version: S.version, source: "Built-in starter database", updatedAt: new Date().toISOString() },
      wines: parseTable(S.wines, ["name", "type", "body", "sweetness", "notes"]),
      cheeses: parseTable(S.cheeses, ["name", "milk", "texture", "intensity", "origin", "notes"]),
      condiments: parseTable(S.condiments, ["name", "category", "notes"]),
      wineCheese: applyNotes(parsePairs(S.wineCheese, "wine", "cheese"), N.wineCheese, "wine", "cheese"),
      cheeseCondiment: applyNotes(parsePairs(S.cheeseCondiment, "cheese", "condiment"), N.cheeseCondiment, "cheese", "condiment"),
      wineCondiment: applyNotes(parsePairs(S.wineCondiment, "wine", "condiment"), N.wineCondiment, "wine", "condiment"),
    };
  };

  /* ---------- index ---------- */
  W.buildIndex = function (db) {
    const idx = {
      wines: new Map(),
      cheeses: new Map(),
      condiments: new Map(),
      wc: new Map(), // wineKey -> Map(cheeseKey -> {score,note})
      cw: new Map(), // cheeseKey -> Map(wineKey -> ...)
      cc: new Map(), // cheeseKey -> Map(condKey -> ...)
      wcond: new Map(), // wineKey -> Map(condKey -> ...)
    };
    db.wines.forEach((w) => idx.wines.set(norm(w.name), w));
    db.cheeses.forEach((c) => idx.cheeses.set(norm(c.name), c));
    db.condiments.forEach((c) => idx.condiments.set(norm(c.name), c));
    const put = (map, a, b, row) => {
      if (!map.has(a)) map.set(a, new Map());
      map.get(a).set(b, row);
    };
    db.wineCheese.forEach((r) => {
      const w = norm(r.wine), c = norm(r.cheese);
      put(idx.wc, w, c, r);
      put(idx.cw, c, w, r);
    });
    db.cheeseCondiment.forEach((r) => put(idx.cc, norm(r.cheese), norm(r.condiment), r));
    db.wineCondiment.forEach((r) => put(idx.wcond, norm(r.wine), norm(r.condiment), r));
    idx.score = {
      wc: (w, c) => ((idx.wc.get(w) || new Map()).get(c) || {}).score || 0,
      cc: (c, k) => ((idx.cc.get(c) || new Map()).get(k) || {}).score || 0,
      wk: (w, k) => ((idx.wcond.get(w) || new Map()).get(k) || {}).score || 0,
    };
    return idx;
  };

  /* ---------- Excel ---------- */
  function sheetKeyOf(name) {
    const n = norm(name).replace(/ /g, "");
    for (const k of Object.keys(SHEETS)) {
      if (norm(SHEETS[k].name).replace(/ /g, "") === n) return k;
    }
    return null;
  }

  function pick(row, ...aliases) {
    for (const key of Object.keys(row)) {
      const nk = norm(key);
      if (aliases.some((a) => norm(a) === nk)) return String(row[key] == null ? "" : row[key]).trim();
    }
    return "";
  }

  function toScore(v, warn, ctx) {
    if (v === "" || v == null) return 4;
    const n = Number(v);
    if (!isFinite(n)) {
      warn(`${ctx}: score "${v}" is not a number; used 4.`);
      return 4;
    }
    return Math.max(1, Math.min(5, Math.round(n)));
  }

  /* Returns { db, errors[], warnings[] }.  db is null when there are blocking errors. */
  W.parseWorkbook = function (arrayBuffer) {
    const errors = [];
    const warnings = [];
    const warn = (m) => warnings.length < 60 && warnings.push(m);
    let wb;
    try {
      wb = XLSX.read(arrayBuffer, { type: "array" });
    } catch (e) {
      return { db: null, errors: ["That file could not be read as an Excel workbook (.xlsx)."], warnings };
    }
    const rowsBy = {};
    wb.SheetNames.forEach((sn) => {
      const k = sheetKeyOf(sn);
      if (k) rowsBy[k] = XLSX.utils.sheet_to_json(wb.Sheets[sn], { defval: "", raw: true });
    });
    ["wines", "cheeses", "condiments", "wineCheese", "cheeseCondiment"].forEach((k) => {
      if (!rowsBy[k]) errors.push(`Missing sheet "${SHEETS[k].name}".`);
    });
    if (errors.length) return { db: null, errors, warnings };
    rowsBy.wineCondiment = rowsBy.wineCondiment || [];

    const db = {
      meta: { version: "uploaded", source: "Uploaded spreadsheet", updatedAt: new Date().toISOString() },
      wines: [], cheeses: [], condiments: [],
      wineCheese: [], cheeseCondiment: [], wineCondiment: [],
    };

    const dedupe = (rows, mapFn, label) => {
      const seen = new Map();
      rows.forEach((r, i) => {
        const o = mapFn(r);
        if (!o.name) {
          if (Object.values(r).some((v) => String(v).trim())) warn(`${label} row ${i + 2}: no name, skipped.`);
          return;
        }
        const k = norm(o.name);
        if (seen.has(k)) warn(`${label}: "${o.name}" appears more than once; the last row wins.`);
        seen.set(k, o);
      });
      return [...seen.values()];
    };

    db.wines = dedupe(rowsBy.wines, (r) => ({
      name: pick(r, "Name", "Wine", "Style", "Wine Name"),
      type: pick(r, "Type", "Color", "Colour"),
      body: pick(r, "Body"),
      sweetness: pick(r, "Sweetness", "Sweet"),
      notes: pick(r, "Notes", "Description"),
    }), "Wines");
    db.cheeses = dedupe(rowsBy.cheeses, (r) => ({
      name: pick(r, "Name", "Cheese", "Cheese Name"),
      milk: pick(r, "Milk"),
      texture: pick(r, "Texture", "Type", "Style"),
      intensity: pick(r, "Intensity", "Strength", "Flavor"),
      origin: pick(r, "Origin", "Country"),
      notes: pick(r, "Notes", "Description"),
    }), "Cheeses");
    db.condiments = dedupe(rowsBy.condiments, (r) => ({
      name: pick(r, "Name", "Condiment", "Condiment Name"),
      category: pick(r, "Category", "Type"),
      notes: pick(r, "Notes", "Description"),
    }), "Condiments");

    if (!db.wines.length) errors.push('Sheet "Wines" has no rows.');
    if (!db.cheeses.length) errors.push('Sheet "Cheeses" has no rows.');
    if (!db.condiments.length) errors.push('Sheet "Condiments" has no rows.');
    if (errors.length) return { db: null, errors, warnings };

    const idx = {
      w: new Map(db.wines.map((x) => [norm(x.name), x.name])),
      c: new Map(db.cheeses.map((x) => [norm(x.name), x.name])),
      k: new Map(db.condiments.map((x) => [norm(x.name), x.name])),
    };

    const pairs = (rows, label, aCols, bCols, aMap, bMap, aKey, bKey) => {
      const out = new Map();
      rows.forEach((r, i) => {
        const a = pick(r, ...aCols), b = pick(r, ...bCols);
        if (!a && !b) return;
        const ctx = `${label} row ${i + 2}`;
        const an = aMap.get(norm(a)), bn = bMap.get(norm(b));
        if (!an) return warn(`${ctx}: "${a}" is not in the ${aKey} list; skipped.`);
        if (!bn) return warn(`${ctx}: "${b}" is not in the ${bKey} list; skipped.`);
        out.set(norm(an) + "|" + norm(bn), {
          [aKey]: an, [bKey]: bn,
          score: toScore(pick(r, "Score", "Rating", "Strength"), warn, ctx),
          note: pick(r, "Note", "Notes", "Why"),
        });
      });
      return [...out.values()];
    };

    db.wineCheese = pairs(rowsBy.wineCheese, "Wine-Cheese", ["Wine", "Wine Name"], ["Cheese", "Cheese Name"], idx.w, idx.c, "wine", "cheese");
    db.cheeseCondiment = pairs(rowsBy.cheeseCondiment, "Cheese-Condiment", ["Cheese", "Cheese Name"], ["Condiment", "Condiment Name"], idx.c, idx.k, "cheese", "condiment");
    db.wineCondiment = pairs(rowsBy.wineCondiment, "Wine-Condiment", ["Wine", "Wine Name"], ["Condiment", "Condiment Name"], idx.w, idx.k, "wine", "condiment");

    if (!db.wineCheese.length) errors.push('Sheet "Wine-Cheese" has no usable rows.');
    if (!db.cheeseCondiment.length) errors.push('Sheet "Cheese-Condiment" has no usable rows.');
    if (errors.length) return { db: null, errors, warnings };

    // Soft completeness checks
    const wUsed = new Set(db.wineCheese.map((r) => norm(r.wine)));
    const cUsed = new Set(db.wineCheese.map((r) => norm(r.cheese)));
    db.wines.forEach((w) => !wUsed.has(norm(w.name)) && warn(`Wine "${w.name}" has no cheese pairings.`));
    db.cheeses.forEach((c) => !cUsed.has(norm(c.name)) && warn(`Cheese "${c.name}" has no wine pairings.`));
    return { db, errors, warnings };
  };

  /* Merge: rows in `incoming` add to or update `base`. */
  W.mergeDb = function (base, incoming) {
    const byKey = (arr, kf) => new Map(arr.map((x) => [kf(x), x]));
    const merge = (a, b, kf) => {
      const m = byKey(a, kf);
      b.forEach((x) => m.set(kf(x), x));
      return [...m.values()];
    };
    const n1 = (x) => norm(x.name);
    return {
      meta: { version: "merged", source: "Merged spreadsheet", updatedAt: new Date().toISOString() },
      wines: merge(base.wines, incoming.wines, n1),
      cheeses: merge(base.cheeses, incoming.cheeses, n1),
      condiments: merge(base.condiments, incoming.condiments, n1),
      wineCheese: merge(base.wineCheese, incoming.wineCheese, (x) => norm(x.wine) + "|" + norm(x.cheese)),
      cheeseCondiment: merge(base.cheeseCondiment, incoming.cheeseCondiment, (x) => norm(x.cheese) + "|" + norm(x.condiment)),
      wineCondiment: merge(base.wineCondiment, incoming.wineCondiment, (x) => norm(x.wine) + "|" + norm(x.condiment)),
    };
  };

  /* "Local edits": pairings the user adds on this device. They sit on top of the database and
     survive spreadsheet uploads, so a refresh from Excel never wipes them. */
  W.EMPTY_OVERRIDES = () => ({ wineCheese: [], cheeseCondiment: [], wineCondiment: [] });
  /* a local edit row may carry added: "wine" | "cheese" | "condiment", meaning that field names a brand-new item */
  W.ovAdded = (ov) => {
    const out = [];
    ["wineCheese", "cheeseCondiment", "wineCondiment"].forEach((k) =>
      ((ov && ov[k]) || []).forEach((r) => {
        if (r.added && r[r.added]) out.push({ list: r.added + "s", field: r.added, name: r[r.added], info: r.info || null });
      })
    );
    return out;
  };

  W.applyOverrides = function (db, ov) {
    if (!ov) return db;
    /* items created by a local edit (a wine, cheese or condiment not in the database) join the lists */
    const extra = { wines: [], cheeses: [], condiments: [] };
    W.ovAdded(ov).forEach((a) => {
      if (![...db[a.list], ...extra[a.list]].some((x) => norm(x.name) === norm(a.name))) extra[a.list].push({ ...(a.info || {}), name: a.name, local: true });
    });
    db = { ...db, wines: db.wines.concat(extra.wines), cheeses: db.cheeses.concat(extra.cheeses), condiments: db.condiments.concat(extra.condiments) };
    const has = (list) => new Set(list.map((x) => norm(x.name)));
    const W_ = has(db.wines), C_ = has(db.cheeses), K_ = has(db.condiments);
    const ok = {
      wineCheese: (x) => W_.has(norm(x.wine)) && C_.has(norm(x.cheese)),
      cheeseCondiment: (x) => C_.has(norm(x.cheese)) && K_.has(norm(x.condiment)),
      wineCondiment: (x) => W_.has(norm(x.wine)) && K_.has(norm(x.condiment)),
    };
    const m = (base, extra, kf, check) => {
      extra = (extra || []).filter(check);
      if (!extra.length) return base;
      const map = new Map(base.map((x) => [kf(x), x]));
      /* a local edit may leave its score blank; the engine counts a blank score as 4 (the same default the spreadsheet import uses) */
      extra.forEach((x) => map.set(kf(x), { ...x, score: Number(x.score) || 4, local: true }));
      return [...map.values()];
    };
    return {
      ...db,
      wineCheese: m(db.wineCheese, ov.wineCheese, (x) => norm(x.wine) + "|" + norm(x.cheese), ok.wineCheese),
      cheeseCondiment: m(db.cheeseCondiment, ov.cheeseCondiment, (x) => norm(x.cheese) + "|" + norm(x.condiment), ok.cheeseCondiment),
      wineCondiment: m(db.wineCondiment, ov.wineCondiment, (x) => norm(x.wine) + "|" + norm(x.condiment), ok.wineCondiment),
    };
  };

  W.dbCounts = (db) => ({
    wines: db.wines.length,
    cheeses: db.cheeses.length,
    condiments: db.condiments.length,
    wineCheese: db.wineCheese.length,
    cheeseCondiment: db.cheeseCondiment.length,
    wineCondiment: db.wineCondiment.length,
  });

  function dbToWorkbook(db, withReadme) {
    const wb = XLSX.utils.book_new();
    const add = (key, rows) => {
      const ws = XLSX.utils.aoa_to_sheet([SHEETS[key].cols, ...rows]);
      ws["!cols"] = SHEETS[key].cols.map((c) => ({ wch: c === "Notes" || c === "Note" ? 48 : 28 }));
      XLSX.utils.book_append_sheet(wb, ws, SHEETS[key].name);
    };
    if (withReadme) {
      const readme = [
        ["Wine & Cheese Planner - pairing database"],
        [""],
        ["How to update the app: edit the sheets below, save as .xlsx, then Library > Upload spreadsheet."],
        ["Keep the sheet names and the header row exactly as they are. Add or remove rows freely."],
        [""],
        ["Wines / Cheeses / Condiments: the master lists. Name must be unique."],
        ["Wine-Cheese, Cheese-Condiment, Wine-Condiment: one row per pairing. Names must match the master lists."],
        ["Score: 5 = classic/ideal, 4 = great, 3 = good. Anything you do not list is treated as 'not recommended'. Blank = 4."],
        ["Note (optional): a short reason shown on the menu, e.g. 'Acidity cuts the richness'."],
        ["Wine-Condiment is optional; if it is missing, condiments are chosen from the cheese pairings alone."],
        [""],
        ["Tip: wines are styles/grapes (e.g. 'Pinot Noir'), not brands. On the Menu tab you can type your own bottle name next to each wine."],
      ];
      const ws = XLSX.utils.aoa_to_sheet(readme);
      ws["!cols"] = [{ wch: 120 }];
      XLSX.utils.book_append_sheet(wb, ws, "README");
    }
    add("wines", db.wines.map((x) => [x.name, x.type, x.body, x.sweetness, x.notes]));
    add("cheeses", db.cheeses.map((x) => [x.name, x.milk, x.texture, x.intensity, x.origin, x.notes]));
    add("condiments", db.condiments.map((x) => [x.name, x.category, x.notes]));
    add("wineCheese", db.wineCheese.map((x) => [x.wine, x.cheese, x.score, x.note]));
    add("cheeseCondiment", db.cheeseCondiment.map((x) => [x.cheese, x.condiment, x.score, x.note]));
    add("wineCondiment", db.wineCondiment.map((x) => [x.wine, x.condiment, x.score, x.note]));
    return wb;
  }

  W.dbToWorkbook = dbToWorkbook;
  W.exportDb = function (db, filename) {
    XLSX.writeFile(dbToWorkbook(db, true), filename || "pairing-database.xlsx");
  };

  /* Starter template: a few example rows so the format is obvious. */
  W.exportTemplate = function () {
    const seed = W.buildSeedDb();
    const sample = {
      wines: seed.wines.slice(0, 3),
      cheeses: seed.cheeses.slice(0, 3),
      condiments: seed.condiments.slice(0, 3),
      wineCheese: [
        { wine: seed.wines[0].name, cheese: seed.cheeses[5].name, score: 5, note: "Bubbles cut through the buttery richness" },
      ],
      cheeseCondiment: [{ cheese: seed.cheeses[0].name, condiment: seed.condiments[9].name, score: 5, note: "" }],
      wineCondiment: [{ wine: seed.wines[0].name, condiment: seed.condiments[36].name, score: 4, note: "" }],
    };
    // Make sure referenced names exist in sample lists
    sample.cheeses.push(seed.cheeses[5]);
    sample.condiments.push(seed.condiments[9], seed.condiments[36]);
    XLSX.writeFile(dbToWorkbook(sample, true), "pairing-database-TEMPLATE.xlsx");
  };
})();


