import { ServicePage } from "@/components/sections/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("automation");

export const metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/automation",
});

export default function AutomationServicePage() {
  return <ServicePage slug="automation" />;
}
