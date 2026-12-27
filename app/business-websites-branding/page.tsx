import { buildSeoMetadata, SeoLandingPage } from "@/components/seo-landing";
import { seoPages } from "@/content/seo-pages";

const data = seoPages["business-websites-branding"];

export const dynamic = "force-dynamic";
export const metadata = buildSeoMetadata(data);

export default function BusinessWebsitesBrandingPage() {
  return <SeoLandingPage data={data} />;
}
