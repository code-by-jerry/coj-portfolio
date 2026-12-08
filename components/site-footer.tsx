import Link from "next/link";
import { seoPageList } from "@/content/seo-pages";
import { footer, nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer__top">
          <p className="footer__statement">
            {site.footerStatement.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>

          <div className="footer__col">
            <h3 className="mono mono--sm">Index</h3>
            <ul className="footer__list mono">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    {item.index} {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--services">
            <h3 className="mono mono--sm">Capabilities</h3>
            <ul className="footer__list mono">
              {seoPageList.map((page) => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}`}>{page.navLabel}</Link>
                </li>
              ))}
              <li>
                <Link href="/case-studies">Case Studies</Link>
              </li>
              <li>
                <Link href="/work">All Works</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col footer__col--studio">
            <h3 className="mono mono--sm">{footer.studio.title}</h3>
            <p className="muted">{footer.studio.lines.join(" ")}</p>
          </div>
        </div>

        <div className="footer__credits mono mono--sm">
          <span>{footer.credits}</span>
          <a href="#top">Back to top ↑</a>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          {site.name}
        </div>
      </div>
    </footer>
  );
}
