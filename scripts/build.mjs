// Fetch NOAA GML global mean methane and nitrous oxide and write data/*.csv.
// Run: node scripts/build.mjs   (Node 22, no dependencies)
import { writeFileSync, mkdirSync } from "node:fs";

const BASE = "https://gml.noaa.gov/webdata/ccgg/trends";
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const GASES = { methane: "ch4", nitrous_oxide: "n2o" };

async function fetchTable(gas, kind) {
  const url = `${BASE}/${gas}/${gas}_${kind}_gl.csv`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const text = await res.text();
  mkdirSync("archive", { recursive: true });
  writeFileSync(`archive/${gas}_${kind}_gl.csv`, text);
  const rows = text.split("\n").filter((l) => l.trim() && !l.startsWith("#"));
  const header = rows.shift().split(",").map((s) => s.trim());
  return rows.map((l) => Object.fromEntries(l.split(",").map((v, i) => [header[i], v.trim()])));
}

// NOAA marks a not-yet-computed uncertainty as -9.99 (or -9.9).
const unc = (v) => (Number(v) < 0 ? "" : v);
const csv = (header, rows) => [header.join(","), ...rows.map((r) => r.join(","))].join("\n") + "\n";

mkdirSync("data", { recursive: true });
const annual = new Map();
for (const [name, gas] of Object.entries(GASES)) {
  const mm = await fetchTable(gas, "mm");
  const rows = mm.map((r) => [
    `${r.year}-${String(r.month).padStart(2, "0")}-01`,
    r.average,
    unc(r.average_unc),
    r.trend,
  ]);
  if (rows.length < 100) throw new Error(`${gas}: only ${rows.length} monthly rows`);
  writeFileSync(
    `data/${name.replace("_", "-")}-monthly.csv`,
    csv(["date", "concentration_ppb", "uncertainty_ppb", "trend_ppb"], rows),
  );
  for (const r of await fetchTable(gas, "annmean")) {
    const a = annual.get(r.year) ?? {};
    a[`${name}_ppb`] = r.mean;
    annual.set(r.year, a);
  }
  for (const r of await fetchTable(gas, "gr")) {
    const a = annual.get(r.year) ?? {};
    a[`${name}_growth_ppb`] = r["ann inc"];
    a[`${name}_growth_uncertainty_ppb`] = unc(r.unc);
    annual.set(r.year, a);
  }
}

const cols = ["methane_ppb", "methane_growth_ppb", "methane_growth_uncertainty_ppb", "nitrous_oxide_ppb", "nitrous_oxide_growth_ppb", "nitrous_oxide_growth_uncertainty_ppb"];
const years = [...annual.keys()].sort();
writeFileSync(
  "data/annual.csv",
  csv(["year", ...cols], years.map((y) => [y, ...cols.map((c) => annual.get(y)[c] ?? "")])),
);
console.log(`annual: ${years[0]}-${years.at(-1)}`);
