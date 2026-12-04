#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const specsSource = fs.readFileSync(path.join(rootDir, "js", "specs-data.js"), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(specsSource, sandbox);
const DATA = sandbox.window.ROYAL_DATA;

if (!DATA) {
  throw new Error("Could not load window.ROYAL_DATA from js/specs-data.js");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceTagInnerBalanced(html, id, innerHtml) {
  const openRegex = new RegExp(`<([a-z0-9]+)\\b[^>]*\\bid="${id}"[^>]*>`, "i");
  const openMatch = openRegex.exec(html);
  if (!openMatch) {
    throw new Error(`Could not find element with id="${id}"`);
  }
  const tagName = openMatch[1].toLowerCase();
  const contentStart = openMatch.index + openMatch[0].length;

  const tokenRegex = new RegExp(`<\\/?${tagName}\\b[^>]*>`, "gi");
  tokenRegex.lastIndex = contentStart;
  let depth = 1;
  let tokenMatch;
  while ((tokenMatch = tokenRegex.exec(html)) !== null) {
    if (tokenMatch[0].startsWith("</")) {
      depth -= 1;
      if (depth === 0) {
        return html.slice(0, contentStart) + innerHtml + html.slice(tokenMatch.index);
      }
    } else if (!tokenMatch[0].endsWith("/>")) {
      depth += 1;
    }
  }
  throw new Error(`Unclosed <${tagName} id="${id}">`);
}

function removeNoscriptBlock(html, blockId) {
  const noscriptRegex = new RegExp(`\\s*<noscript data-seo-prerender="${blockId}">[\\s\\S]*?</noscript>`, "i");
  return html.replace(noscriptRegex, "");
}

function replaceJsonLd(html, jsonLdObj) {
  const formatted = JSON.stringify(jsonLdObj, null, 2)
    .split("\n")
    .map((line) => `    ${line}`)
    .join("\n");
  const ldRegex = /(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/i;
  if (!ldRegex.test(html)) {
    throw new Error("Could not find <script type=\"application/ld+json\"> block");
  }
  return html.replace(ldRegex, `$1\n${formatted}\n  $2`);
}

const BASE_URL = "https://royalpresses.in";
function absUrl(relPath) {
  return `${BASE_URL}/${relPath.replace(/^\.\//, "")}`;
}

// 1. Pre-render machine-range.html (#catalog-featured, #catalog-directory, #plant-photo-grid)
{
  const filePath = path.join(rootDir, "machine-range.html");
  let html = fs.readFileSync(filePath, "utf8");

  function buildActions(m) {
    const specsBtn = m.seriesId
      ? `<a href="./specifications.html?series=${encodeURIComponent(m.seriesId)}" class="machine-card-action">View Specs</a>`
      : "";
    const quoteUrl = `./contact.html?line=${encodeURIComponent(m.rfqOption)}&model=${encodeURIComponent(m.range)}`;
    return `${specsBtn}<a href="${quoteUrl}" class="machine-card-action">Request Quote</a>`;
  }

  const featuredItems = DATA.machineCatalog.filter((m) => m.featured);
  const directoryItems = DATA.machineCatalog.filter((m) => !m.featured);

  const featuredHtml = featuredItems.map((m) => `
          <article class="machine-featured-card">
            <div class="machine-photo-frame">
              <img src="${m.image}" alt="${escapeHtml(m.name)}" loading="lazy" />
            </div>
            <div>
              <span class="machine-tag">${escapeHtml(m.tag)}</span>
              <h3>${escapeHtml(m.name)}</h3>
              <div><span class="machine-range">${escapeHtml(m.range)}</span></div>
              <p>${escapeHtml(m.desc)}</p>
              <div class="machine-specs-line">${escapeHtml(m.specsSummary)}</div>
              <div class="catalog-actions">${buildActions(m)}</div>
            </div>
          </article>`).join("");

  const directoryHtml = directoryItems.map((m) => `
          <article class="machine-dir-row">
            <div class="machine-dir-photo">
              <img src="${m.image}" alt="${escapeHtml(m.name)}" loading="lazy" />
            </div>
            <div>
              <span class="machine-tag">${escapeHtml(m.tag)}</span>
              <h3>${escapeHtml(m.name)}</h3>
              <p><span class="machine-range">${escapeHtml(m.range)}</span> ${escapeHtml(m.desc)}</p>
            </div>
            <div class="machine-specs-line">${escapeHtml(m.specsSummary)}</div>
            <div class="catalog-actions">${buildActions(m)}</div>
          </article>`).join("");

  const plantHtml = DATA.plantPhotos.map((p) => `
          <figure class="photo-card">
            <img src="${p.src}" alt="${escapeHtml(p.caption)}" loading="lazy" />
            <figcaption>${escapeHtml(p.caption)}</figcaption>
          </figure>`).join("");

  html = replaceTagInnerBalanced(html, "catalog-featured", `${featuredHtml}\n        `);
  html = replaceTagInnerBalanced(html, "catalog-directory", `${directoryHtml}\n        `);
  html = replaceTagInnerBalanced(html, "plant-photo-grid", `${plantHtml}\n        `);

  html = replaceJsonLd(html, {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${BASE_URL}/machine-range.html#webpage`,
        "url": `${BASE_URL}/machine-range.html`,
        "name": "11-Line Power Press Range & Ludhiana Plant | Royal Engg. Works",
        "description": "Complete 11-line power press, press brake, and shearing machine portfolio from Royal Engg. Works (Regd.), Ludhiana alongside plant facilities and ISO 9001:2015 quality policy.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "breadcrumb": { "@id": `${BASE_URL}/machine-range.html#breadcrumb` },
        "mainEntity": { "@id": `${BASE_URL}/machine-range.html#catalog` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BASE_URL}/machine-range.html#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Machine Range", "item": `${BASE_URL}/machine-range.html` }
        ]
      },
      {
        "@type": "OfferCatalog",
        "@id": `${BASE_URL}/machine-range.html#catalog`,
        "name": "Royal Engg. Works (Regd.) Machine Portfolio",
        "numberOfItems": DATA.machineCatalog.length,
        "itemListElement": DATA.machineCatalog.map((m, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "item": {
            "@type": "Thing",
            "name": `${m.name} (${m.range})`,
            "description": `${m.desc} ${m.specsSummary}`,
            "image": absUrl(m.image),
            "url": m.seriesId
              ? `${BASE_URL}/specifications.html?series=${encodeURIComponent(m.seriesId)}`
              : `${BASE_URL}/machine-range.html#machines-section`
          }
        }))
      }
    ]
  });

  fs.writeFileSync(filePath, html, "utf8");
  console.log("Pre-rendered machine-range.html (11 machine lines + 8 plant photos)");
}

