import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectGrid } from "@/components/sections/project-grid";
import { caseStudies } from "@/lib/projects-data";

export const metadata: Metadata = {
  title: "Work — Mernel Tusoy",
  description:
    "Product design case studies: client projects, independent concepts, and products I designed and built.",
};

export default function CaseStudiesPage() {
  return (
    <Section>
      <SectionHeading
        as="h1"
        id="case-studies-heading"
        eyebrow="Work"
        title="Case studies & projects"
        description="Client projects, independent concepts, and products I designed and built."
        className="mb-500"
      />
      <ProjectGrid projects={caseStudies} />
    </Section>
  );
}
