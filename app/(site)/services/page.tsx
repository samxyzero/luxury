import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import { getSiteSettings, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const services = await getServices();

  return pageMetadata({
    title: "Services",
    description: `From on-site measurement and fabric consultation to delivery, installation and bulk hotel supply — ${services.length} services covering every step of furnishing a home or hospitality project in Pokhara.`,
    path: "/services",
    keywords: [
      "furnishing services Pokhara",
      "curtain installation Nepal",
      "hotel furnishing consultation",
      "bulk furnishing supply Nepal",
    ],
  });
}

export default async function ServicesPage() {
  const [site, services] = await Promise.all([getSiteSettings(), getServices()]);

  return (
    <>
      <PageHeader
        trail={[{ name: "Services", path: "/services" }]}
        title="Full-service furnishing, start to finish"
        intro="We don't just supply furnishings. We guide every step, from first consultation to final installation."
      />
      <Services services={services} />
      <Contact site={site} />
    </>
  );
}
