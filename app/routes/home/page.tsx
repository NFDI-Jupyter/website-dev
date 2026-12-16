import Hero from "./sections/Hero/Hero";
import Features from "./sections/Features/Features";
import Consortia from "./sections/Consortia/Consortia";
import Publication from "./sections/Publication/Publication";
import Incubator from "./sections/Incubators/Incubators";
import Mission from "./sections/Mission/Mission";
import SectionSidebar from "@/components/common/SectionSidebar/SectionSidebar";
import { useOutletContext } from "react-router";
import type { RefObject } from "react";
import type { SectionNavigationItem } from "@/components/common/SectionSidebar/sectionNav";

const HOME_SECTIONS = [
  { id: "hero", label: "Overview" },
  { id: "mission", label: "Mission" },
  { id: "features", label: "Features" },
  { id: "incubators", label: "Incubators" },
  { id: "NewConsortia", label: "Consortia" },
  { id: "publication", label: "Publications & Events" },
] as const satisfies readonly SectionNavigationItem[];

export default function Home() {
  const { heroRef } = useOutletContext<{
    heroRef: RefObject<HTMLDivElement>;
  }>();

  return (
    <>
      <SectionSidebar sections={HOME_SECTIONS} />
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-white">
        <Hero heroRef={heroRef} />
        <Mission />
        <Features />
        <Incubator />
        <Consortia />
        <Publication />
      </main>
    </>
  );
}
