/**
 * Turns pasted blog text (Word, Google Docs, ChatGPT, plain text) into the
 * InnerSpark house structure: real headings, numbered steps, bullet lists,
 * checklist grids and an extracted FAQ list.
 *
 * Rendering classes used here (blog-callout, blog-crisis, blog-steps,
 * blog-checkgrid) are already styled globally in index.css.
 */

export interface ExtractedFaq {
  question: string;
  answer: string;
}

export interface NormalizedBlog {
  html: string;
  faqs: ExtractedFaq[];
  changed: boolean;
}

const KEEP_CLASSES = ["blog-callout", "blog-crisis", "blog-steps", "blog-checkgrid"];

const SPARK_PILLARS_SECTION = `<section class="blog-callout">
  <h2>The five S.P.A.R.K wellbeing pillars</h2>
  <h3>S — Sleep</h3><p>Protect a regular sleep window and reduce late-night screen time where your routine allows.</p>
  <h3>P — Purpose</h3><p>Choose one meaningful priority for the week instead of trying to solve everything at once.</p>
  <h3>A — Activity</h3><p>Move your body in a realistic way: walking, stretching, sport or active household work all count.</p>
  <h3>R — Relationships</h3><p>Make time for at least one honest conversation with someone you trust.</p>
  <h3>K — Knowledge</h3><p>Notice patterns in your mood, stress and coping, then seek reliable information or professional support when needed.</p>
</section>`;

const THERAPY_TYPES_SECTION = `<section class="blog-callout">
  <h2>Therapy options available through InnerSpark Africa</h2>
  <p>Choose the kind of support that matches what you want help with. A licensed therapist can explain the best starting point during your first confidential session.</p>
  <h3>Individual therapy</h3><p>One-to-one support for anxiety, depression, grief, trauma, stress, burnout and major life changes.</p>
  <h3>Couples therapy</h3><p>Practical support for communication, conflict, trust and relationship decisions.</p>
  <h3>Teen and student counselling</h3><p>Age-appropriate support for school pressure, family difficulties, confidence and emotional wellbeing.</p>
  <h3>Video and chat therapy</h3><p>Video therapy costs UGX 75,000 per session. Chat therapy costs UGX 30,000 for people who prefer written support.</p>
  <p><a href="/book-therapist">Choose a licensed African therapist and book a session</a>.</p>
</section>`;

