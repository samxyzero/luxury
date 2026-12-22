import { Suspense } from "react";
import type { Metadata } from "next";
import Catalogue, { CatalogueView } from "@/components/catalogue/Catalogue";
import PageHeader from "@/components/site/PageHeader";
import JsonLd from "@/components/JsonLd";
import { getSiteSettings, getProducts } from "@/lib/content";
import { pageMetadata, itemListJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const products = await getProducts();
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return pageMetadata({
    title: "Products",
    description: `Browse our full range of home and hotel furnishings: ${categories
      .slice(0, 5)
      .join(", ")} and more. Mattresses, linens, curtains, carpets and towels in Pokhara, Nepal.`,
    path: "/products",
    image: products[0]?.image,
    keywords: [
      "furnishing products Pokhara",
      "mattresses Nepal",
      "hotel linens Nepal",
      "curtains carpets Pokhara",
      ...categories,
    ],
  });
}

export default async function ProductsPage() {
  const [site, products] = await Promise.all([getSiteSettings(), getProducts()]);

  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          products.map((p) => ({ name: p.name, path: `/products/${p.slug}` })),
          `${site.businessName} Products`
        )}
      />
      <PageHeader
        trail={[{ name: "Products", path: "/products" }]}
        title="Furnishings for every room and every guest"
        intro="Every category below is chosen for both family homes and working hospitality spaces, built to look considered on day one and hold up years later."
      />
      {/* Catalogue reads ?category= and ?for= via useSearchParams, which needs
          a Suspense boundary for this page to stay statically pre-rendered.
          The fallback is the unfiltered catalogue, so the HTML is never empty. */}
      <Suspense fallback={<CatalogueView products={products} />}>
        <Catalogue products={products} />
      </Suspense>
    </>
  );
}
