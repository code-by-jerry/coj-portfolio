import { buildSeoMetadata, SeoLandingPage } from "@/components/seo-landing";
import { seoPages } from "@/content/seo-pages";

const data = seoPages["ecommerce-fashion-websites"];

export const dynamic = "force-dynamic";
export const metadata = buildSeoMetadata(data);

export default function EcommerceFashionWebsitesPage() {
  return <SeoLandingPage data={data} />;
}
