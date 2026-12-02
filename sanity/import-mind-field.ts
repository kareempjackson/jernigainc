/**
 * Bring the posts from the old WordPress site (the "Mind Field" blog) into
 * Sanity as articles.
 *
 *   npx sanity exec sanity/import-mind-field.ts                      # dry run
 *   npx sanity exec sanity/import-mind-field.ts --with-user-token -- --write
 *
 *   npx sanity exec sanity/import-mind-field.ts --with-user-token -- --write --refresh
 *
 * A dry run only reads the old site and prints what each post would become.
 * With --write, each post is created as a DRAFT article (id `article-wp-<n>`)
 * with its featured image uploaded, so nothing shows on the site until it is
 * published in the Studio. Safe to re-run: drafts and published articles that
 * already exist are left untouched.
 *
 * Adding --refresh also rewrites the text, topic and recording of articles
 * that were imported before, REPLACING any edits made to those fields in the
 * Studio since.
 *
 * Recordings and documents the old site hosted itself (.mp3, .pdf) are copied
 * into Sanity and linked from there, so they outlive the old site.
 */
import { getCliClient } from "sanity/cli";
import { apiVersion } from "./env";

const SOURCE = "https://www.mmjerniganassociates.com";
const WRITE = process.argv.includes("--write");
const REFRESH = process.argv.includes("--refresh");
const AUTHOR = "Dr. Maryam M. Jernigan-Noesi";

/**
 * Old posts that repeat an earlier one (the same video, re-posted in 2022
 * with no text). The earlier post is the one imported.
 */
const DUPLICATES: Record<string, string> = {
  "support-following-racial-trauma-2": "support-following-racial-trauma",
  "collective-trauma-and-the-black-community-2":
    "collective-trauma-and-the-black-community",
};

/** Posts filed somewhere that does not suit them on the new site. */
const TOPIC_OVERRIDES: Record<string, string> = {
  "eating-disorders": "Mental Health",
};

/** Files the old site hosts itself, which are copied into Sanity. */
const HOSTED =
  /https?:\/\/(?:www\.)?mmjerniganassociates\.com\/wp-content\/uploads\/[^\s"')]+\.(?:mp3|m4a|pdf)/g;

/** The site's topics, and the old categories that fall under each. */
const TOPICS: [string, string[]][] = [
  ["Racial Trauma", ["Racial Trauma"]],
  ["Child Development", ["Child Development", "Parenting"]],
  [
    "Mental Health",
    [
      "Mental Health",
      "Emotional Health",
      "Psychology",
      "Family",
      "Women's Health",
      "Black Girls",
      "Black Women",
    ],
  ],
  ["Education", ["Education"]],
];

type WpPost = {
  id: number;
  date: string;
  slug: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: { source_url?: string }[];
    "wp:term"?: { taxonomy: string; name: string }[][];
  };
};

const NAMED: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
};

const decode = (text: string) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (all, name) => NAMED[name.toLowerCase()] ?? all);

/** Tags off, entities decoded, whitespace tidied. */
const plain = (html: string) =>
  decode(html.replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ")
    .trim();

/**
 * A paragraph's HTML as article text: bold, italics and links are kept in
 * the light markup the article page understands (**bold**, *italic*,
 * [label](address)).
 */
function marked(html: string, media: string) {
  const wrap = (mark: string) => (_: string, _tag: string, inner: string) => {
    if (!plain(inner)) return " ";
    const [, lead, body, trail] = inner.match(/^(\s*)([\s\S]*?)(\s*)$/)!;
    return `${lead}${mark}${body}${mark}${trail}`;
  };
  let out = html
    // A link to the recording itself: the page has a player or button for it.
    .replace(
      /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
      (_, href, label) => {
        const url = decode(href);
        const text = plain(label);
        if (!text || url === media) return "";
        return `[${text === url ? url.replace(/^https?:\/\/(www\.)?/, "").split(/[/?]/)[0] : text}](${url.replace(/\)/g, "%29")})`;
      },
    )
    .replace(/<\/?span[^>]*>/gi, "");
  // "<b>one </b><b>two</b>" is one run of bold.
  for (const tag of ["b", "strong", "i", "em"]) {
    out = out.replace(
      new RegExp(`</${tag}>(\\s*)<${tag}\\b[^>]*>`, "gi"),
      "$1",
    );
  }
  out = out
    .replace(/<(i|em)\b[^>]*>([\s\S]*?)<\/\1>/gi, wrap("*"))
    .replace(/<(b|strong)\b[^>]*>([\s\S]*?)<\/\1>/gi, wrap("**"));
  return plain(out)
    .replace(/\*{4,}/g, "")
    .replace(/\s+([.,;:!?])/g, "$1");
}

/** The first video or audio the post points to, if any. */
function mediaOf(html: string) {
  const youtube = html.match(/youtube\.com\/embed\/([\w-]+)/);
  if (youtube) return `https://www.youtube.com/watch?v=${youtube[1]}`;
  const link = html.match(
    /href=['"](https?:\/\/[^'"]*(?:soundcloud\.com|podcasts\.apple\.com|\.mp3)[^'"]*)/,
  );
  return link ? decode(link[1]) : "";
}

