// File generators shared by the build (default files) and the Pages Function
// (any mix of sets, via ?r=core,uk,au).
import { zip } from "./zip.js";
import { SETS, DEFAULT } from "./sets.js";

// "core,uk" -> ["core","uk"], keeping only known sets in display order.
export function parseSets(r) {
  if (r == null) return DEFAULT;
  const asked = new Set(String(r).toLowerCase().split(/[\s,+]+/));
  return SETS.map((s) => s.key).filter((k) => asked.has(k));
}

// data = { words: {key: [...]}, specials: {key: [[shortcut, phrase]]} }
export function mix(data, keys) {
  const words = [...new Set(keys.flatMap((k) => data.words[k] || []))].sort((a, b) => a.localeCompare(b));
  const specials = keys.flatMap((k) => data.specials[k] || []);
  return { words, specials };
}

export function contactName(keys) {
  if (keys.join() === DEFAULT.join()) return "Duck My Phone";
  const parts = SETS.filter((s) => keys.includes(s.key) && s.key !== "core").map((s) => s.short);
  if (!keys.includes("core")) parts.push("no core");
  return `Duck My Phone (${parts.join(" + ") || "Core"})`;
}

const xml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function plist(words, specials = []) {
  const rows = [...words.map((w) => [w, w]), ...specials];
  const entries = rows.map(([shortcut, phrase]) =>
    `\t<dict>\n\t\t<key>phrase</key>\n\t\t<string>${xml(phrase)}</string>\n\t\t<key>shortcut</key>\n\t\t<string>${xml(shortcut)}</string>\n\t</dict>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<array>
${entries}
</array>
</plist>
`;
}

// card = scripts/card.vcf with {{words}} and {{name}} placeholders.
export function vcf(card, words, name) {
  return card.replace("{{words}}", words.join(" ")).replaceAll("{{name}}", name);
}

// Gboard personal dictionary: dictionary.txt in a zip. Columns are shortcut,
// word, language tag and part of speech. An empty shortcut means "just know
// this word"; an empty language tag means all languages.
export function gboard(words, specials = []) {
  const txt = [
    "# Gboard Dictionary version:2",
    "# Gboard Dictionary format:shortcut\tword\tlanguage_tag\tpos_tag",
    ...words.map((w) => `\t${w}\t\t`),
    ...specials.map(([s, p]) => `${s}\t${p}\t\t`),
  ].join("\n") + "\n";
  return zip({ "dictionary.txt": txt });
}