/** Replace accidentally pasted React/template source with readable article copy. */
export const removeLeakedTemplateCode = (input: string) => {
  let source = String(input || "");
  if (/therapyTypes\.map|therapy\.icon|therapy\.name/.test(source)) {
    source = source.replace(/\{therapyTypes\.map\([\s\S]*?(?:\}\)\}|\}\);?)/g, THERAPY_TYPES_SECTION);
    if (!source.includes(THERAPY_TYPES_SECTION)) source += THERAPY_TYPES_SECTION;
  }
  if (/pillars\.map|p\.letter|p\.name|p\.body/.test(source)) {
    source = source.replace(/\{pillars\.map\([\s\S]*?(?:\)\)\}|\}\);?)/g, SPARK_PILLARS_SECTION);
    if (!source.includes(SPARK_PILLARS_SECTION)) source += SPARK_PILLARS_SECTION;
  }
  return source
    .split(/\r?\n/)
    .filter((line) => !/^\s*(?:\{?[A-Za-z_$][\w$]*\.map\(|const\s+Icon\s*=|return\s*\(|\{[A-Za-z_$][\w$]*\.(?:name|description|icon)\}|[)};,]+\s*$)/.test(line))
    .join("\n")
    .replace(/\{(?:therapy|p)\.(?:name|description|icon|letter|body)\}/g, "")
    .replace(/\{[A-Za-z_$][\w$]*\.map\([\s\S]*?\)\)\}/g, "")
    .replace(/\{(?:therapyTypes|pillars)\.map\([^\n]*/g, "")
    .replace(/const\s+[A-Za-z_$][\w$]*\s*=\s*[^;]+;?/g, "")
    .replace(/\{(?:title|desc|description|category|date|readTime)\}/g, "")
    .replace(/(?:Back to Blog\s*){2,}/gi, "Back to Blog ")
    .replace(/<[^>]+>\s*<\/[^>]+>/g, "");
};

/** Keep legacy CMS articles aligned with the current published session prices. */
export const applyCurrentTherapyPricing = (input: string) =>
  String(input || "")
    .replace(/browse 20\+ licensed therapists/gi, "browse licensed therapists")
    .replace(/start with a free consultation/gi, "start by choosing a therapist")
    .replace(/free initial consultations?/gi, "an introductory conversation where available")
    .replace(/free consultation/gi, "therapist matching support")
    .replace(/video, voice or chat from UGX 30,000/gi, "video therapy at UGX 75,000 or chat therapy at UGX 30,000")
    .replace(/online therapy starting from UGX 30,000 per session/gi, "video therapy at UGX 75,000 per session and chat therapy at UGX 30,000")
    .replace(/therapy starting from UGX 30,000 per session/gi, "video therapy at UGX 75,000 per session and chat therapy at UGX 30,000")
    .replace(/video sessions? (?:start at|costs?) UGX 30,000/gi, "video sessions cost UGX 75,000")
    .replace(/sessions? from UGX 30,000/gi, "video sessions at UGX 75,000 or chat sessions at UGX 30,000")
    .replace(/UGX 30,000\s*[–-]\s*75,000 per session/gi, "UGX 75,000 for video or UGX 30,000 for chat per session");

const BLOCK_KEEP = new Set([
  "H1", "H2", "H3", "H4", "H5", "H6",
  "UL", "OL", "BLOCKQUOTE", "FIGURE", "IMG", "TABLE", "HR", "PRE", "DIV",
]);

const cleanText = (s: string) =>
  s
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Strip Word/Docs junk attributes but keep our own layout classes and links. */
const scrubAttributes = (root: HTMLElement) => {
  root.querySelectorAll("*").forEach((el) => {
    const tag = el.tagName;
    if (tag === "SPAN" || tag === "FONT" || tag === "O:P") {
      el.replaceWith(...Array.from(el.childNodes));
      return;
    }
    Array.from(el.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      if (name === "href" || name === "src" || name === "alt" || name === "title") return;
      if (name === "class") {
        const kept = attr.value.split(/\s+/).filter((c) => KEEP_CLASSES.includes(c));
        if (kept.length) el.setAttribute("class", kept.join(" "));
        else el.removeAttribute("class");
        return;
      }
      el.removeAttribute(attr.name);
    });
  });
};

/** Inline HTML of an element, with links preserved. */
const inlineHtml = (el: Element) =>
  cleanText(el.innerHTML.replace(/<br\s*\/?>/gi, " "));

type Line = { html: string; text: string };

const isQuestion = (t: string) => t.endsWith("?") && t.length <= 140;
const isNumberedStep = (t: string) => /^(\d{1,2}[.)]\s+|step\s+\d{1,2}[:.)]?\s+)/i.test(t);
const isBullet = (t: string) => /^([-–—•*]|\u2022)\s+/.test(t);
const isSectionHeading = (t: string) => {
  if (t.length > 90 || t.length < 3) return false;
  if (/[.!?]$/.test(t)) return false;
  if (t.endsWith(":")) return true;
  const letters = t.replace(/[^A-Za-z]/g, "");
  if (letters.length >= 4 && letters === letters.toUpperCase()) return true;
  // Title-ish short line with no sentence punctuation and few words
  return /^[A-Z]/.test(t) && t.split(/\s+/).length <= 8 && !/,/.test(t);
};

const stripMarker = (html: string) =>
  html.replace(/^(\d{1,2}[.)]\s+|step\s+\d{1,2}[:.)]?\s+|[-–—•*]\s+|\u2022\s+)/i, "");

/** Split a paragraph that carries multiple lines via <br> into separate lines. */
const paragraphLines = (el: Element): Line[] => {
  const parts = el.innerHTML.split(/<br\s*\/?>/gi);
  return parts
    .map((p) => {
      const tmp = document.createElement("div");
      tmp.innerHTML = p;
      return { html: cleanText(p), text: cleanText(tmp.textContent || "") };
    })
    .filter((l) => l.text.length > 0);
};

export interface NormalizeOptions {
  /** Tiptap strips unknown wrapper divs, so keep steps as a plain <ol> there. */
  forEditor?: boolean;
}

