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
const data = sandbox.window.ROYAL_DATA;

if (!data) {
  throw new Error("Failed to load window.ROYAL_DATA from js/specs-data.js");
}

function renderMarkdownTable(series) {
  const headers = ["Specification Parameter", ...series.columns];
  const separator = headers.map(() => "---");
  const lines = [
    `| ${headers.join(" | ")} |`,
    `| ${separator.join(" | ")} |`
  ];
  for (const row of series.rows) {
    lines.push(`| ${row.param} | ${row.values.join(" | ")} |`);
  }
  return lines.join("\n");
}

const sections = [
  `# ${data.company.name} | Full Site Reference`,
  "",
  `> Official technical and company documentation for ${data.company.name} (${data.company.brand}), Ludhiana, Punjab, India. Canonical website: https://royalpresses.in/`,
  "",
  "## Company Profile & Heritage",
  "",
  `- **Legal / Trade Name:** ${data.company.name}`,
  `- **Brand:** ${data.company.brand}`,
  `- **Established:** ${data.company.founded}`,
  `- **Quality Management Standard:** ${data.company.certification}`,
  `- **Precision Standard (Double Crank Series):** ${data.company.accuracyStandard}`,
  `- **Manufacturing Plant Address:** ${data.company.address}`,
  `- **GPS Coordinates:** ${data.company.coordinates} (${data.company.mapUrl})`,
  `- **Leadership & Contacts:** ${data.company.contacts.map((c) => `${c.name} (${c.role}): ${c.phone}`).join(" | ")}`,
  `- **Official Emails:** ${data.company.emails.join(", ")}`,
  "- **Sister Concerns:**",
  ...data.company.sisterConcerns.map((s) => `  - ${s.name} (Established ${s.founded}): ${s.focus}`),
  "- **Guidance:** Established in Ludhiana under the guidance of Sh. Sham Lal Shori and his sons Late Sh. Bajinder Shori and Sh. Rajinder Shori.",
  "",
  "### Mission, Quality Policy & Capabilities",
  "",
  "- **Mission:** Manufacture innovative power presses and milling machines with efficient performance, accuracy, and 100 percent customer satisfaction.",
  "- **In-House Manufacturing:** Turning, boring, drilling, tapping, milling, welding, and full-load press run checks before dispatch.",
  "- **Quality Controls:** Verified graded castings, rolled steel plates, alloy steel shafts, in-process dimensional inspection, and final load testing.",
  "- **Customization:** Shut height, stroke length, bolster bed size, and pneumatic die cushions built to buyer specification.",
  "- **After-Sales Support:** Installation assistance, operator guidance, genuine stocked spare parts (gears, pneumatic clutches, gunmetal bushes, shafts), field maintenance, and Annual Maintenance Contracts (AMCs).",
  "- **Industrial Operations Supported:** Blanking, forming, cutting, piercing, bending, punching, trimming, curling, deep drawing, straightening, and coining.",
  "- **Sectors Served:** Automobile components, electrical switchboards, hardware, stainless utensils, and sheet-metal fabrication.",
  "",
  "## Public Website Routes",
  "",
  "- [Home](https://royalpresses.in/): Overview, H-Frame press animation, mission, and manufacturing commitments.",
  "- [Drive System & Safety Controls](https://royalpresses.in/drive-system.html): H-Frame construction, 6 mechanical assemblies, clutch systems, and operator safeguards.",
  "- [Technical Specifications](https://royalpresses.in/specifications.html): Interactive specifications across 8 published series (10T to 300T) and custom-rated lines.",
  "- [Machine Range & Plant Heritage](https://royalpresses.in/machine-range.html): 11 core machine lines, specialty forging presses, ISO 9001:2015 quality workflow, and Ludhiana plant gallery.",
  "- [Contact & Request Quote](https://royalpresses.in/contact.html): Factory address, direct phone/email contacts, service/AMC overview, and RFQ form.",
  "",
  "## Drive System & Mechanical Subsystems (H-Frame Anatomy)",
  ""
];

for (const h of data.hotspots) {
  sections.push(`### ${h.title} (${h.badge})`);
  sections.push("");
  sections.push(h.summary);
  sections.push("");
  for (const b of h.bullets) {
    sections.push(`- ${b}`);
  }
  sections.push("");
}

sections.push("### Frame Construction & Operator Safety Controls");
sections.push("");
sections.push("- Solid steel frames with internal cross ribbing maintain parallel table-to-ram alignment throughout sheet-metal forming operations.");
sections.push("- Special alloy steel crankshafts supported in precision-bored gunmetal bushes.");
sections.push("- Available with mechanical clutches for continuous blanking or 5.5 kg/cm2 pneumatic friction clutch and brake systems.");
sections.push("- Integrated knock-out bar ejects stamped components cleanly after each working stroke.");
sections.push("- Sheet-steel flywheel and belt guards enclose rotating drive mass away from operator reach.");
sections.push("- Two-hand safety controls and shrouded foot switches help prevent accidental actuation; safeguards must remain fitted during production with regular clutch, brake, lubrication, and die clearance inspections.");
sections.push("");
sections.push("## Complete Machine Range (11 Core Lines + Specialty Builds)");
sections.push("");

for (const m of data.machineCatalog) {
  sections.push(`### ${m.name} (${m.range})`);
  sections.push("");
  sections.push(`- **Category:** ${m.categoryLabel} (${m.tag})`);
  sections.push(`- **Key Specs:** ${m.specsSummary}`);
  sections.push(`- **Description:** ${m.desc}`);
  sections.push("");
}

sections.push("### Specialty & Forging Lines");
sections.push("");
sections.push("- **Friction Screw Presses**, **Cold Forging Knuckle Joint Presses**, **Hot Forging Presses**, and custom-tonnage builds built to application requirements.");
sections.push("- **Custom-Rated Lines (Straight Side Single Crank Power Press, Hydraulic Power Press, Hydraulic Shearing Machine):** Technical specifications are prepared per buyer requirement via +91 8146100090, +91 9888302623, or royalenggworks85@yahoo.com.");
sections.push("");
sections.push("## Published Technical Specification Tables (8 Series)");
sections.push("");

for (const s of data.series) {
  sections.push(`### ${s.name} (${s.badge})`);
  sections.push("");
  sections.push(s.subtitle);
  sections.push("");
  sections.push(renderMarkdownTable(s));
  sections.push("");
}

const output = sections.join("\n").replace(/\u2014/g, "-");
fs.writeFileSync(path.join(rootDir, "llms-full.txt"), output, "utf8");
console.log(`Generated llms-full.txt (${Buffer.byteLength(output, "utf8")} bytes).`);
