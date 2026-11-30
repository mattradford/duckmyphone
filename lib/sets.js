// The word sets, in the order they're shown. "core" is everywhere; the rest are
// regions. examples is shown as written (starring done by hand). Words live in words/<key>.txt, specials in words/<key>.specials.tsv.
export const SETS = [
  { key: "core", examples: "f**k, s**t, b*****d, cunt", label: "Core", flag: "🦆", short: "Core" },
  { key: "uk", examples: "bas***d, pillock, wazzock, d***khead", label: "British", flag: "🇬🇧", short: "UK" },
  { key: "us", examples: "a**hole, jacka**, dumba**, dammit", label: "American", flag: "🇺🇸", short: "US" },
  { key: "au", examples: "drongo, dropkick, dips**t, root", label: "Australian", flag: "🇦🇺", short: "Australia" },
  { key: "scot", examples: "bawbag, fud, bampot, pish", label: "Scottish", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", short: "Scotland" },
];
export const DEFAULT = ["core", "uk"];
