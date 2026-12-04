import { About } from "./home/sections/about";
import { ClientReviews } from "./home/sections/client-reviews";
import { FAQ } from "./home/sections/faq";
import { Hero } from "./home/sections/hero";
import { Projects } from "./home/sections/projects";
import { Services } from "./home/sections/services";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { TrustedCompanies } from "./home/sections/trusted-companies";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <About />
        <Projects />
        <TrustedCompanies />
        <ClientReviews />
        <FAQ />
      </main>
      <SiteFooter />
    </>
  );
}
