import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkArchive } from "@/components/work-archive";
import { type ArchiveWork, site, works } from "@/content/site";

const workDescription =
  `Shipped e-commerce storefronts, fashion brand websites, business & branding sites, and business operations systems by ${site.name} — freelance developer serving Bangalore, Chennai, Coimbatore, and Tamil Nadu.`;

export const metadata: Metadata = {
  title: "Work — E-Commerce, Fashion Brands & Business Apps",
  description: workDescription,
  alternates: { canonical: "/work" },
  openGraph: {
    title: `Work — ${site.name}`,
    description: workDescription,
    url: "/work",
  },
  twitter: {
    card: "summary_large_image",
    title: `Work — ${site.name}`,
    description: workDescription,
  },
};

const featuredAsArchive: ArchiveWork[] = works.projects.map((project) => ({
  number: project.number,
  title: project.title.replace(/\.$/, ""),
  category: project.facts.find((fact) => fact.label === "Category")?.value ?? project.domain,
  year: project.facts.find((fact) => fact.label === "Year")?.value ?? "",
  href: project.href,
  stack: project.stack,
  image: {
    src: project.image.src,
    alt: project.image.alt,
  },
}));

const BOTTOM_WORKS = new Set(["SRISHANMUGASILKS", "ONLYBAMBUU"]);

function getWorkSortRank(item: ArchiveWork): number {
  if (BOTTOM_WORKS.has(item.title)) return 4;
  const href = item.href ?? "";
  if (href.includes(".wasmer.app")) return 3;
  if (href.includes(".vercel.app")) return 2;
  if (item.stack.includes("shopify")) return 0;
  return 1;
}

const allWorks: ArchiveWork[] = [...featuredAsArchive, ...works.archive.items]
  .sort((a, b) => getWorkSortRank(a) - getWorkSortRank(b))
  .map((item, idx) => ({
    ...item,
    number: String(idx + 1).padStart(2, "0"),
  }));

export default function WorkPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="section work-page" id="top">
          <div className="shell">
            <Link className="text-link work-page__back" href="/">
              <span aria-hidden="true">←</span> Back to home
            </Link>

            <SectionHead number="01" title="Work archive" meta={works.meta} />

            <h1 className="headline">ALL SHIPPED BUILDS.</h1>
            <p className="work-page__lead">{works.archive.note}</p>
          </div>

          <WorkArchive
            showHead={false}
            enableFilter
            archive={{
              ...works.archive,
              meta: works.meta,
              items: allWorks,
            }}
          />

          <div className="shell">
            <div className="works__more">
              <p className="mono mono--sm muted">
                Have a brand site, store, or product in mind?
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
