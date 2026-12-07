import { ServicePage } from "@/components/sections/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("websites");

export const metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/websites",
});

export default function WebsitesServicePage() {
  return <ServicePage slug="websites" />;
}
