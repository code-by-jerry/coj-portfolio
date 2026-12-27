import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublishedPosts } from "@/lib/blog-firestore";
import { formatPostDate } from "@/lib/blog-types";
import { site } from "@/content/site";

export const dynamic = "force-dynamic";

const blogDescription = `Practical guides on Shopify & e-commerce stores, fashion brand sites, business websites, operations software, mobile apps, and technical SEO by ${site.name} — freelance developer in Tiruppur, working remotely across India.`;

export const metadata: Metadata = {
  title: "Blog — Web, E-Commerce & Engineering Notes",
  description: blogDescription,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog — ${site.name}`,
    description: blogDescription,
    url: "/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog — ${site.name}`,
    description: blogDescription,
  },
};

type BlogPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { category: activeCategory } = await searchParams;
  const allPosts = await getPublishedPosts();

  const categories = Array.from(
    new Set(allPosts.map((post) => post.category).filter(Boolean)),
  );

  const visiblePosts = activeCategory
    ? allPosts.filter(
        (post) => post.category.toLowerCase() === activeCategory.toLowerCase(),
      )
    : allPosts;

  const countLabel = `${String(visiblePosts.length).padStart(2, "0")} ${
    visiblePosts.length === 1 ? "Article" : "Articles"
  }`;

  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="section blog-page" id="top">
          <div className="shell">
            <Link className="text-link work-page__back" href="/">
              <span aria-hidden="true">←</span> Back to home
            </Link>

            <SectionHead number="01" title="Blog" meta={countLabel} />

            <h1 className="headline">NOTES ON BUILDING &amp; SHIPPING.</h1>
            <p className="work-page__lead">
              Practical write-ups on e-commerce storefronts, fashion brand builds,
              business operations tools, mobile apps, and technical SEO.
            </p>

            {categories.length > 0 ? (
              <nav className="blog-filters" aria-label="Filter posts by category">
                <Link
                  href="/blog"
                  className={`blog-filter mono mono--sm${!activeCategory ? " is-active" : ""}`}
                >
                  All ({allPosts.length})
                </Link>
                {categories.map((cat) => {
                  const isActive =
                    activeCategory?.toLowerCase() === cat.toLowerCase();
                  return (
                    <Link
                      key={cat}
                      href={`/blog?category=${encodeURIComponent(cat)}`}
                      className={`blog-filter mono mono--sm${isActive ? " is-active" : ""}`}
                    >
                      {cat}
                    </Link>
                  );
                })}
              </nav>
            ) : null}

            {visiblePosts.length === 0 ? (
              <div className="blog-empty">
                <p className="mono mono--sm muted">No published articles yet</p>
                <p className="blog-empty__copy">
                  {activeCategory
                    ? `No posts found in "${activeCategory}".`
                    : "Articles published from the admin panel will appear here."}
                </p>
                <div className="blog-empty__actions">
                  {activeCategory ? (
                    <Link className="btn btn--outline" href="/blog">
                      Show all articles <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}
                  <Link className="btn btn--outline" href="/#contact">
                    Start a project <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ) : (
              <ol className="blog-list">
                {visiblePosts.map((post, idx) => (
                  <li className="blog-row" key={post.id}>
                    <div className="blog-row__meta mono mono--sm">
                      <span className="muted">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{post.category}</span>
                      <span className="muted">
                        {formatPostDate(post.publishedAt || post.updatedAt)} ·{" "}
                        {post.readingTime} min read
                      </span>
                      {post.coverImage ? (
                        <Link
                          className="blog-row__thumb"
                          href={`/blog/${post.slug}`}
                          tabIndex={-1}
                          aria-hidden="true"
                        >
                          <img src={post.coverImage} alt="" loading="lazy" />
                        </Link>
                      ) : null}
                    </div>

                    <div className="blog-row__body">
                      <h2 className="blog-row__title">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="blog-row__excerpt">{post.excerpt}</p>

                      <div className="blog-row__foot">
                        <Link
                          className="text-link"
                          href={`/blog/${post.slug}`}
                        >
                          Read article <span aria-hidden="true">→</span>
                        </Link>

                        {post.tags.length > 0 ? (
                          <span className="mono mono--sm muted">
                            {post.tags.slice(0, 3).join(" · ")}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}

            <div className="works__more">
              <p className="mono mono--sm muted">
                Need a freelance developer for e-commerce, operations software, or mobile apps?
              </p>
              <Link className="btn btn--solid" href="/#contact">
                Start a project <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
