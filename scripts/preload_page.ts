/** For hosts that only serve files: write the preloads our own server adds into the built page. */
import { bootChunks, preloadTags } from "../src/server/preload";

const PAGE = "public/index.html";
const MARK = '<meta charset="utf-8" />\n';
const html = await Bun.file(PAGE).text();
if (!html.includes(MARK)) throw new Error(`${PAGE} has moved its charset`);
const chunks = bootChunks(await Bun.file("public/dist/main.js").text());
if (chunks.length === 0) throw new Error("no chunks: is public/dist built?");
await Bun.write(PAGE, html.replace(MARK, MARK + preloadTags(chunks)));
console.log(`${chunks.length} preloads`);
