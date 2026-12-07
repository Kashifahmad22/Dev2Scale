import { ServicePage } from "@/components/sections/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("performance-marketing");

export const metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/performance-marketing",
});

export default function PerformanceMarketingServicePage() {
  return <ServicePage slug="performance-marketing" />;
}