export const normalizeBlogHtml = (input: string, opts: NormalizeOptions = {}): NormalizedBlog => {
  // Posts in the new layout are already structured. Leave them exactly as written, because
  // this clean-up would strip the layout markers (data-blog-v2, data-highlights, data-sources).
  if (/data-blog-v2|data-highlights|data-sources/.test(String(input || ""))) {
    return { html: String(input || "").trim(), faqs: [], changed: false };
  }
  const source = applyCurrentTherapyPricing(removeLeakedTemplateCode(input)).trim();
  if (!source) return { html: "", faqs: [], changed: false };

  const doc = new DOMParser().parseFromString(`<div id="root">${source}</div>`, "text/html");
  const root = doc.getElementById("root") as HTMLElement;
  if (!root) return { html: source, faqs: [], changed: false };

  scrubAttributes(root);

  // The article shell already supplies the only H1 and back link.
  root.querySelectorAll("h1").forEach((heading) => {
    const h2 = doc.createElement("h2");
    h2.innerHTML = heading.innerHTML;
    heading.replaceWith(h2);
  });
  root.querySelectorAll("h2,h3,p,span,div").forEach((el) => {
    const text = (el.textContent || "").trim();
    if (/^(?:Back to Blog|desc|\{title\})$/i.test(text)) el.remove();
  });

  // Dead placeholder links ("#") point at booking instead.
  root.querySelectorAll('a[href="#"], a[href=""]').forEach((a) => a.setAttribute("href", "/book-therapist"));

  const out: string[] = [];
  let stepBuffer: string[] = [];
  let bulletBuffer: string[] = [];

  const flushSteps = () => {
    if (!stepBuffer.length) return;
    const list = `<ol>${stepBuffer.map((s) => `<li>${s}</li>`).join("")}</ol>`;
    out.push(opts.forEditor ? list : `<div class="blog-steps">${list}</div>`);
    stepBuffer = [];
  };
  const flushBullets = () => {
    if (!bulletBuffer.length) return;
    out.push(`<ul>${bulletBuffer.map((s) => `<li>${s}</li>`).join("")}</ul>`);
    bulletBuffer = [];
  };
  const flushAll = () => { flushSteps(); flushBullets(); };

  const pushLine = ({ html, text }: Line) => {
    if (isNumberedStep(text)) {
      flushBullets();
      stepBuffer.push(stripMarker(html));
      return;
    }
    if (isBullet(text)) {
      flushSteps();
      bulletBuffer.push(stripMarker(html));
      return;
    }
    flushAll();
    if (isQuestion(text)) { out.push(`<h3>${html}</h3>`); return; }
    if (isSectionHeading(text)) { out.push(`<h2>${html.replace(/:$/, "")}</h2>`); return; }
    out.push(`<p>${html}</p>`);
  };

  const walk = (nodes: ChildNode[]) => nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = cleanText(node.textContent || "");
      if (text) pushLine({ html: escapeHtml(text), text });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as Element;
    const tag = el.tagName;

    if (tag === "P") {
      // A paragraph that wrongly wraps real blocks: unwrap and process inside.
      if (el.querySelector("h1,h2,h3,h4,h5,h6,ul,ol,div,blockquote,figure,table")) {
        walk(Array.from(el.childNodes));
        return;
      }
      paragraphLines(el).forEach(pushLine);
      return;
    }
    if (BLOCK_KEEP.has(tag)) {
      flushAll();
      if (tag === "H1") { out.push(`<h2>${inlineHtml(el)}</h2>`); return; }
      if (!cleanText(el.textContent || "") && tag !== "IMG" && tag !== "HR" && !el.querySelector("img")) return;
      out.push(el.outerHTML);
      return;
    }
    // Container wrappers (section, article, main, header) — process their children.
    if (["SECTION", "ARTICLE", "MAIN", "HEADER", "ASIDE", "FOOTER", "SPAN"].includes(tag)) {
      walk(Array.from(el.childNodes));
      return;
    }
    // Inline leftovers (b, em, a, text wrappers) treated as a paragraph line.
    const text = cleanText(el.textContent || "");
    if (text) pushLine({ html: inlineHtml(el) || escapeHtml(text), text });
  });
  walk(Array.from(root.childNodes));
  flushAll();

  // ---- FAQ extraction -------------------------------------------------
  const faqs: ExtractedFaq[] = [];
  const blocks = [...out];
  const isH = (s: string, level: 2 | 3) => new RegExp(`^<h${level}[ >]`, "i").test(s);
  const textOf = (s: string) => {
    const d = document.createElement("div");
    d.innerHTML = s;
    return cleanText(d.textContent || "");
  };

  let faqStart = blocks.findIndex(
    (b) => isH(b, 2) && /faq|frequently asked/i.test(textOf(b))
  );

  if (faqStart === -1) {
    // No FAQ heading: look for a trailing run of question + answer pairs.
    let i = blocks.length;
    let pairs = 0;
    while (i >= 2 && isH(blocks[i - 2], 3) && isQuestion(textOf(blocks[i - 2])) && /^<p[ >]/i.test(blocks[i - 1])) {
      i -= 2;
      pairs += 1;
    }
    if (pairs >= 2) faqStart = i - 1; // keep index semantics below (heading slot)
  }

  if (faqStart !== -1) {
    const from = faqStart + 1;
    const tail = blocks.slice(Math.max(from, 0));
    for (let i = 0; i < tail.length; i++) {
      const q = tail[i];
      const a = tail[i + 1] || "";
      // Pattern: <p><strong>Question?</strong> Answer</p>
      const strongPair = /^<p[^>]*>\s*<strong>(.+?)<\/strong>\s*(.+?)<\/p>$/i.exec(q.trim());
      if (strongPair) {
        const question = textOf(`<span>${strongPair[1]}</span>`);
        const answer = textOf(`<span>${strongPair[2]}</span>`);
        if (isQuestion(question) && answer) { faqs.push({ question, answer }); continue; }
      }
      if ((isH(q, 3) || isH(q, 2)) && /^<p[ >]/i.test(a)) {
        const question = textOf(q);
        const answer = textOf(a);
        if (isQuestion(question) && answer) {
          faqs.push({ question, answer });
          i++;
        }
      }
    }
    if (faqs.length >= 2) {
      blocks.splice(Math.max(faqStart, 0));
    } else {
      faqs.length = 0;
    }
  }

  const html = blocks.join("\n");
  return { html, faqs, changed: html !== source };
};

