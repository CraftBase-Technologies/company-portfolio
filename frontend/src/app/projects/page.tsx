import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { InHouseProjects } from "./sections/in-house-projects";
import { ProjectsCatalog } from "./sections/projects-catalog";
import { ProjectsCTA } from "./sections/projects-cta";
import { ProjectsIntro } from "./sections/projects-intro";

export const metadata: Metadata = {
  title: "Projects | CraftBase Technologies",
  description:
    "Explore web apps, marketplaces, commerce storefronts, and enterprise platforms built by CraftBase Technologies.",
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <ProjectsIntro />
        <ProjectsCatalog />
        <InHouseProjects />
        <ProjectsCTA />
      </main>
      <SiteFooter />
    </>
  );
}
