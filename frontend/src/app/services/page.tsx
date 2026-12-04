import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ServiceCatalog } from "./sections/service-catalog";
import { ServiceContact } from "./sections/service-contact";
import { ServiceIntro } from "./sections/service-intro";

export const metadata: Metadata = {
  title: "Services | CraftBase Technologies",
  description:
    "Explore product design, web and mobile development, and software engineering services from CraftBase Technologies.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <ServiceIntro />
        <ServiceCatalog />
        <ServiceContact />
      </main>
      <SiteFooter />
    </>
  );
}
