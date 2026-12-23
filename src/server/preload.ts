/** The chunks a built `main.js` cannot start without. They are all named at its very top. */
export function bootChunks(mainJs: string): string[] {
  const found = new Set<string>();
  for (const m of mainJs.slice(0, 16384).matchAll(/(?:from|import)\s*["']\.\/(main-[a-z0-9]+\.js)["']/gi)) found.add(m[1]!);
  return [...found];
}

export function preloadTags(chunks: readonly string[], base = "dist/"): string {
  return chunks.map((c) => `  <link rel="modulepreload" href="${base}${c}" />\n`).join("");
}
