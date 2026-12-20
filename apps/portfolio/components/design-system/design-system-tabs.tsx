"use client";

import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DesignSystemTabs({
  portfolioSystem,
  mtDesign,
  emTee,
}: {
  portfolioSystem: ReactNode;
  mtDesign: ReactNode;
  emTee: ReactNode;
}) {
  return (
    <Tabs defaultValue="portfolio" className="w-full">
      <div className="border-b border-border-default bg-background-canvas">
        <div className="mx-auto max-w-container px-200 sm:px-300 lg:px-400">
          <TabsList aria-label="Design system versions" className="w-full justify-start gap-300 border-0">
            <TabsTrigger value="portfolio" className="px-0 py-200 sm:py-250">
              <span className="flex items-baseline gap-100">
                Portfolio UI
                <span className="text-caption font-normal text-text-tertiary">v1</span>
              </span>
            </TabsTrigger>
            <TabsTrigger value="mt-design" className="px-0 py-200 sm:py-250">
              <span className="flex items-baseline gap-100">
                MT Design
                <span className="text-caption font-normal text-text-tertiary">v2</span>
              </span>
            </TabsTrigger>
            <TabsTrigger value="em-tee" className="px-0 py-200 sm:py-250">
              <span className="flex items-baseline gap-100">
                em-tee
                <span className="text-caption font-normal text-text-tertiary">v1</span>
              </span>
            </TabsTrigger>
          </TabsList>
        </div>
      </div>

      <TabsContent value="portfolio" className="mt-0 outline-none">
        {portfolioSystem}
      </TabsContent>
      <TabsContent value="mt-design" className="mt-0 outline-none">
        {mtDesign}
      </TabsContent>
      <TabsContent value="em-tee" className="mt-0 outline-none">
        {emTee}
      </TabsContent>
    </Tabs>
  );
}
