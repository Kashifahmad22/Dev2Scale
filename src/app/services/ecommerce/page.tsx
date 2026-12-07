import { ServicePage } from "@/components/sections/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("ecommerce");

export const metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/ecommerce",
});

export default function EcommerceServicePage() {
  return <ServicePage slug="ecommerce" />;
}
