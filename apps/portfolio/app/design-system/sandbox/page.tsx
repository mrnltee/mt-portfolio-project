import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Spinner } from "@/components/ui/spinner";
import { Sandbox } from "@/components/design-system/sandbox/sandbox";

export const metadata: Metadata = {
  title: "Component sandbox — Mernel Tusoy",
  description: "Edit any component example from the design system and see it render live, then copy or download the code.",
};

export default function SandboxPage() {
  return (
    <Container className="max-w-screen-2xl py-8 sm:py-10">
      <Breadcrumb items={[{ label: "Design system", href: "/design-system" }, { label: "Sandbox" }]} />
      <div className="mb-6 mt-4 max-w-3xl">
        <h1 className="font-display text-h2 font-bold text-text-primary">Component sandbox</h1>
        <p className="mt-2 text-body text-text-secondary">
          Change the code on the left and the real component updates on the right. Try another theme, accent or
          screen width, then copy or download what you made.
        </p>
      </div>
      {/* useSearchParams (?example=…) needs a Suspense boundary in a static export. */}
      <Suspense
        fallback={
          <div className="flex items-center gap-3 py-20 text-body-sm text-text-secondary">
            <Spinner /> Loading the sandbox…
          </div>
        }
      >
        <Sandbox />
      </Suspense>
    </Container>
  );
}
