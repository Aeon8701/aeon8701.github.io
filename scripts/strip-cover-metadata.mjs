// Remove nonvisual PNG metadata from the published book covers without re-encoding pixels.
import { readFile, writeFile } from "node:fs/promises";
import { books } from "../src/data/site.mjs";
const removable = new Set(["eXIf", "tEXt", "zTXt", "iTXt"]);
const signature = Buffer.from([137,80,78,71,13,10,26,10]);
for (const book of books) {
  if (!book.cover || !book.cover.endsWith(".png")) continue;
  const file = new URL("../dist" + book.cover, import.meta.url);
  const png = await readFile(file);
  if (!png.subarray(0,8).equals(signature)) throw new Error("Invalid cover PNG: " + book.cover);
  const chunks = [png.subarray(0,8)];
  let pos = 8;
  let ended = false;
  while (pos + 12 <= png.length) {
    const length = png.readUInt32BE(pos);
    const type = png.toString("ascii", pos + 4, pos + 8);
    const end = pos + length + 12;
    if (end > png.length) throw new Error("Truncated cover PNG: " + book.cover);
    if (!removable.has(type)) chunks.push(png.subarray(pos, end));
    pos = end;
    if (type === "IEND") { ended = true; break; }
  }
  if (!ended || pos !== png.length) throw new Error("Invalid PNG termination: " + book.cover);
  const clean = Buffer.concat(chunks);
  if (clean.length !== png.length) await writeFile(file, clean);
  console.log("Cover checked: " + book.cover);
}
