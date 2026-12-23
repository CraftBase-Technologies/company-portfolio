import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactFormSection } from "./sections/contact-form-section";
import { ContactIntro } from "./sections/contact-intro";

export const metadata: Metadata = {
  title: "Contact Us | CraftBase Technologies",
  description:
    "Get in touch with CraftBase Technologies to discuss your web, mobile, UI/UX design, or AI software project.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <ContactIntro />
        <ContactFormSection />
      </main>
      <SiteFooter />
    </>
  );
}
