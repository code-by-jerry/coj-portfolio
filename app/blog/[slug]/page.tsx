import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/markdown-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import { seoPageList } from "@/content/seo-pages";
import {
  getPublishedPostBySlug,
  getPublishedPosts,
} from "@/lib/blog-firestore";
import { formatPostDate } from "@/lib/blog-types";

export const dynamic = "force-dynamic";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return {
      title: "Article not found",
    };
  }

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;

  return {
    title,
    description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: `${title} — ${site.name}`,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt || post.createdAt,
      modifiedTime: post.updatedAt,
      ...(post.coverImage ? { images: [{ url: post.coverImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${site.name}`,
      description,
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getPublishedPostBySlug(slug),
    getPublishedPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const relatedService = seoPageList.find((page) =>
    page.blogCategories.includes(post.category),
  );
  const relatedPosts = allPosts
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => {
      const aMatch = a.category === post.category ? 1 : 0;
      const bMatch = b.category === post.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  const siteUrl = site.domain ? `https://${site.domain}` : "https://codebyjerry.online";
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    url: articleUrl,
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    keywords: post.tags.join(", "),
    ...(post.coverImage ? { image: post.coverImage } : {}),
    author: {
      "@type": "Person",
      name: site.name,
      url: siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <article className="section article-page" id="top">
          <div className="shell">
            <Link className="text-link work-page__back" href="/blog">
              <span aria-hidden="true">←</span> All articles
            </Link>

            <header className="article-head">
              <div className="article-head__meta mono mono--sm muted">
                <span>{post.category}</span>
                <span>·</span>
                <span>{formatPostDate(post.publishedAt || post.updatedAt)}</span>
                <span>·</span>
                <span>{post.readingTime} min read</span>
              </div>

              <h1 className="article-head__title">{post.title}</h1>
              <p className="article-head__excerpt">{post.excerpt}</p>
            </header>

            {post.coverImage ? (
              <figure className="article-cover">
                <div className="plate article-cover__plate">
                  <img src={post.coverImage} alt={post.title} />
                </div>
              </figure>
            ) : null}

            <div className="article-layout">
              <div className="article-layout__main">
                <MarkdownContent source={post.content} />
              </div>

              <aside className="article-layout__aside">
                <div className="article-aside__block">
                  <h2 className="mono mono--sm muted">Author</h2>
                  <p>{site.name}</p>
                  <p className="mono mono--sm muted">{site.role}</p>
                </div>

                {relatedService ? (
                  <div className="article-aside__block">
                    <h2 className="mono mono--sm muted">Related service</h2>
                    <Link className="text-link" href={`/${relatedService.slug}`}>
                      {relatedService.navLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                ) : null}

                {post.tags.length > 0 ? (
                  <div className="article-aside__block">
                    <h2 className="mono mono--sm muted">Topics</h2>
                    <ul className="article-tags">
                      {post.tags.map((tag) => (
                        <li className="mono mono--sm" key={tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </aside>
            </div>

            {relatedPosts.length > 0 ? (
              <section className="article-related" aria-label="Related articles">
                <p className="mono mono--sm muted">Keep reading</p>
                <ol className="blog-list">
                  {relatedPosts.map((item, idx) => (
                    <li className="blog-row" key={item.id}>
                      <div className="blog-row__meta mono mono--sm">
                        <span className="muted">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item.category}</span>
                        <span className="muted">
                          {item.readingTime} min read
                        </span>
                      </div>
                      <div className="blog-row__body">
                        <h3 className="blog-row__title">
                          <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                        </h3>
                        <p className="blog-row__excerpt">{item.excerpt}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            <div className="works__more">
              <p className="mono mono--sm muted">
                Written by {site.name} · {site.location}
              </p>
              <div className="article-foot__actions">
                <Link className="btn btn--outline" href="/blog">
                  More articles <span aria-hidden="true">→</span>
                </Link>
                <Link className="btn btn--solid" href="/#contact">
                  Start a project <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
