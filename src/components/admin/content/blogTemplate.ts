/**
 * The house blog structure (v2). Inserted into the editor so every new post
 * reads the same way as the rewritten posts.
 *
 * How the page uses it (see CmsBlogPost.tsx):
 *  - <div data-blog-v2></div> switches the new layout on. Keep it as the first line.
 *  - <section data-highlights> becomes the "Article highlights" box.
 *  - Every <h2> becomes an entry in the automatic table of contents.
 *  - <section data-sources> becomes the "Sources" list at the end.
 *  - FAQs are NOT written in the body. Add them in the FAQ builder below the editor.
 *
 * WRITING RULES (please keep to these):
 *  1. Only state facts you can source. Name the source in the Sources list. If you cannot
 *     verify a number, leave it out. Never invent studies, quotes, reviewers or clients.
 *  2. Do not quote other providers' prices, waiting times or clinic names. Say "ask each provider".
 *  3. Our own prices: chat UGX 30,000 and video UGX 75,000 per session (Uganda). Check the
 *     booking page before using any other country price.
 *  4. Say "screens, does not diagnose" next to any Mind Check or test link.
 *  5. Anything about suicide, trauma, abuse or addiction must be read by a clinician before publishing.
 *  6. Aim for 1,200 to 2,000 words. Use question-style headings (h2). Link to 3 to 5 related posts.
 *  7. Use straight apostrophes only. Do not paste text from Word or chat tools without checking quotes.
 */
export const BLOG_BODY_TEMPLATE = `
<div data-blog-v2></div>
<section data-highlights>
  <ul>
    <li>Key point one: the direct answer to the search question, with the main fact and its source.</li>
    <li>Key point two.</li>
    <li>Key point three.</li>
    <li>What to do next, for example when to get help.</li>
  </ul>
</section>

<p>Opening paragraph (2 to 4 sentences). Name the problem in plain language and say what this guide covers. Avoid jargon; write for someone reading on a phone at 11pm.</p>

<h2>What is [topic]?</h2>
<p>Define it simply. Cite one reliable source (WHO, a named study, DSM-5/ICD-11).</p>

<h2>What are the signs?</h2>
<ul>
  <li>Sign one.</li>
  <li>Sign two.</li>
  <li>Sign three.</li>
</ul>

<h2>What causes it?</h2>
<p>Short, balanced explanation. Say clearly when something is a risk factor and not a proven cause.</p>

<h2>What can you do today?</h2>
<ol>
  <li><strong>Step one.</strong> Practical and specific.</li>
  <li><strong>Step two.</strong></li>
  <li><strong>Step three.</strong></li>
</ol>

<h2>When should you get help?</h2>
<ul>
  <li>Lasts two weeks or more, or affects work, study or relationships.</li>
  <li>Alcohol, betting or other habits are being used to cope.</li>
  <li>Thoughts of ending your life: get help immediately. Butabika 0800 211 306, 999 or 112, Sauti 116 for children and abuse survivors.</li>
</ul>

<h2>How can therapy help?</h2>
<p>Two or three sentences. Chat therapy is UGX 30,000 and video therapy is UGX 75,000 per session, payable by Mobile Money or card. <a href="/book-therapist">Book a session</a> or try the free <a href="/mind-check">Mind Check</a> (it screens and does not diagnose).</p>
<p>Related reading: <a href="/blog/what-is-therapy">what is therapy</a>, <a href="/blog/therapy-cost-uganda">what therapy costs in Uganda</a>.</p>

<section data-sources>
  <ol>
    <li>Organisation or author (year). Title. <a href="https://example.org" target="_blank" rel="noopener">Link</a>.</li>
    <li>Second source.</li>
  </ol>
</section>
`.trim()

/** Individual building blocks the editor can drop in one at a time. */
export const BLOG_SECTION_BLOCKS: { label: string; html: string }[] = [
  {
    label: "Start of post (turns on new layout)",
    html: `<div data-blog-v2></div><section data-highlights><ul><li>Key point one, with its source.</li><li>Key point two.</li><li>Key point three.</li><li>When to get help.</li></ul></section><p>Opening paragraph: name the problem and say what this guide covers.</p>`,
  },
  {
    label: "Question section",
    html: `<h2>Question-style heading?</h2><p>Direct answer in the first sentence, then detail. Cite a source if you state a number.</p>`,
  },
  {
    label: "Signs list",
    html: `<h2>What are the signs?</h2><ul><li>Sign one.</li><li>Sign two.</li><li>Sign three.</li></ul>`,
  },
  {
    label: "Statistic + source",
    html: `<h2>What does the research show?</h2><p>State the finding exactly as the source does, with the year and who was studied. Say if the study was done outside Africa.</p>`,
  },
  {
    label: "Step-by-step",
    html: `<h2>What can you do today?</h2><ol><li><strong>Step one.</strong> Practical and specific.</li><li><strong>Step two.</strong></li><li><strong>Step three.</strong></li></ol>`,
  },
  {
    label: "Crisis note",
    html: `<h2>If you are in danger</h2><p>If you are thinking about ending your life, get help now: Butabika National Referral Hospital 0800 211 306, 999 or 112. Children and abuse survivors can call Sauti 116. Do not wait for an appointment.</p>`,
  },
  {
    label: "How therapy helps",
    html: `<h2>How can therapy help?</h2><p>Chat therapy is UGX 30,000 and video therapy is UGX 75,000 per session, payable by Mobile Money or card. <a href="/book-therapist">Book a session</a> or try the free <a href="/mind-check">Mind Check</a> (it screens and does not diagnose).</p>`,
  },
  {
    label: "Sources (end of post)",
    html: `<section data-sources><ol><li>Organisation or author (year). Title. <a href="https://example.org" target="_blank" rel="noopener">Link</a>.</li></ol></section>`,
  },
];