// 2. Pre-render specifications.html (initial H-Frame 100T view + full noscript tables for all 8 series)
{
  const filePath = path.join(rootDir, "specifications.html");
  let html = fs.readFileSync(filePath, "utf8");

  const s = DATA.series[0];
  const activeColIdx = Math.min(3, s.columns.length - 1);

  const kpiHtml = s.highlightKeys.map((hk) => {
    const row = s.rows.find((r) => r.param === hk.row);
    const val = row ? row.values[activeColIdx] : "N/A";
    return `
            <div class="kpi-card">
              <span class="kpi-label">${escapeHtml(hk.label)}</span>
              <span class="kpi-value">${escapeHtml(val)}</span>${hk.unit ? `<span class="kpi-unit">${escapeHtml(hk.unit)}</span>` : ""}
            </div>`;
  }).join("");

  function renderTableHtml(series, selectedColIdx = -1) {
    const head = `<thead><tr><th>Specification Parameter</th>${
      series.columns.map((c, idx) => `<th${idx === selectedColIdx ? ' class="is-selected-col"' : ""}>${escapeHtml(c)}</th>`).join("")
    }</tr></thead>`;
    const body = `<tbody>${
      series.rows.map((r) => `<tr><td>${escapeHtml(r.param)}</td>${
        r.values.map((v, idx) => `<td${idx === selectedColIdx ? ' class="is-selected-col"' : ""}>${escapeHtml(v)}</td>`).join("")
      }</tr>`).join("")
    }</tbody>`;
    return head + body;
  }

  html = replaceTagInnerBalanced(html, "spec-series-badge", escapeHtml(s.badge));
  html = replaceTagInnerBalanced(html, "spec-series-name", escapeHtml(s.name));
  html = replaceTagInnerBalanced(html, "spec-series-sub", escapeHtml(s.subtitle));
  html = replaceTagInnerBalanced(html, "kpi-grid", `${kpiHtml}\n          `);
  html = replaceTagInnerBalanced(html, "spec-table", renderTableHtml(s, activeColIdx));

  const allSeriesPanels = DATA.series.map((series) => `
          <article class="specs-panel spec-ref-panel" id="series-${escapeHtml(series.id)}">
            <div class="spec-ref-head">
              <div>
                <span class="anatomy-badge">${escapeHtml(series.badge)}</span>
                <h3>${escapeHtml(series.name)}</h3>
                <p>${escapeHtml(series.subtitle)}</p>
              </div>
              <div class="catalog-actions">
                <a href="./specifications.html?series=${encodeURIComponent(series.id)}#specs-section" class="machine-card-action">Inspect in Explorer</a>
                <a href="./contact.html?series=${encodeURIComponent(series.id)}" class="machine-card-action">Request Quote</a>
              </div>
            </div>
            <div class="table-wrap">
              <table class="spec-table">${renderTableHtml(series)}</table>
            </div>
          </article>`).join("\n");

  html = removeNoscriptBlock(html, "all-series");
  html = replaceTagInnerBalanced(html, "all-series-panels", `${allSeriesPanels}\n        `);

  html = replaceJsonLd(html, {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/specifications.html#webpage`,
        "url": `${BASE_URL}/specifications.html`,
        "name": "Power Press Technical Specifications (10T-300T) | Royal Engg. Works",
        "description": "Published technical specification tables across 8 Royal machinery series from 10T to 300T plus custom-rated hydraulic and single-crank lines.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "breadcrumb": { "@id": `${BASE_URL}/specifications.html#breadcrumb` },
        "mainEntity": { "@id": `${BASE_URL}/specifications.html#series-list` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BASE_URL}/specifications.html#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Specifications", "item": `${BASE_URL}/specifications.html` }
        ]
      },
      {
        "@type": "ItemList",
        "@id": `${BASE_URL}/specifications.html#series-list`,
        "name": "Published Power Press, Shearing & Press Brake Specification Series",
        "numberOfItems": DATA.series.length,
        "itemListElement": DATA.series.map((series, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "item": {
            "@type": "Thing",
            "name": `${series.name} (${series.badge})`,
            "description": `${series.subtitle} Models: ${series.columns.join(", ")}.`,
            "image": absUrl(series.image),
            "url": `${BASE_URL}/specifications.html?series=${encodeURIComponent(series.id)}`
          }
        }))
      }
    ]
  });

  fs.writeFileSync(filePath, html, "utf8");
  console.log("Pre-rendered specifications.html (initial H-Frame 100T view + 8 visible series reference tables)");
}

