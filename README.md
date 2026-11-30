# Duck My Phone 🦆
**[duckmyphone.mattrad.uk](https://duckmyphone.mattrad.uk)**

Files for adding obscenities to iPhone® and Android phones to stop autocorrect. Because you did not mean *duck*.

Pick your swearing on the website: **Core** plus 🇬🇧 British, 🇺🇸 American,
🇦🇺 Australian and 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scottish sets. The files in `public/` are the default
mix (Core + British). Any other mix is a link, e.g.
`https://duckmyphone.mattrad.uk/DuckMyPhone.vcf?r=core,au` (sets: `core`, `uk`,
`us`, `au`, `scot`). Australian includes a special: type `hts` for "How's the
serenity?" (dictionary only).

Phones learn your swearing eventually. This gets it right from day one, and
makes swipe typing work.

## Word List
[See the word list](wordlist.md)

## iPhone

### Easy Mode
Easy mode adds a contact to your device contacts with all the words in the name.
This will stop your phone from autocorrecting *fuck* to *duck*. It will
not make your phone suggest the words and will not let you autospell them with
swipe typing. For those you need to use Advanced Mode.

1. Download the [contact card](public/DuckMyPhone.vcf) and save to phone's contact app or save to another contact account that syncs with your phone.

### Advanced Mode
Advanced mode adds to your phone's dictionary. This will make your phone suggest the words if you misspell them and allow you to use the words when swipe typing. This requires a Mac® signed in to the same Apple Account as your phone, and it will also add the words to your computer's dictionary.

### Requirements

  1. Sign in to your iPhone and Mac with the same Apple Account
  1. Turn on iCloud syncing on both

Text replacements sync between devices through your Apple Account (iCloud), not
through a file, so it has to be iCloud. The iPhone can't import the file itself.

If you do not have a Mac, or cannot use iCloud, you will need to use **Easy Mode** which has limited functionality.

### Download the dictionary

  * Get the [Duck My Phone Dictionary](public/DuckMyPhone.plist) onto your Mac: download it there, or use AirDrop, Dropbox or anything else

### Import text replacements

  1. On the Mac, open **System Settings → Keyboard → Text Replacements…**
  1. Drag *DuckMyPhone.plist* from where you downloaded it into the list
  1. The dictionary will sync with your phone

You can add your own words in the same list. To share your dictionary with others or for more details on importing and sharing text replacements, see the <a href="https://support.apple.com/en-gb/guide/mac-help/mchl2a7bd795/mac" target="_blank">official help article</a>.

Note: this will also add these words to your computer's dictionary. If you change or remove the words on the computer it will also do the same on your phone.

## Android

### Gboard (most Android phones)
1. Gboard settings → **Text correction** → turn off **Block offensive words**.
2. Download the [Gboard dictionary](public/DuckMyPhone-Gboard.zip) on your phone.
3. Gboard settings → **Dictionary → Personal dictionary** → your language (or
   All languages) → **⋮ → Import**, and choose *DuckMyPhone-Gboard.zip*.

Import it once only: importing the same dictionary twice can upset Gboard until
you restart the phone.

### Samsung Keyboard, SwiftKey and others
They can't import a word list. They learn from what you type, so type the words
a few times. Or install Gboard and use the steps above.

## Adding words
The lists are in `words/`, one word per line: `core.txt`, `uk.txt`, `us.txt`,
`au.txt`, `scot.txt`. Specials are `words/<set>.specials.tsv`
(`shortcut<TAB>phrase`). Then run:

    npm run words

That rebuilds the default files and `wordlist.md`. See
[CONTRIBUTING.md](CONTRIBUTING.md).

## Hosting
Cloudflare Pages, project `duckmyphone`: build command `npm run build`, output
directory `public`. A Pages Function (`functions/_middleware.js`) builds the
files for any `?r=` mix, using the same code as the build (`lib/generate.js`).
Local preview: `npm install && npm run dev`.

#### Disclaimer

This project is not authorized, sponsored, or otherwise approved by Apple Inc. or Google LLC.
Apple logo®, iPhone®, Mac® and iCloud® are registered trademarks of Apple Inc.
Android and Gboard are trademarks of Google LLC.

---

Thanks for checking out my project! _Get your ducks in a row_. :duck:
