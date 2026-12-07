import { ServicePage } from "@/components/sections/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("ai-systems");

export const metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/ai-systems",
});

export default function AiSystemsServicePage() {
  return <ServicePage slug="ai-systems" />;
}
