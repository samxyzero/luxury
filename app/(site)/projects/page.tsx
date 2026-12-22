import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import Gallery from "@/components/Gallery";
import { getGallery } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const items = await getGallery();
  const categories = Array.from(new Set(items.map((i) => i.category)));

  return pageMetadata({
    title: "Projects",
    description: `Recent furnishing work across ${categories.join(
      ", "
    )} — bedrooms, lobbies, guest rooms and living spaces furnished by Luxury Enterprises in Pokhara, Nepal.`,
    path: "/projects",
    image: items[0]?.image,
    keywords: [
      "furnishing gallery Pokhara",
      "hotel interior Nepal",
      "home furnishing portfolio",
    ],
  });
}

export default async function GalleryPage() {
  const items = await getGallery();

  return (
    <>
      <PageHeader
        trail={[{ name: "Projects", path: "/projects" }]}
        title="Homes, hotels and resorts we have furnished"
      />
      <Gallery items={items} />
    </>
  );
}
