import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Pricing } from "@/components/sections/pricing";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { TrustedCompanies } from "@/components/sections/trusted-companies";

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
        <Pricing />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
