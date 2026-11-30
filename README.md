# Duck My iPhone 🦆
**[duckmyiphone.mattrad.uk](https://duckmyiphone.mattrad.uk)**

Files for adding obscenities to iPhone® to stop autocorrect. Because you did not mean *duck*.

The words are mostly **British English** (*arse*, *bellend*, *pillock*…), with some American ones too.

Since iOS 17, your iPhone learns your swearing eventually. This gets it right
from day one, and makes swipe typing work.

## Word List
[See the word list](wordlist.md)

## Easy Mode
Easy mode adds a contact to your device contacts with all the words in the name.
This will stop your phone from autocorrecting *fuck* to *duck*. It will
not make your phone suggest the words and will not let you autospell them with
swipe typing. For those you need to use Advanced Mode.

1. Download the [contact card](public/DuckMyiPhone.vcf) and save to phone's contact app or save to another contact account that syncs with your phone.

## Advanced Mode
Advanced mode adds to your phone's dictionary. This will make your phone suggest the words if you misspell them and allow you to use the words when swipe typing. This requires a Mac® signed in to the same Apple Account as your phone, and it will also add the words to your computer's dictionary.

### Requirements

  1. Sign in to your iPhone and Mac with the same Apple Account
  1. Turn on iCloud syncing on both

Text replacements sync between devices through your Apple Account (iCloud), not
through a file, so it has to be iCloud. The iPhone can't import the file itself.

If you do not have a Mac, or cannot use iCloud, you will need to use **Easy Mode** which has limited functionality.

### Download the dictionary

  * Get the [Duck My iPhone Dictionary](public/DuckMyiPhone.plist) onto your Mac: download it there, or use AirDrop, Dropbox or anything else

### Import text replacements

  1. On the Mac, open **System Settings → Keyboard → Text Replacements…**
  1. Drag *DuckMyiPhone.plist* from where you downloaded it into the list
  1. The dictionary will sync with your phone

You can add your own words in the same list. To share your dictionary with others or for more details on importing and sharing text replacements, see the <a href="https://support.apple.com/en-gb/guide/mac-help/mchl2a7bd795/mac" target="_blank">official help article</a>.

Note: this will also add these words to your computer's dictionary. If you change or remove the words on the computer it will also do the same on your phone.

## Adding words
`words.txt` is the only list to edit (one word per line). Then run:

    npm run words

That rebuilds the contact card, the dictionary and `wordlist.md`. The website is
built from the same list by `npm run build` (Cloudflare Pages runs this).

## Hosting
Cloudflare Pages, project `duckmyiphone`: build command `npm run build`, output
directory `public`. Local preview: `npm install && npm run dev`.

#### Disclaimer

This project is not authorized, sponsored, or otherwise approved by Apple Inc.
Apple logo®, iPhone®, Mac® and iCloud® are registered trademarks of Apple Inc.

---

Thanks for checking out my project! _Get your ducks in a row_. :duck:
