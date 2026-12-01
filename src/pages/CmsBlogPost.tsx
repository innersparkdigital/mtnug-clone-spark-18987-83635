import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowLeft, Calendar, Clock, Lightbulb, ListOrdered, Loader2, ShieldCheck, UserCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AppDownload from "@/components/AppDownload";
import NewsletterForm from "@/components/NewsletterForm";
import RelatedArticles from "@/components/RelatedArticles";
import {
  BookHandoff,
  CrisisCallout,
  FaqSection,
  WhatYouLearn,
  needsCrisisCallout,
} from "@/components/blog/BlogCallouts";
import { normalizeBlogHtml } from "@/lib/blogContentNormalizer";
import { BLOG_JOURNEYS } from "@/lib/blogJourneys";


interface FaqItem { question: string; answer: string }

interface Post {
  slug: string; title: string; excerpt: string | null; content: string;
  category: string | null; hero_image_url: string | null; author: string | null;
  read_time: string | null; published_at: string | null; created_at: string;
  meta_description?: string | null;
  meta_keywords?: string | null;
  meta_title?: string | null;
  canonical_url?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  faqs?: unknown;
  related_service_url?: string | null;
  schema_type?: string | null;
  last_updated_at?: string | null;
  clinically_reviewed?: boolean | null;
}

const SITE = "https://www.innersparkafrica.com";
const DEFAULT_OG = `${SITE}/og-image.jpg`;

const slugify = (s: string) =>
  s.replace(/<[^>]+>/g, "").toLowerCase().replace(/&amp;/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/**
 * Research-style posts carry <div data-blog-v2></div>. They are authored as clean HTML:
 * <section data-highlights>, plain <h2> sections, <section data-sources>. We lift the
 * highlights and sources out so the page can style them, and build the contents list.
 */
const prepareV2 = (html: string) => {
  let rest = html.replace(/<div data-blog-v2[^>]*><\/div>/i, "");
  const take = (attr: string) => {
    const m = rest.match(new RegExp(`<section[^>]*${attr}[^>]*>([\\s\\S]*?)</section>`, "i"));
    if (!m) return "";
    rest = rest.replace(m[0], "");
    return m[1];
  };
  const highlights = take("data-highlights");
  const sources = take("data-sources");
  const toc: { id: string; text: string }[] = [];
  rest = rest.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_m, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    const id = slugify(text);
    toc.push({ id, text });
    return `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });
  return { highlights, sources, toc, body: rest };
};

const CmsBlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [redirectSlug, setRedirectSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      const { data } = await supabase.from("blog_posts").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
      if (data) {
        setPost(data as unknown as Post);
      } else {
        // Honour an old slug that was renamed: send the reader to the current one.
        const { data: moved } = await supabase
          .from("blog_posts")
          .select("slug")
          .eq("redirect_from_slug", slug)
          .eq("status", "published")
          .maybeSingle();
        if (moved?.slug) setRedirectSlug(moved.slug);
        else setNotFound(true);
      }
      setLoading(false);
    })();
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (redirectSlug) return <Navigate to={`/blog/${redirectSlug}`} replace />;
  if (notFound) return <Navigate to="/blog" replace />;
  if (!post) return null;

  const date = post.published_at || post.created_at;
  const url = `${SITE}/blog/${post.slug}/`;
  const description = post.meta_description || post.excerpt || post.title;
  const seoTitle = post.meta_title?.trim() || `${post.title} | InnerSpark Africa`;
  const rawSocialImage = post.og_image_url?.trim() || post.hero_image_url;
  const socialImage = !rawSocialImage
    ? DEFAULT_OG
    : rawSocialImage.startsWith("http")
      ? rawSocialImage
      : `${SITE}${rawSocialImage.startsWith("/") ? "" : "/"}${rawSocialImage}`;
  const storedFaqs: FaqItem[] = Array.isArray(post.faqs)
    ? (post.faqs as FaqItem[]).filter((f) => f?.question && f?.answer)
    : [];
  // Older posts were pasted in as flat text: give every post the house structure.
  const isV2 = /data-blog-v2/.test(post.content || "");
  const v2 = isV2 ? prepareV2(post.content || "") : null;
  const structured = isV2 ? { html: "", faqs: [] as FaqItem[], changed: false } : normalizeBlogHtml(post.content || "");
  const body = v2 ? v2.body : structured.html || post.content || "";
  const journey = BLOG_JOURNEYS[post.slug];
  const faqs: FaqItem[] = [...storedFaqs];
  structured.faqs.forEach((f) => {
    if (!faqs.some((e) => e.question.trim().toLowerCase() === f.question.trim().toLowerCase())) faqs.push(f);
  });
  const modified = post.last_updated_at || date;
  const showCrisis =
    !/blog-crisis/.test(body) &&
    needsCrisisCallout(post.title, post.category, description, post.meta_keywords);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": post.schema_type === "HowTo" ? "HowTo" : "Article",
    headline: post.title,
    description,
    image: { "@type": "ImageObject", url: socialImage },
    datePublished: date,
    dateModified: modified,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: post.author && post.author.trim().toLowerCase() !== "innerspark africa"
      ? { "@type": "Person", name: post.author.trim() }
      : { "@type": "Organization", "@id": `${SITE}/#organization`, name: "InnerSpark Africa", url: SITE },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "InnerSpark Africa",
      logo: { "@type": "ImageObject", url: `${SITE}/innerspark-logo.webp` },
    },
  };

  const faqSchema = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={description} />
        {post.meta_keywords && <meta name="keywords" content={post.meta_keywords} />}
        <link rel="canonical" href={url} />
        <meta property="og:title" content={post.og_title?.trim() || post.title} />
        <meta property="og:description" content={post.og_description?.trim() || description} />
        <meta property="og:image" content={socialImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="article:published_time" content={date} />
        <meta property="article:modified_time" content={modified} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.og_title?.trim() || post.title} />
        <meta name="twitter:description" content={post.og_description?.trim() || description} />
        <meta name="twitter:image" content={socialImage} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      </Helmet>
      <Header />
      <main className="bg-[#F7F3EA]">
        {/* Editorial hero shared by every CMS article. */}
        <header className="border-b border-[#D9D0BF]">
          <div className="container mx-auto px-4 py-8 md:py-12 max-w-6xl grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center">
            <div>
              <Link to="/blog" className="inline-flex items-center text-primary font-semibold text-sm mb-7">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog
              </Link>
              {post.category && (
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4">{post.category}</span>
              )}
              <h1 className="font-serif text-4xl md:text-6xl font-semibold text-[#111827] leading-[1.08] tracking-tight mb-6">{post.title}</h1>
              <p className="text-lg md:text-xl text-[#4B5563] leading-relaxed mb-5">{description}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#4B5563]">
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />{new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
                {post.read_time && <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{post.read_time}</span>}
                <span className="flex items-center gap-1.5"><UserCheck className="h-4 w-4" />By {post.author || "InnerSpark Africa"}</span>
                {post.clinically_reviewed && (
                  <span className="flex items-center gap-1.5"><UserCheck className="h-4 w-4" />Reviewed by the InnerSpark Africa clinical team</span>
                )}
              </div>
            </div>
            <div className="relative">
              {post.hero_image_url ? (
                <img src={post.hero_image_url} alt={post.title} width="1200" height="900" fetchPriority="high" decoding="async" className="w-full aspect-[4/3] object-cover rounded-3xl shadow-sm" />
              ) : (
                <div className="w-full aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/25 to-primary/5" />
              )}
              <div className="absolute -bottom-5 left-5 right-5 rounded-2xl bg-white/95 border border-[#D9D0BF] p-4 shadow-sm">
                <p className="text-sm font-bold text-[#111827]">Video therapy: UGX 75,000 per session</p>
                <p className="text-sm text-[#4B5563]">Chat therapy: UGX 30,000 · Mobile Money or card</p>
              </div>
            </div>
          </div>
        </header>

        <article className="container mx-auto px-4 py-10 max-w-3xl">
          {v2 && v2.highlights && (
            <aside className="mb-6 rounded-2xl border border-[#D9D0BF] bg-white p-6">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary mb-3"><Lightbulb className="h-4 w-4" />Article highlights</p>
              <div className="text-[#374151] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:m-0 [&_li]:my-1.5 [&_li]:leading-relaxed" dangerouslySetInnerHTML={{ __html: v2.highlights }} />
            </aside>
          )}
          {v2 && v2.toc.length > 2 && (
            <nav aria-label="Table of contents" className="mb-8 rounded-2xl border border-[#D9D0BF] bg-white p-6">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary mb-3"><ListOrdered className="h-4 w-4" />Table of contents</p>
              <ol className="list-decimal pl-5 space-y-1.5 text-[#374151]">
                {v2.toc.map((t) => (
                  <li key={t.id}><a href={`#${t.id}`} className="hover:text-primary hover:underline underline-offset-4">{t.text}</a></li>
                ))}
              </ol>
            </nav>
          )}
          {!v2 && journey && (
            <aside className="mb-10 rounded-3xl border border-[#D9D0BF] bg-white p-6 md:p-8">
              <p className="text-xl leading-relaxed text-[#374151]">{journey.hook}</p>
            </aside>
          )}
          {!v2 && post.excerpt && (
            <p className="text-xl text-foreground/80 leading-relaxed mb-6 font-light">{post.excerpt}</p>
          )}

          {/* Same "What you'll learn" box every InnerSpark article opens with */}
          {!v2 && <WhatYouLearn>{post.meta_description || post.excerpt || post.title}</WhatYouLearn>}

          {/* Hand the reader over to booking before they scroll away */}
          {!v2 && <BookHandoff />}

          <div
            className="blog-body prose prose-lg max-w-none text-[#1F2937] prose-headings:font-serif prose-headings:text-[#111827] prose-headings:tracking-tight prose-h2:mt-10 prose-h2:mb-3 prose-h2:scroll-mt-24 prose-h3:mt-6 prose-h3:mb-2 prose-p:my-4 prose-p:leading-[1.75] prose-ul:my-4 prose-ol:my-4 prose-p:text-[#374151] prose-a:text-primary prose-a:font-semibold prose-img:rounded-2xl prose-strong:text-[#111827] prose-li:my-1 prose-li:leading-relaxed prose-blockquote:border-primary prose-blockquote:bg-white prose-blockquote:rounded-r-xl prose-blockquote:py-2"
            dangerouslySetInnerHTML={{ __html: body }}
          />

          {showCrisis && <CrisisCallout />}

          <FaqSection items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />

          {v2 && v2.sources && (
            <section className="mb-10">
              <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-3">Sources</h2>
              <div className="text-sm text-[#4B5563] break-words [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-1.5 [&_a]:text-primary [&_a]:underline" dangerouslySetInnerHTML={{ __html: v2.sources }} />
            </section>
          )}

          {v2 && (
            <section className="mb-10 rounded-2xl border border-[#D9D0BF] bg-white p-6 flex gap-4">
              <ShieldCheck className="h-6 w-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-[#374151] leading-relaxed">
                <p className="font-bold text-[#111827] mb-1">{post.clinically_reviewed ? "Reviewed by the Innerspark clinical team" : "About this article"}</p>
                <p className="mb-1">{post.clinically_reviewed ? "Facts and figures in this article are checked against the sources listed above. " : "Sources are listed above. "}This article is for information only. It is not a diagnosis or a replacement for professional care.</p>
                <p className="mb-0">Published {new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · Last updated {new Date(modified).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
              </div>
            </section>
          )}


          <div className="mt-10 rounded-3xl border border-[#D9D0BF] bg-white p-7 md:p-9">
            <h2 className="font-serif text-2xl font-semibold text-[#111827] mb-2">Not sure where you stand? Take a free check</h2>
            <p className="text-[#374151] mb-5 leading-relaxed">
              Our free Mind Check takes a few minutes and is private. It screens how you are doing. It does not diagnose, and it is not a replacement for speaking to a therapist.
            </p>
            <Link to="/mind-check" className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-white font-semibold hover:opacity-90">
              Take the free Mind Check
            </Link>
          </div>

          <div className="mt-8 rounded-3xl bg-[#0F172A] text-white p-7 md:p-9">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-3">{journey?.cta || "Ready to talk to someone?"}</h2>
            <p className="text-white/80 mb-6 leading-relaxed">
              {journey?.body || "Video therapy with a licensed African therapist costs UGX 75,000 per session. Chat therapy costs UGX 30,000. Pay by Mobile Money or card."}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to={journey?.href || "/book-therapist"} className="inline-flex items-center rounded-full bg-[#F59E0B] px-6 py-3 text-[#111827] font-bold hover:opacity-90">
                {journey?.label || "Book a session"}
              </Link>
              {post.related_service_url && (
                <Link to={post.related_service_url} className="inline-flex items-center rounded-full border border-primary/30 px-6 py-3 text-primary font-semibold hover:bg-primary/5">
                  Learn more
                </Link>
              )}
            </div>
          </div>
        </article>
      </main>
      <div className="bg-[#F7F3EA]">
        <RelatedArticles currentSlug={post.slug} />
      </div>
      <NewsletterForm />
      <AppDownload />
      <Footer />
    </>
  );
};

export default CmsBlogPost;