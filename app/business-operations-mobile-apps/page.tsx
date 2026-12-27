import { buildSeoMetadata, SeoLandingPage } from "@/components/seo-landing";
import { seoPages } from "@/content/seo-pages";

const data = seoPages["business-operations-mobile-apps"];

export const dynamic = "force-dynamic";
export const metadata = buildSeoMetadata(data);

export default function BusinessOperationsMobileAppsPage() {
  return <SeoLandingPage data={data} />;
}
