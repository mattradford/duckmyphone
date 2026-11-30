// Builds the downloads for any mix of sets: /DuckMyPhone.vcf?r=core,uk,scot.
// Without ?r= the request falls through to the pre-built static files.
import { DATA, CARD } from "./_data.js";
import { parseSets, mix, contactName, plist, vcf, gboard } from "../lib/generate.js";

const FILES = {
  "/DuckMyPhone.vcf": (m, keys) => [vcf(CARD, m.words, contactName(keys)), "text/vcard; charset=utf-8", null],
  "/DuckMyPhone.plist": (m) => [plist(m.words, m.specials), "application/x-plist", "DuckMyPhone.plist"],
  "/DuckMyPhone-Gboard.zip": (m) => [gboard(m.words, m.specials), "application/zip", "DuckMyPhone-Gboard.zip"],
};

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const make = FILES[url.pathname];
  if (!make || !url.searchParams.has("r")) return context.next();

  const keys = parseSets(url.searchParams.get("r"));
  if (!keys.length) return new Response("Pick at least one set, e.g. ?r=core,uk\n", { status: 400 });

  const [body, type, filename] = make(mix(DATA, keys), keys);
  const headers = {
    "Content-Type": type,
    "Cache-Control": "public, max-age=86400",
    "X-Content-Type-Options": "nosniff",
  };
  if (filename) headers["Content-Disposition"] = `attachment; filename="${filename}"`;
  return new Response(body, { headers });
}
