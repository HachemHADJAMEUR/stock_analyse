/*
 * Génère une page HTML détaillée par société dans pages/ (+ pages/index.html).
 * Sources : Recap_dashboard.html (tableau COMPANIES), data/*.json (snapshots),
 * fiches/<Société>_analyse.md (contenu complet, converti en HTML).
 * Usage : node tools/generate_pages.js   (depuis C:\Projects\Stock)
 * À relancer après chaque check pour régénérer les pages.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "pages");
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

/* ---------- sources ---------- */
const html = fs.readFileSync(path.join(ROOT, "Recap_dashboard.html"), "utf8");
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const COMPANIES = new Function("return " + src.match(/var COMPANIES = (\[[\s\S]*?\]);\n\n  var CMP_ROWS/)[1])();

const snapshots = fs.readdirSync(path.join(ROOT, "data"))
  .filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
const extra = {}; // name -> merged snapshot data (les plus récents écrasent)
for (const f of snapshots) {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, "data", f), "utf8"));
  for (const c of j.companies) extra[c.name] = Object.assign({}, extra[c.name], c, { snapshotDate: j.snapshotDate });
}

// nom (dashboard) -> base du fichier _analyse.md
const FICHE = {
  "Microsoft": "Microsoft", "Hermès": "Hermes", "Novo Nordisk": "NovoNordisk", "Nvidia": "Nvidia",
  "Eli Lilly": "EliLilly", "Ferrari": "Ferrari", "Inditex": "Inditex", "EssilorLuxottica": "Essilor",
  "ASML": "ASML", "Johnson & Johnson": "JNJ", "SAP": "SAP", "Safran": "Safran",
  "Air Liquide": "AirLiquide", "Vinci": "Vinci", "L'Oréal": "Loreal", "Schneider Electric": "Schneider",
  "Legrand": "Legrand", "GTT": "GTT", "Constellation Energy": "Constellation", "Sanofi": "Sanofi",
  "Moncler": "Moncler", "Danone": "Danone", "Vusion": "Vusion", "TotalEnergies": "TotalEnergies",
  "SPIE": "Spie", "Michelin": "Michelin", "Chevron": "Chevron", "Engie": "Engie",
  "Bénéteau": "Beneteau", "Soitec": "Soitec", "Uber": "Uber", "Riber": "Riber",
  "TSMC": "TSMC", "Micron": "Micron", "Qualcomm": "Qualcomm", "Broadcom": "Broadcom",
  "ETF HSBC World Islamic": "ETF_HSBC_Islamic", "SK Hynix": "SKHynix", "Western Digital": "WesternDigital",
  "Tesla": "Tesla"
};

/* ---------- helpers ---------- */
const gs = c => c.scores.reduce((a, b) => a + b, 0) / c.scores.length;
const fr = v => v.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const flagOf = c => c.flag || c.zone.split(" ")[0];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function cellStyle(v) {
  if (Math.abs(v - 5) < 0.05) return "background:var(--grid);color:var(--ink)";
  const above = v > 5;
  const alpha = Math.min((Math.abs(v - 5) / 5) * 0.88 + 0.06, 0.94);
  const rgb = above ? "var(--good-rgb)" : "var(--crit-rgb)";
  const txt = alpha > 0.5 ? "#ffffff" : "var(--ink)";
  return "background:rgba(" + rgb + "," + alpha.toFixed(2) + ");color:" + txt;
}

/* mini-convertisseur Markdown -> HTML (titres, tables, listes, citations, gras/italique, hr) */
function inline(s) {
  return esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}
function mdToHtml(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let i = 0;
  let skippedH1 = false;
  while (i < lines.length) {
    const l = lines[i];
    if (/^#\s/.test(l) && !skippedH1) { skippedH1 = true; i++; continue; } // le h1 est déjà dans l'en-tête de page
    if (/^\s*$/.test(l)) { i++; continue; }
    if (/^---+\s*$/.test(l)) { out.push("<hr>"); i++; continue; }
    const h = l.match(/^(#{1,4})\s+(.*)$/);
    if (h) { const lv = Math.min(h[1].length + 1, 5); out.push(`<h${lv}>${inline(h[2])}</h${lv}>`); i++; continue; }
    if (/^>\s?/.test(l)) {
      const q = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { q.push(inline(lines[i].replace(/^>\s?/, ""))); i++; }
      out.push("<blockquote>" + q.join("<br>") + "</blockquote>"); continue;
    }
    if (/^\|/.test(l)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
      const cells = r => r.replace(/^\||\|$/g, "").split("|").map(x => x.trim());
      let bodyStart = 1;
      if (!(rows[1] && /^[\s|:-]+$/.test(rows[1]))) bodyStart = 0;
      const thead = bodyStart === 1 ? "<thead><tr>" + cells(rows[0]).map(c => "<th>" + inline(c) + "</th>").join("") + "</tr></thead>" : "";
      const bodyRows = rows.slice(bodyStart === 1 ? 2 : 0);
      const tbody = "<tbody>" + bodyRows.map(r => "<tr>" + cells(r).map(c => "<td>" + inline(c) + "</td>").join("") + "</tr>").join("") + "</tbody>";
      out.push('<div class="tblwrap"><table>' + thead + tbody + "</table></div>"); continue;
    }
    if (/^[-*]\s+/.test(l)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) { items.push("<li>" + inline(lines[i].replace(/^[-*]\s+/, "")) + "</li>"); i++; }
      out.push("<ul>" + items.join("") + "</ul>"); continue;
    }
    if (/^\d+\.\s+/.test(l)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) { items.push("<li>" + inline(lines[i].replace(/^\d+\.\s+/, "")) + "</li>"); i++; }
      out.push("<ol>" + items.join("") + "</ol>"); continue;
    }
    if (/^\\\*/.test(l)) { out.push("<p class='muted'>" + inline(l.replace(/^\\/, "")) + "</p>"); i++; continue; }
    out.push("<p>" + inline(l) + "</p>"); i++;
  }
  return out.join("\n");
}

/* ---------- CSS commun (aligné sur Recap_dashboard.html) ---------- */
const CSS = `
  :root {
    --page:#f9f9f7; --surface:#fcfcfb; --ink:#0b0b0b; --ink-2:#52514e; --muted:#898781;
    --grid:#e1e0d9; --border:rgba(11,11,11,.10);
    --accent:#2a78d6; --accent-wash:rgba(42,120,214,.10);
    --good-rgb:12,163,12; --crit-rgb:208,59,59; --good:#0ca30c; --good-text:#006300;
    --warning:#fab219; --serious:#ec835a; --critical:#d03b3b;
    --chip-good-bg:rgba(12,163,12,.12); --chip-warn-bg:rgba(250,178,25,.16);
    --chip-serious-bg:rgba(236,131,90,.16); --chip-crit-bg:rgba(208,59,59,.12);
  }
  @media (prefers-color-scheme: dark) { :root {
    --page:#0d0d0d; --surface:#1a1a19; --ink:#fff; --ink-2:#c3c2b7; --muted:#898781;
    --grid:#2c2c2a; --border:rgba(255,255,255,.10);
    --accent:#3987e5; --accent-wash:rgba(57,135,229,.14);
    --good-text:#0ca30c; --chip-good-bg:rgba(12,163,12,.18); --chip-crit-bg:rgba(208,59,59,.20);
  } }
  :root[data-theme="dark"] {
    --page:#0d0d0d; --surface:#1a1a19; --ink:#fff; --ink-2:#c3c2b7; --muted:#898781;
    --grid:#2c2c2a; --border:rgba(255,255,255,.10);
    --accent:#3987e5; --accent-wash:rgba(57,135,229,.14);
    --good-text:#0ca30c; --chip-good-bg:rgba(12,163,12,.18); --chip-crit-bg:rgba(208,59,59,.20);
  }
  :root[data-theme="light"] {
    --page:#f9f9f7; --surface:#fcfcfb; --ink:#0b0b0b; --ink-2:#52514e; --muted:#898781;
    --grid:#e1e0d9; --border:rgba(11,11,11,.10);
    --accent:#2a78d6; --accent-wash:rgba(42,120,214,.10); --good-text:#006300;
    --chip-good-bg:rgba(12,163,12,.12); --chip-crit-bg:rgba(208,59,59,.12);
  }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--page); color:var(--ink);
    font-family:system-ui,-apple-system,"Segoe UI",sans-serif; line-height:1.55; -webkit-font-smoothing:antialiased; }
  .wrap { max-width:900px; margin:0 auto; padding:32px 20px 64px; }
  .topnav { display:flex; justify-content:space-between; gap:10px; font-size:13px; margin-bottom:18px; flex-wrap:wrap; }
  .topnav a { color:var(--accent); text-decoration:none; }
  .topnav a:hover { text-decoration:underline; }
  .eyebrow { font-size:12px; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); font-weight:600; margin:0 0 6px; }
  h1 { font-size:clamp(26px,4.5vw,36px); line-height:1.15; margin:0 0 4px; letter-spacing:-.01em; }
  .sub { color:var(--ink-2); margin:0 0 4px; font-size:14px; }
  .profile { display:inline-block; font-size:12.5px; font-weight:600; background:var(--accent-wash); border-radius:999px; padding:3px 12px; margin:8px 0 4px; }
  .price-row { display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; margin:10px 0 2px; }
  .price { font-size:34px; font-weight:600; line-height:1; }
  .delta { font-size:14px; font-weight:600; color:var(--ink-2); }
  .asof { font-size:12.5px; color:var(--muted); margin-bottom:8px; }
  .chip { display:inline-flex; align-items:center; gap:6px; font-size:12.5px; font-weight:600; border-radius:999px; padding:3px 12px; white-space:nowrap; }
  .chip::before { content:""; width:7px; height:7px; border-radius:50%; }
  .chip.good { background:var(--chip-good-bg); } .chip.good::before { background:var(--good); }
  .chip.warn { background:var(--chip-warn-bg); } .chip.warn::before { background:var(--warning); }
  .chip.serious { background:var(--chip-serious-bg); } .chip.serious::before { background:var(--serious); }
  .chip.crit { background:var(--chip-crit-bg); } .chip.crit::before { background:var(--critical); }
  .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:10px; margin:16px 0; }
  .stat { background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:10px 12px; }
  .stat .l { font-size:11px; color:var(--muted); text-transform:uppercase; letter-spacing:.05em; }
  .stat .v { font-size:16px; font-weight:600; font-variant-numeric:tabular-nums; }
  .scorebar { display:flex; gap:4px; flex-wrap:wrap; margin:14px 0 4px; }
  .scorebar .cell { display:flex; flex-direction:column; align-items:center; justify-content:center;
    min-width:74px; border-radius:8px; padding:7px 6px; font-weight:700; font-variant-numeric:tabular-nums; }
  .scorebar .cell small { font-weight:600; font-size:10px; opacity:.85; letter-spacing:.03em; text-transform:uppercase; }
  .card { background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px 22px; margin-top:18px; }
  .card.sharia { border-left:4px solid var(--accent); }
  .fiche h2 { font-size:14px; letter-spacing:.1em; text-transform:uppercase; color:var(--muted); font-weight:600; margin:28px 0 10px; padding-bottom:8px; border-bottom:1px solid var(--grid); }
  .fiche h3 { font-size:16px; margin:20px 0 8px; }
  .fiche blockquote { margin:10px 0; padding:10px 14px; border-left:3px solid var(--accent); background:var(--accent-wash); border-radius:0 8px 8px 0; font-size:14px; }
  .fiche hr { border:none; border-top:1px solid var(--grid); margin:22px 0; }
  .fiche ul, .fiche ol { padding-left:22px; font-size:14.5px; }
  .fiche li { margin:4px 0; }
  .fiche p { font-size:14.5px; }
  .fiche p.muted { color:var(--muted); font-size:12.5px; }
  .tblwrap { overflow-x:auto; margin:10px 0; }
  table { border-collapse:collapse; width:100%; font-size:13.5px; }
  th { text-align:left; font-size:11.5px; text-transform:uppercase; letter-spacing:.06em; color:var(--muted); font-weight:600; padding:7px 12px 7px 0; border-bottom:1px solid var(--grid); white-space:nowrap; }
  td { padding:8px 12px 8px 0; border-bottom:1px solid var(--grid); vertical-align:top; }
  tr:last-child td { border-bottom:none; }
  .next { margin-top:14px; padding:12px 14px; border-radius:8px; background:var(--accent-wash); font-size:14px; }
  footer { margin-top:36px; font-size:12px; color:var(--muted); }
  a { color:var(--accent); }
`;

/* ---------- génération des pages ---------- */
const CRIT = ["Business", "Moat", "Résilience", "Croissance", "Rentabilité", "Valorisation", "Risque"];
const sorted = COMPANIES.slice().sort((a, b) => gs(b) - gs(a));

sorted.forEach((c, idx) => {
  const base = FICHE[c.name];
  if (!base) { console.warn("! pas de fiche pour", c.name); return; }
  const fichePath = path.join(ROOT, "fiches", base + "_analyse.md");
  const ficheHtml = fs.existsSync(fichePath) ? mdToHtml(fs.readFileSync(fichePath, "utf8")) : "<p>Fiche introuvable.</p>";
  const ex = extra[c.name] || {};
  const g = gs(c);
  const prev = sorted[(idx - 1 + sorted.length) % sorted.length];
  const next = sorted[(idx + 1) % sorted.length];

  const statsHtml = c.stats.map(s => `<div class="stat"><div class="l">${esc(s.l)}</div><div class="v">${esc(s.v)}</div></div>`).join("");
  const scoreCells = c.scores.map((v, i) =>
    `<div class="cell" style="${cellStyle(v)}"><small>${CRIT[i]}</small>${v}</div>`).join("") +
    `<div class="cell" style="${cellStyle(g)}"><small>Global</small>${fr(g)}</div>`;
  const linesHtml = c.lines.map(l => `<tr><td style="color:var(--muted);white-space:nowrap;font-size:12.5px">${esc(l.k)}</td><td>${esc(l.t)}</td></tr>`).join("");
  const shariaTxt = ex.sharia ? esc(ex.sharia) : "voir RECAP §3";

  const page = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.name)} — fiche détaillée</title>
<style>${CSS}</style>
</head>
<body>
<div class="wrap">
  <nav class="topnav">
    <span><a href="index.html">📊 Index</a> · <a href="../Recap_dashboard.html">Vue d'ensemble</a></span>
    <span><a href="${FICHE[prev.name]}.html">← ${esc(prev.name)}</a> · <a href="${FICHE[next.name]}.html">${esc(next.name)} →</a></span>
  </nav>
  <header>
    <p class="eyebrow">${esc(c.sector)} · ${esc(c.zone)}</p>
    <h1>${flagOf(c)} ${esc(c.name)} <span style="font-size:16px;color:var(--ink-2);font-weight:600">· ${fr(g)}/10</span></h1>
    <p class="sub">${esc(c.ticker)}</p>
    <span class="profile">${esc(c.profile)}</span>
    <div class="price-row">
      <span class="price">${esc(c.price)}</span>
      <span class="delta">${esc(c.delta)}</span>
      <span class="chip ${c.status.cls}">${esc(c.status.txt)}</span>
    </div>
    <div class="asof">${esc(c.asof)}</div>
  </header>

  <div class="stats">${statsHtml}</div>

  <div class="scorebar">${scoreCells}</div>
  <p class="asof">Scorecard /10 — 🟢 &gt; 5 &gt; 🔴 · Risque : 10 = peu risqué · Global = moyenne des 7 critères</p>

  <div class="card">
    <div class="tblwrap"><table><tbody>${linesHtml}</tbody></table></div>
    <div class="next">📅 ${c.next}</div>
  </div>

  <div class="card sharia">☪️ <strong>Charia :</strong> ${shariaTxt}</div>
  ${ex.checkNotes ? `<div class="card">📝 <strong>Notes du dernier snapshot (${esc(ex.snapshotDate || "")}) :</strong> ${esc(ex.checkNotes)}</div>` : ""}

  <div class="fiche">
    <h2 style="margin-top:36px">📄 Fiche complète (fiches/${esc(base)}_analyse.md)</h2>
    ${ficheHtml}
  </div>

  <footer>
    Généré le ${new Date().toLocaleDateString("fr-FR")} par <code>tools/generate_pages.js</code> à partir de
    <code>fiches/${esc(base)}_analyse.md</code>, <code>Recap_dashboard.html</code> et <code>data/</code> ·
    Régénérer après chaque check · Ne constitue pas un conseil en investissement.
  </footer>
</div>
</body>
</html>`;
  fs.writeFileSync(path.join(OUT, base + ".html"), page);
  console.log("✓", base + ".html");
});

/* ---------- index ---------- */
const rows = sorted.map(c => {
  const ex = extra[c.name] || {};
  return `<tr>
    <td style="white-space:nowrap"><a href="${FICHE[c.name]}.html" style="font-weight:600;text-decoration:none">${flagOf(c)} ${esc(c.name)}</a></td>
    <td><div style="display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:28px;border-radius:6px;font-weight:700;${cellStyle(gs(c))}">${fr(gs(c))}</div></td>
    <td>${esc(c.sector)}</td>
    <td style="white-space:nowrap">${esc(c.price)}</td>
    <td><span class="chip ${c.status.cls}">${esc(c.status.txt)}</span></td>
    <td style="white-space:nowrap">${esc(ex.nextEvent || "—")}</td>
  </tr>`;
}).join("");

const index = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Fiches détaillées — index</title>
<style>${CSS}</style>
</head>
<body>
<div class="wrap" style="max-width:1080px">
  <nav class="topnav"><span><a href="../Recap_dashboard.html">← Vue d'ensemble</a></span></nav>
  <p class="eyebrow">Portefeuille · Fiches détaillées</p>
  <h1>Une page par société</h1>
  <p class="sub">${sorted.length} sociétés, triées par score global · cliquer sur un nom pour ouvrir sa fiche</p>
  <div class="card"><div class="tblwrap"><table>
    <thead><tr><th>Société</th><th>Score</th><th>Secteur</th><th>Cours</th><th>Statut</th><th>Prochain RDV</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  <footer>Généré par <code>tools/generate_pages.js</code> · Ne constitue pas un conseil en investissement.</footer>
</div>
</body>
</html>`;
fs.writeFileSync(path.join(OUT, "index.html"), index);
console.log("✓ index.html —", sorted.length, "sociétés");
