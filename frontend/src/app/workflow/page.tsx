import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WorkflowArchitecture } from "./sections/workflow-architecture";
import { WorkflowCTA } from "./sections/workflow-cta";
import { WorkflowIntro } from "./sections/workflow-intro";

export const metadata: Metadata = {
  title: "Workflow | CraftBase Technologies",
  description:
    "Discover CraftBase Technologies' 5-step software engineering workflow: Requirement Analysis, Design, Build, Ship, and Maintenance.",
};

export default function WorkflowPage() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <WorkflowIntro />
        <WorkflowArchitecture />
        <WorkflowCTA />
      </main>
      <SiteFooter />
    </>
  );
}
