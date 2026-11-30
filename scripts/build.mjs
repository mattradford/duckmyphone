// Builds the downloads and word list from words.txt (one word per line):
//   public/DuckMyiPhone.plist  text replacements for macOS/iOS
//   public/DuckMyiPhone.vcf    the contact card (name line replaced, photo kept)
//   wordlist.md               the word list for GitHub
//   public/words.json         the word list for the website
import { readFileSync, writeFileSync } from "node:fs";

const words = [...new Set(
  readFileSync("words.txt", "utf8").split("\n").map((w) => w.trim()).filter(Boolean),
)].sort((a, b) => a.localeCompare(b));

const xml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const entries = words.map((w) =>
  `\t<dict>\n\t\t<key>phrase</key>\n\t\t<string>${xml(w)}</string>\n\t\t<key>shortcut</key>\n\t\t<string>${xml(w)}</string>\n\t</dict>`,
).join("\n");
writeFileSync("public/DuckMyiPhone.plist", `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<array>
${entries}
</array>
</plist>
`);

const vcf = readFileSync("public/DuckMyiPhone.vcf", "utf8");
writeFileSync("public/DuckMyiPhone.vcf", vcf.replace(/^N:.*$/m, `N:${words.join(" ")};Duck My iPhone;;;`));

const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
if (process.argv.includes("--wordlist")) writeFileSync("wordlist.md", `## Duck My iPhone\n\n### Word List\nUpdated: ${today}\n\n${words.map((w) => `* ${w}`).join("\n")}\n`);
writeFileSync("public/words.json", JSON.stringify(words));

console.log(`${words.length} words`);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const page = readFileSync("scripts/index.template.html", "utf8")
  .replaceAll("{{count}}", String(words.length))
  .replace("{{words}}", words.map((w) => `      <li>${esc(w)}</li>`).join("\n"));
writeFileSync("public/index.html", page);