/**
 * The post's text as article sections. The old posts have no real headings,
 * so a short paragraph set entirely in bold starts a new section; list items
 * become their own lines.
 */
function sectionsOf(html: string, media = "") {
  // A list becomes one paragraph with an item to a line; BREAK stands in for
  // the line ends until the whitespace has been tidied.
  const BREAK = "\u2028";
  const list = (ordered: boolean) => (_: string, items: string) => {
    let n = 0;
    const lines = [...items.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
      .map(([, item]) => item.replace(/<\/?p[^>]*>/gi, " "))
      .filter((item) => plain(item))
      .map((item) => `${ordered ? `${++n}.` : "•"} ${item}`);
    return `<p>${lines.join(BREAK)}</p>`;
  };
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|noscript|iframe|audio|style)[\s\S]*?<\/\1>/gi, "")
    // A list wrapped in an empty item of another list is just the list.
    .replace(/<[uo]l[^>]*>\s*<li[^>]*>\s*(?=<[uo]l)/gi, "")
    .replace(/(<\/[uo]l>)\s*<\/li>\s*<\/[uo]l>/gi, "$1")
    .replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, list(true))
    .replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, list(false))
    .replace(
      /<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi,
      (_, inner: string) => inner.replace(/<p[^>]*>/gi, "$&> "),
    )
    .replace(/<\/?(ul|ol|li|div|blockquote|sup|sub)[^>]*>/gi, "");

  const sections: { heading: string; text: string }[] = [];
  const blocks = cleaned.match(/<p[^>]*>[\s\S]*?<\/p>/gi) ?? [];
  for (const block of blocks) {
    const inner = block.replace(/^<p[^>]*>|<\/p>$/gi, "").trim();
    const text = inner
      .split(BREAK)
      .map((line) => marked(line, media))
      .filter(Boolean)
      .join("\n");
    // Left over from the old site: "Listen here: <link>", "Read more".
    if (!text || /^(listen|watch|read)( it| more)? here:?\s*$/i.test(text))
      continue;
    const bold = /^<(b|strong)[^>]*>[\s\S]*<\/\1>$/i.test(
      inner.replace(/<\/?span[^>]*>/gi, ""),
    );
    if (bold && text.length < 90) {
      sections.push({ heading: plain(inner).replace(/:$/, ""), text: "" });
    } else {
      const last =
        sections.at(-1) ??
        sections[sections.push({ heading: "", text: "" }) - 1];
      // Bullets that the old site split across several lists are one list.
      const bullets = (t: string) => t.startsWith("• ");
      const joins =
        bullets(text) && bullets(last.text.split("\n\n").at(-1) ?? "");
      last.text += (last.text ? (joins ? "\n" : "\n\n") : "") + text;
    }
  }
  return sections.filter((s) => s.heading || s.text);
}

