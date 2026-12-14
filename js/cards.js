/* Card content + printable sheet layout (Avery-style grids). All measurements are in inches.
   The default look follows the user's own Word design: Bodoni titles, an ornament divider,
   then "Pairing (Wine)" lines inside a double-line frame. */
(function () {
  const W = (window.WCP = window.WCP || {});

  /* NOTE: grid geometry is approximate for each product family. Every number is editable on
     the Cards tab and the alignment test prints cell outlines so you can verify on a real sheet. */
  W.PRESETS = [
    { id: "5302", name: "Avery 5302 Small Tent Cards, 2 x 3.5 in folded, 4 per sheet (also 5812, 5913, 3328, 95324)", pageW: 8.5, pageH: 11, cols: 2, rows: 2, cellW: 3.5, cellH: 4, left: 0.5, top: 1.25, hGap: 0.5, vGap: 0.5, fold: true },
    { id: "5881", name: "Avery 5881 Print-to-the-Edge Business Cards (2 x 3.5 in, 8 per sheet, flat)", pageW: 8.5, pageH: 11, cols: 2, rows: 4, cellW: 3.5, cellH: 2, left: 0.75, top: 1.5, hGap: 0, vGap: 0, fold: false },
    { id: "5371", name: "Avery 5371 Business Cards (2 x 3.5 in, 10 per sheet, flat)", pageW: 8.5, pageH: 11, cols: 2, rows: 5, cellW: 3.5, cellH: 2, left: 0.75, top: 0.5, hGap: 0, vGap: 0, fold: false },
    { id: "5305", name: "Avery 5305 Medium Tent Cards (2.5 x 8.5 in folded, 2 per sheet; approximate)", pageW: 8.5, pageH: 11, cols: 1, rows: 2, cellW: 8.5, cellH: 5, left: 0, top: 0.5, hGap: 0, vGap: 0, fold: true },
    { id: "custom", name: "Custom", pageW: 8.5, pageH: 11, cols: 2, rows: 2, cellW: 3.5, cellH: 4, left: 0.5, top: 1.25, hGap: 0.5, vGap: 0.5, fold: true },
  ];
  W.FONT_BODONI = "'Bodoni MT', 'Bodoni Moda', 'Bodoni 72', Didot, Georgia, serif";
  W.FONT_BODONI_COND = "'Bodoni MT Condensed', 'Bodoni Moda', 'Bodoni 72', Didot, Georgia, serif";

  W.DEFAULT_DESIGN = {
    fit: "cover",
    insetT: 0.2, insetR: 0.3, insetB: 0.2, insetL: 0.3,
    color: "#111111",
    accent: "#444444",
    font: W.FONT_BODONI,
    align: "center",
    baseSize: 11,
    frame: "double",       // double | single | none
    frameInset: 0.1,
    divider: "scroll",     // scroll | leaf | thin | none
    layout: "inline",      // inline: "Item (Wine)" | below: wine on its own line | heading: wine under divider
    showDesc: true,
    showNotes: false,
    maxLines: 3,
    tip: "Take a small bite of cheese with each pairing; let it warm slightly on your tongue before chewing. Look for contrast in textures (chewy vs smooth vs crumbly) and flavors (acidic, nutty, sharp, and sweet) and how they balance the cheese\u2019s finish.",
  };

  W.DIVIDERS = {
    scroll: "assets/divider-scroll.png",
    leaf: "assets/divider-leaf.png",
    thin: "assets/divider-thin.png",
  };

  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  W.esc = esc;

  /* ---------- card content from a plan ---------- */
  /* card = { id, type, title, desc, lines:[{item, wine, note}], tip } */
  W.buildCards = function (plan, want, design) {
    want = want || { Cheese: true, Wine: false, Condiment: false, Tip: false };
    const cards = [];
    if (want.Cheese) {
      plan.cheeses.forEach((c) => {
        cards.push({
          id: "cheese:" + c.key,
          type: "Cheese",
          title: c.name,
          desc: c.info.notes || "",
          lines: c.lines.map((l) => ({ item: l.item, wine: l.wine, note: l.note, blankWine: l.blankWine, blankItem: l.blankItem })),
        });
      });
    }
    if (want.Wine) {
      plan.styles.forEach((s) => {
        const named = s.label !== s.name;
        cards.push({
          id: "wine:" + s.key,
          type: "Wine",
          title: named ? s.label : s.name,
          desc: [named ? s.name : "", s.info.notes].filter(Boolean).join(" \u2013 "),
          lines: s.pairs.slice(0, 3).map((p) => ({ item: p.cheese, wine: "", note: p.condiments.join(" + ") })),
        });
      });
    }
    if (want.Condiment) {
      plan.condiments.forEach((k) => {
        cards.push({
          id: "cond:" + k.key,
          type: "Condiment",
          title: k.name,
          desc: k.info.notes || "",
          lines: k.cheeses.slice(0, 3).map((n) => ({ item: n, wine: "", note: "" })),
        });
      });
    }
    if (want.Tip && design && design.tip) {
      cards.push({ id: "tip", type: "Tip", title: "", desc: "", lines: [], tip: design.tip });
    }
    return cards;
  };

  /* ---------- geometry ---------- */
  const faceH = (t) => (t.fold ? t.cellH / 2 : t.cellH);
  W.faceSize = (t) => ({ w: t.cellW, h: faceH(t) });
  W.perSheet = (t) => t.cols * t.rows;

  function condFont(d) {
    return /bodoni/i.test(d.font) ? W.FONT_BODONI_COND : d.font;
  }

  function bodyHTML(card, d) {
    if (!card) return "";
    if (card.type === "Tip") return `<div class="ftip">${esc(card.tip)}</div>`;
    const lines = card.lines.slice(0, Math.max(1, d.maxLines || 3));
    const wines = [...new Set(lines.map((l) => l.wine).filter(Boolean))];
    const heading = d.layout === "heading" && wines.length === 1 && !lines.some((l) => l.blankWine);
    const layout = d.layout === "below" ? "below" : heading ? "heading" : "inline";
    const div = d.divider !== "none" && W.DIVIDERS[d.divider] ? `<img class="fdiv" alt="" src="${W.DIVIDERS[d.divider]}">` : "";
    let html = `<div class="ftitle">${esc(card.title)}</div>`;
    if (d.showDesc && card.desc) html += `<div class="fdesc">${esc(card.desc)}</div>`;
    html += div;
    if (heading) html += `<div class="fwine head">${esc(wines[0])}</div>`;
    lines.forEach((l) => {
      const blankItem = l.blankItem || !l.item;
      html += `<div class="fitem">${blankItem ? '<span class="fi blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>' : `<span class="fi">${esc(l.item)}</span>`}`;
      const wineTxt = l.blankWine ? '<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>' : esc(l.wine);
      if ((l.wine || l.blankWine) && layout === "inline") html += ` <span class="fwine">(${wineTxt})</span>`;
      html += `</div>`;
      if ((l.wine || l.blankWine) && layout === "below") html += `<div class="fwine under">${wineTxt}</div>`;
      if (d.showNotes && l.note) html += `<div class="fnote">${esc(l.note)}</div>`;
    });    return html;
  }

  function faceHTML(card, t, d, img, rotate) {
    const bg = img
      ? `<div class="fbg img" style="background-size:${d.fit === "stretch" ? "100% 100%" : d.fit}"></div>`
      : "";
    const frame = d.frame && d.frame !== "none"
      ? `<div class="fframe ${d.frame}" style="inset:${d.frameInset}in;border-color:${d.accent}"></div>`
      : "";
    return `<div class="face${rotate ? " rot" : ""}" style="width:${t.cellW}in;height:${faceH(t)}in">
      ${bg}${frame}
      <div class="ftext" style="top:${d.insetT}in;right:${d.insetR}in;bottom:${d.insetB}in;left:${d.insetL}in;color:${d.color};font-family:${d.font};--cond:${condFont(d)};text-align:${d.align};font-size:${d.baseSize}pt;--accent:${d.accent}">
        <div class="fin">${bodyHTML(card, d)}</div>
      </div></div>`;
  }

  /* cells: array of card objects */
  W.sheetsHTML = function (cells, t, d, img, startPos, opts) {
    opts = opts || {};
    const per = W.perSheet(t);
    const total = Math.max(cells.length + (startPos || 0), 1);
    const nSheets = Math.ceil(total / per);
    const sheets = [];
    for (let s = 0; s < nSheets; s++) {
      let inner = "";
      for (let i = 0; i < per; i++) {
        const gi = s * per + i - (startPos || 0);
        const r = Math.floor(i / t.cols), c = i % t.cols;
        const x = t.left + c * (t.cellW + t.hGap);
        const y = t.top + r * (t.cellH + t.vGap);
        const card = gi >= 0 ? cells[gi] : null;
        let content = "";
        if (opts.outline) {
          content = `<div class="outline" style="width:${t.cellW}in;height:${t.cellH}in">${
            t.fold ? '<div class="foldline"></div>' : ""
          }<span>${i + 1}</span></div>`;
        } else if (card) {
          content = t.fold
            ? faceHTML(card, t, d, img, true) + faceHTML(card, t, d, img, false)
            : faceHTML(card, t, d, img, false);
        }
        inner += `<div class="cell${t.fold ? " fold" : ""}" style="left:${x}in;top:${y}in;width:${t.cellW}in;height:${t.cellH}in">${content}</div>`;
      }
      sheets.push(`<div class="sheet-holder" data-w="${t.pageW}" data-h="${t.pageH}"><div class="sheet" style="width:${t.pageW}in;height:${t.pageH - 0.02}in">${inner}</div></div>`);
    }
    return sheets.join("");
  };

  /* shrink text until it fits its box (call after the HTML is in the live DOM, images loaded) */
  W.fitText = function (root, d) {
    root.querySelectorAll(".ftext").forEach((box) => {
      const fin = box.querySelector(".fin");
      if (!fin) return;
      let size = d.baseSize;
      box.style.fontSize = size + "pt";
      let guard = 0;
      while (size > 5 && guard++ < 80 && (fin.offsetHeight > box.clientHeight + 1 || fin.scrollWidth > box.clientWidth + 1)) {
        size -= 0.25;
        box.style.fontSize = size + "pt";
      }
    });
  };

  /* wait for divider images so fitting measures real heights */
  W.imagesReady = function (root) {
    const imgs = [...root.querySelectorAll("img")];
    return Promise.all(imgs.map((im) => (im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))));
  };

  /* scale the page previews to the available width (screen only) */
  W.scaleSheets = function (root) {
    const avail = Math.max(260, root.clientWidth || 600);
    root.querySelectorAll(".sheet-holder").forEach((h) => {
      const w = Number(h.dataset.w) * 96, ht = Number(h.dataset.h) * 96;
      const sc = Math.min(1, avail / w);
      h.style.width = w * sc + "px";
      h.style.height = ht * sc + "px";
      h.querySelector(".sheet").style.transform = `scale(${sc})`;
      h.style.setProperty("--sc", sc);
    });
  };
})();


