// Builds the downloads and word list from words.txt (one word per line):
//   public/DuckMyPhone.plist  text replacements for macOS/iOS
//   public/DuckMyPhone.vcf    the contact card (name line replaced, photo kept)
//   public/DuckMyPhone-Gboard.zip  Gboard personal dictionary (Android)
//   wordlist.md               the word list for GitHub
//   public/words.json         the word list for the website
import { readFileSync, writeFileSync } from "node:fs";
import { zip } from "./zip.mjs";

const words = [...new Set(
  readFileSync("words.txt", "utf8").split("\n").map((w) => w.trim()).filter(Boolean),
)].sort((a, b) => a.localeCompare(b));

const xml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const entries = words.map((w) =>
  `\t<dict>\n\t\t<key>phrase</key>\n\t\t<string>${xml(w)}</string>\n\t\t<key>shortcut</key>\n\t\t<string>${xml(w)}</string>\n\t</dict>`,
).join("\n");
writeFileSync("public/DuckMyPhone.plist", `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<array>
${entries}
</array>
</plist>
`);

const vcf = readFileSync("public/DuckMyPhone.vcf", "utf8");
writeFileSync("public/DuckMyPhone.vcf", vcf.replace(/^N:.*$/m, `N:${words.join(" ")};Duck My Phone;;;`));

const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
if (process.argv.includes("--wordlist")) writeFileSync("wordlist.md", `## Duck My Phone\n\n### Word List\nUpdated: ${today}\n\n${words.map((w) => `* ${w}`).join("\n")}\n`);
// Gboard personal dictionary: dictionary.txt in a zip. Columns are shortcut,
// word, language tag and part of speech. An empty shortcut means "just know
// this word"; an empty language tag means all languages.
const gboard = [
  "# Gboard Dictionary version:2",
  "# Gboard Dictionary format:shortcut\tword\tlanguage_tag\tpos_tag",
  ...words.map((w) => `\t${w}\t\t`),
].join("\n") + "\n";
writeFileSync("public/DuckMyPhone-Gboard.zip", zip({ "dictionary.txt": gboard }));

writeFileSync("public/words.json", JSON.stringify(words));

console.log(`${words.length} words`);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const page = readFileSync("scripts/index.template.html", "utf8")
  .replaceAll("{{count}}", String(words.length))
  .replace("{{words}}", words.map((w) => `      <li>${esc(w)}</li>`).join("\n"));
writeFileSync("public/index.html", page);