/** The excerpt, ending on a whole sentence where it can. */
function summaryOf(post: WpPost, body: { text: string }[]) {
  const excerpt = plain(post.excerpt.rendered)
    .replace(/\s*(\[…\]|\[\.\.\.\]|…|Read more.*)$/i, "")
    .trim();
  const source =
    excerpt ||
    (body[0]?.text.split("\n")[0] ?? "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*+/g, "") ||
    "";
  if (source.length <= 220) return source;
  const cut = source.slice(0, 220);
  // The end of the last whole sentence, not counting "Dr." and the like.
  const ends = [...cut.matchAll(/(?<!\b(?:Dr|Mr|Mrs|Ms|St|vs))[.?!]["”’]?\s/g)];
  const stop = (ends.at(-1)?.index ?? -1) + (ends.at(-1)?.[0].length ?? 0) - 2;
  return stop > 80 ? cut.slice(0, stop + 1) : `${cut.replace(/\s+\S*$/, "")}…`;
}

function convert(post: WpPost, html: string) {
  const categories = (post._embedded?.["wp:term"] ?? [])
    .flat()
    .filter((term) => term.taxonomy === "category")
    .map((term) => term.name);
  const topic =
    TOPICS.find(([, names]) =>
      names.some((n) => categories.includes(n)),
    )?.[0] ?? "Mental Health";
  // Every recording the post carries. One is the article's recording; where
  // there are several (an interview in parts) each gets a player in the text.
  const tracks = [
    ...new Set(
      [...html.matchAll(/["'](https?:[^"']+?\.(?:mp3|m4a))["']/g)].map((m) =>
        decode(m[1].replace(/\\\//g, "/")),
      ),
    ),
  ];
  const media = tracks.length > 1 ? "" : mediaOf(html);
  const format = /youtube/.test(media)
    ? "video"
    : media || tracks.length || categories.includes("Audio")
      ? "audio"
      : "article";
  const body = sectionsOf(html, media);
  if (tracks.length > 1) {
    const parts = ["one", "two", "three", "four", "five"];
    const players = tracks
      .map((url, i) => `[Part ${parts[i] ?? i + 1}](${url})`)
      .join("\n\n");
    const last = body.at(-1) ?? body[body.push({ heading: "", text: "" }) - 1];
    last.text += (last.text ? "\n\n" : "") + players;
  }
  return {
    wpId: post.id,
    created: `${post.date}Z`,
    title: plain(post.title.rendered),
    slug: post.slug,
    summary: summaryOf(post, body),
    topic: TOPIC_OVERRIDES[post.slug] ?? topic,
    date: new Date(post.date).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    }),
    author: AUTHOR,
    href: `/insights/${post.slug}`,
    format,
    body,
    pullQuote: "",
    takeaways: [] as string[],
    // Not article fields; used below.
    media,
    imageUrl: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? "",
    categories,
    words: body
      .map((s) => s.text)
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length,
  };
}

async function main() {
  const posts: WpPost[] = await fetch(
    `${SOURCE}/wp-json/wp/v2/posts?per_page=100&_embed=1`,
  ).then((res) => res.json());

  const articles = [];
  for (const post of posts.reverse()) {
    if (DUPLICATES[post.slug]) continue;
    let html = post.content.rendered;
    // A few video posts keep the player outside the post text; read the page.
    if (!html.trim()) html = await fetch(post.link).then((res) => res.text());
    const article = convert(post, html);
    // For those, the page text is the old site's chrome, not the post.
    if (!post.content.rendered.trim()) {
      article.body = [];
      article.words = 0;
      article.summary = "";
    }
    articles.push(article);
  }

  for (const a of articles) {
    console.log(
      [
        `\n${a.date} · ${a.format.toUpperCase()} · ${a.topic}`,
        `  ${a.title}`,
        `  /insights/${a.slug}`,
        `  ${a.words} words in ${a.body.length} section(s); image: ${a.imageUrl ? "yes" : "none"}`,
        a.media ? `  media: ${a.media}` : "",
        `  was: ${a.categories.join(", ")}`,
        a.summary ? `  summary: ${a.summary}` : "  summary: (none)",
        process.argv.includes("--text")
          ? a.body.map((s) => `\n## ${s.heading}\n${s.text}`).join("\n")
          : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }
  console.log(
    `\n${articles.length} articles from ${posts.length} posts`,
    `(${Object.keys(DUPLICATES).length} duplicates left out).`,
  );
  if (!WRITE) {
    console.log("Dry run: nothing was written. Add -- --write to import.");
    return;
  }

  const client = getCliClient({ apiVersion });

  // Copy what the old site hosts itself into Sanity, once per file.
  const moved = new Map<string, string>();
  const rehost = async (text: string) => {
    for (const url of new Set(text.match(HOSTED) ?? [])) {
      if (!moved.has(url)) {
        const filename = url.split("/").pop()!;
        let hosted = await client.fetch<string | null>(
          `*[_type == "sanity.fileAsset" && originalFilename == $filename][0].url`,
          { filename },
        );
        if (!hosted) {
          console.log(`Copying ${filename} into Sanity…`);
          const file = await fetch(url).then((res) => res.arrayBuffer());
          hosted = (
            await client.assets.upload("file", Buffer.from(file), { filename })
          ).url;
        }
        moved.set(url, hosted);
      }
      text = text.split(url).join(moved.get(url)!);
    }
    return text;
  };

  let created = 0;
  let refreshed = 0;
  for (const a of articles) {
    const id = `article-wp-${a.wpId}`;
    a.media = await rehost(a.media);
    for (const section of a.body) section.text = await rehost(section.text);
    const body = a.body.map((section, i) => ({ _key: `s${i}`, ...section }));

    const existing = await client
      .withConfig({ perspective: "raw" })
      .fetch<string[]>(`*[_id in [$id, "drafts." + $id]]._id`, { id });
    if (existing.length) {
      if (!REFRESH) continue;
      for (const _id of existing) {
        await client
          .patch(_id)
          .set({ body, topic: a.topic, format: a.format, mediaUrl: a.media })
          .commit();
      }
      refreshed += 1;
      console.log(`Refreshed: ${a.title}`);
      continue;
    }

    let image;
    if (a.imageUrl) {
      const file = await fetch(a.imageUrl).then((res) => res.arrayBuffer());
      const asset = await client.assets.upload("image", Buffer.from(file), {
        filename: a.imageUrl.split("/").pop(),
      });
      image = {
        _type: "image",
        asset: { _type: "reference", _ref: asset._id },
      };
    }
    const fields = {
      title: a.title,
      slug: a.slug,
      summary: a.summary,
      topic: a.topic,
      date: a.date,
      author: a.author,
      href: a.href,
      format: a.format,
      mediaUrl: a.media,
      pullQuote: a.pullQuote,
      takeaways: a.takeaways,
    };
    await client.create({
      _id: `drafts.${id}`,
      _type: "article",
      // The site lists articles newest first by this date.
      _createdAt: a.created,
      ...fields,
      body,
      ...(image ? { image } : {}),
    });
    created += 1;
    console.log(`Created draft: ${a.title}`);
  }
  console.log(
    `\n${created} drafts created, ${refreshed} refreshed in ${client.config().dataset}.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
