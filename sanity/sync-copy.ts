/**
 * Push the copy in /content into the Studio, so a rewrite made in code shows
 * on the site (which reads Sanity first and /content only as a fallback).
 *
 *   npx sanity exec sanity/sync-copy.ts                              # dry run
 *   npx sanity exec sanity/sync-copy.ts --with-user-token -- --write
 *
 * A dry run only reads, and lists every field that would change. With
 * --write the text of each page REPLACES what the Studio holds, including
 * any wording edited there since. Kept as they are: uploaded images, and any
 * field whose default in /content is blank (the film, image descriptions,
 * the articles chosen for the home page, LinkedIn links). Drafts of the same
 * pages are updated too, so publishing one later does not bring old copy back.
 *
 * Articles are left alone apart from the card titles listed in RETITLED.
 */
import { getCliClient } from "sanity/cli";
import { serviceDefaults } from "../content/services";
import { apiVersion } from "./env";
import { singletons } from "./schemaTypes";

const WRITE = process.argv.includes("--write");

/** Article id → [title it has now, title it should have]. */
const RETITLED: Record<string, [string, string]> = {
  "article-wp-1583": [
    "Unlearning Racism: Racial Trauma",
    "Understanding Race-Related Stress and Trauma",
  ],
  "article-wp-1571": [
    "Alcohol and drug misuse during pandemic",
    "Alcohol and Drug Use After Collective Stress",
  ],
  "article-wp-1517": [
    "Collective trauma and the black community",
    "Collective Trauma and the Black Community",
  ],
};

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** The default laid over what the Studio holds; see the rules above. */
function merge(def: unknown, cur: unknown): unknown {
  if (def === null) return cur ?? undefined;
  if (Array.isArray(def)) {
    const list = Array.isArray(cur) ? cur : [];
    if (def.length === 0) return Array.isArray(cur) ? cur : undefined;
    return def.map((item, i) => {
      const merged = merge(item, list[i]);
      if (!isObj(merged)) return merged;
      const key = isObj(list[i]) ? list[i]._key : undefined;
      return { _key: key ?? `item${i}`, ...merged };
    });
  }
  if (isObj(def)) {
    const source = isObj(cur) ? cur : {};
    const out: Obj = {};
    for (const [key, value] of Object.entries(def)) {
      const merged = merge(value, source[key]);
      if (merged !== undefined) out[key] = merged;
    }
    return out;
  }
  if (def === "") return typeof cur === "string" ? cur : "";
  return def;
}

/** Paths of the values that differ, for the report. */
function changes(next: unknown, cur: unknown, path: string, out: string[]) {
  if (JSON.stringify(next) === JSON.stringify(cur)) return;
  if (isObj(next) && isObj(cur)) {
    for (const key of Object.keys(next)) {
      changes(next[key], cur[key], `${path}.${key}`, out);
    }
  } else if (
    Array.isArray(next) &&
    Array.isArray(cur) &&
    next.length === cur.length
  ) {
    next.forEach((item, i) => changes(item, cur[i], `${path}[${i}]`, out));
  } else {
    out.push(path);
  }
}

const pages: [string, Obj][] = [
  ...singletons.map((s) => [s.name, s.defaults as Obj] as [string, Obj]),
  ...serviceDefaults.map(
    (s) => [`servicePage-${s.slug}`, s as unknown as Obj] as [string, Obj],
  ),
];

async function main() {
  const client = getCliClient({ apiVersion }).withConfig({ useCdn: false });
  const ids = [...pages.map(([id]) => id), ...Object.keys(RETITLED)];
  const docs = await client.fetch<Obj[]>(`*[_id in $ids]`, {
    ids: ids.flatMap((id) => [id, `drafts.${id}`]),
  });
  const tx = client.transaction();
  let total = 0;

  for (const doc of docs) {
    const id = String(doc._id);
    const base = id.replace(/^drafts\./, "");
    const set: Obj = {};
    const changed: string[] = [];

    const retitle = RETITLED[base];
    const defaults = pages.find(([page]) => page === base)?.[1];
    if (retitle) {
      if (doc.title === retitle[0]) {
        set.title = retitle[1];
        changed.push("title");
      }
    } else if (defaults) {
      for (const [key, value] of Object.entries(merge(defaults, doc) as Obj)) {
        const before = changed.length;
        changes(value, doc[key], key, changed);
        if (changed.length > before) set[key] = value;
      }
    }
    if (changed.length === 0) continue;
    total += changed.length;
    console.log(`\n${id}: ${changed.length} fields`);
    for (const path of changed) console.log(`  ${path}`);
    tx.patch(id, (patch) => patch.set(set));
  }

  if (total === 0) return console.log("The Studio already matches /content.");
  if (!WRITE) {
    return console.log(
      `\nDry run: ${total} fields would change. Add --write to apply.`,
    );
  }
  await tx.commit();
  console.log(`\nWrote ${total} fields to ${client.config().dataset}.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
