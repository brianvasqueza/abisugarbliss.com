import OrderPage from "@/features/order/OrderPage";
import JsonLd from "@/components/seo/JsonLd";
import { getPublishedRoute } from "@/data/site-routes";
import { createPageMetadata } from "@/lib/seo/metadata";
import { createBreadcrumbSchema } from "@/lib/seo/schema";

const route = getPublishedRoute("/order");

export const metadata = createPageMetadata(route);

export default function Order() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema(route)} />
      <OrderPage />
    </>
  );
}
