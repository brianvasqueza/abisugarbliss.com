import SitePage from "@/components/layout/SitePage";
import { businessJsonLd, serviceJsonLd, websiteJsonLd } from "@/data/seo";

export default function Page() {
  const jsonLd = [businessJsonLd, websiteJsonLd, serviceJsonLd];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SitePage />
    </>
  );
}