/** Quality checks shown before publishing. Warnings only, never blocking. */
export const auditBlogBody = (
  html: string,
  faqCount: number,
  meta: { metaTitle?: string; metaDescription?: string } = {},
): string[] => {
  const warnings: string[] = [];
  const doc = new DOMParser().parseFromString(`<div id="r">${html || ""}</div>`, "text/html");
  const root = doc.getElementById("r");
  const text = cleanText(root?.textContent || "");
  const words = text ? text.split(/\s+/).length : 0;
  const headings = root?.querySelectorAll("h2, h3").length || 0;
  const firstPart = html.slice(0, Math.max(900, Math.floor(html.length * 0.3)));
  const isV2 = /data-blog-v2/.test(html || "");

  if (isV2) {
    // New layout: the page adds the booking box itself, so check the parts we depend on.
    if (!/data-highlights/.test(html)) warnings.push("No highlights box. Add the Article highlights section at the top.");
    if (!/data-sources/.test(html)) warnings.push("No Sources list. Add the sources for every fact and figure.");
    if (words < 1000) warnings.push(`The post is ${words} words. Aim for 1,200 to 2,000.`);
    if (headings < 4) warnings.push("Add more question-style section headings (at least four).");
    if (!/href="\/blog\//.test(html)) warnings.push("Link to at least three related posts.");
    if (/(?:suicid|self-harm|trauma|abuse|overdose)/i.test(text)) warnings.push("This post covers a sensitive topic. A clinician must read it before you tick Clinically reviewed.");
  } else {
    if (words < 400) warnings.push("The post is short — aim for 800+ words for search visibility.");
    if (headings < 2) warnings.push("Add at least two section headings so the post is scannable.");
    if (!/\/book-therapist|\/online-therapy|\/mind-check/.test(firstPart))
      warnings.push("No booking link near the top — add one in the first two paragraphs.");
    warnings.push("This post uses the old layout. Use Insert standard structure to switch to the new one.");
  }
  if (faqCount < 2) warnings.push("Add at least two FAQs so Google can show rich results.");
  if ((meta.metaTitle || "").length > 60) warnings.push(`Meta title is ${(meta.metaTitle || "").length} characters. Google cuts it off after about 60.`);
  if ((meta.metaDescription || "").length > 160) warnings.push(`Meta description is ${(meta.metaDescription || "").length} characters. Keep it to 160.`);
  if (/\.map\s*\(|const\s+Icon\s*=|\{[A-Za-z_$][\w$]*\.(?:name|description|icon|letter|body)\}|\{(?:title|desc)\}/.test(text))
    warnings.push("Template code is visible in the article body — remove it before publishing.");
  if (/''/.test(text)) warnings.push("Doubled apostrophes found. Replace '' with a single '.");
  return warnings;
};
