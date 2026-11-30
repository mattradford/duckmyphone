# Contributing 🦆

## What's wanted
- Swear words, insults and rude slang people actually type, which autocorrect "fixes".
- Regional words, with their region.
- Specials: a shortcut that expands into a phrase (e.g. Australian `hts` → "How's the serenity?").

## What isn't
- **Slurs** about race, sexuality, gender, disability or religion. These are refused, however common they are.
- Real people's names.
- Phrases, except as specials: autocorrect works on single words.

## Adding a word
1. Add it to the right file in `words/` (`core.txt`, `uk.txt`, `us.txt`, `au.txt`, `scot.txt`), one per line, lower case. Plurals and other forms go on their own lines (`bellend`, `bellends`).
2. Run `npm run words` and commit the regenerated files.
3. Open a pull request using the template.

**Core or regional?** Core if people everywhere would use it. Otherwise the region where it's most used.

## Adding a special
A line in `words/<set>.specials.tsv`: `shortcut<TAB>phrase`. The shortcut must not be a real word, so it never fires by accident.

## Adding a region or country
Add `words/<key>.txt` and an entry in `lib/sets.js` (label, flag and four example words), then open a pull request.

## Not comfortable with git?
Edit the word file in GitHub's web editor (it opens a pull request for you), or open an issue with the word.
