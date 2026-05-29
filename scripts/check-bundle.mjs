// Validates the static reader bundle the whole site renders from.
// Run by CI on every push (and `npm run check:bundle` locally) so a
// deleted/corrupt latest.json can never deploy.
import { readFileSync } from "node:fs";

const path = "public/data/latest.json";

let raw;
try {
  raw = readFileSync(path, "utf8");
} catch {
  console.error(`FAIL: ${path} is missing — the reader portal renders from this file.`);
  process.exit(1);
}

let bundle;
try {
  bundle = JSON.parse(raw);
} catch (e) {
  console.error(`FAIL: ${path} is not valid JSON: ${e.message}`);
  process.exit(1);
}

const REQUIRED = [
  "schema_version", "generated_at", "articles", "categories",
  "article_details", "trending", "editions", "edition_details", "roles",
];
const missing = REQUIRED.filter((k) => !(k in bundle));
if (missing.length) {
  console.error(`FAIL: ${path} is missing top-level keys: ${missing.join(", ")}`);
  process.exit(1);
}
if (!Array.isArray(bundle.articles) || bundle.articles.length === 0) {
  console.error(`FAIL: ${path} has no articles.`);
  process.exit(1);
}
if (!Array.isArray(bundle.editions) || bundle.editions.length === 0) {
  console.error(`FAIL: ${path} has no editions.`);
  process.exit(1);
}

console.log(
  `OK: ${path} — ${bundle.articles.length} articles, ` +
  `editions [${bundle.editions.map((e) => e.edition).join(", ")}], ` +
  `generated ${bundle.generated_at}`,
);
