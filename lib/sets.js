// The word sets, in the order they're shown. "core" is everywhere; the rest are
// regions. Words live in words/<key>.txt, specials in words/<key>.specials.tsv.
export const SETS = [
  { key: "core", examples: ["fuck", "shit", "cunt", "bastard"], label: "Core", flag: "🦆", short: "Core" },
  { key: "uk", examples: ["bellend", "pillock", "wazzock", "gobshite"], label: "British", flag: "🇬🇧", short: "UK" },
  { key: "us", examples: ["asshole", "jackass", "dumbass", "dammit"], label: "American", flag: "🇺🇸", short: "US" },
  { key: "au", examples: ["drongo", "dropkick", "deadshit", "root"], label: "Australian", flag: "🇦🇺", short: "Australia" },
  { key: "scot", examples: ["bawbag", "fud", "bampot", "pish"], label: "Scottish", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", short: "Scotland" },
];
export const DEFAULT = ["core", "uk"];