// 3. Pre-render drive-system.html (initial Motor view + all 6 visible assemblies grid)
{
  const filePath = path.join(rootDir, "drive-system.html");
  let html = fs.readFileSync(filePath, "utf8");

  const first = DATA.hotspots[0];
  const bulletsHtml = first.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");

  html = replaceTagInnerBalanced(html, "anatomy-badge", escapeHtml(first.badge));
  html = replaceTagInnerBalanced(html, "anatomy-title", escapeHtml(first.title));
  html = replaceTagInnerBalanced(html, "anatomy-summary", escapeHtml(first.summary));
  html = replaceTagInnerBalanced(html, "anatomy-bullets", bulletsHtml);
  html = replaceTagInnerBalanced(html, "anatomy-metric", escapeHtml(first.metric));

  const assembliesGridHtml = DATA.hotspots.map((h, i) => `
          <article class="info-panel" id="assembly-${escapeHtml(h.id)}">
            <span class="anatomy-badge">${escapeHtml(h.badge)}</span>
            <h3>${i + 1}. ${escapeHtml(h.title)}</h3>
            <p>${escapeHtml(h.summary)}</p>
            <ul class="clean-list">
              ${h.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n              ")}
            </ul>
          </article>`).join("\n");

  html = removeNoscriptBlock(html, "all-assemblies");
  html = replaceTagInnerBalanced(html, "all-assemblies-grid", `${assembliesGridHtml}\n        `);

  html = replaceJsonLd(html, {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/drive-system.html#webpage`,
        "url": `${BASE_URL}/drive-system.html`,
        "name": "Power Press Drive System & Safety Controls | Royal Engg. Works",
        "description": "Power press construction, drive assemblies, pneumatic and mechanical clutches, and operator safety controls from Royal Engg. Works (Regd.), Ludhiana.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "breadcrumb": { "@id": `${BASE_URL}/drive-system.html#breadcrumb` },
        "mainEntity": { "@id": `${BASE_URL}/drive-system.html#assemblies` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BASE_URL}/drive-system.html#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Drive System", "item": `${BASE_URL}/drive-system.html` }
        ]
      },
      {
        "@type": "ItemList",
        "@id": `${BASE_URL}/drive-system.html#assemblies`,
        "name": "H-Frame Power Press Mechanical & Safety Assemblies",
        "numberOfItems": DATA.hotspots.length,
        "itemListElement": DATA.hotspots.map((h, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "item": {
            "@type": "Thing",
            "name": `${h.title} (${h.badge})`,
            "description": `${h.summary} ${h.bullets.join(" ")}`,
            "url": `${BASE_URL}/drive-system.html#drive-section`
          }
        }))
      }
    ]
  });

  fs.writeFileSync(filePath, html, "utf8");
  console.log("Pre-rendered drive-system.html (initial motor assembly + all 6 visible assemblies)");
}
