import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutCTA } from "./sections/about-cta";
import { AboutIntro } from "./sections/about-intro";
import { AboutStory } from "./sections/about-story";
import { AboutTeam } from "./sections/about-team";

export const metadata: Metadata = {
  title: "About | CraftBase Technologies",
  description:
    "Learn about CraftBase Technologies — our engineering philosophy, values, and the team building scalable software and AI products.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <AboutIntro />
        <AboutStory />
        <AboutTeam />
        <AboutCTA />
      </main>
      <SiteFooter />
    </>
  );
}
