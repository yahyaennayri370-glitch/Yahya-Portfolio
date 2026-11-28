import { PortfolioNav } from "@/components/PortfolioNav";
import { PortfolioHero } from "@/components/PortfolioHero";
import { PortfolioAboutAndSkills } from "@/components/PortfolioAboutAndSkills";
import { PortfolioProjects } from "@/components/PortfolioProjects";
import { PortfolioTimelineAndContact } from "@/components/PortfolioTimelineAndContact";

export default function HomePage() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="shell">
        <PortfolioNav />
        <main id="top">
          <PortfolioHero />
          <PortfolioAboutAndSkills />
          <PortfolioProjects />
          <PortfolioTimelineAndContact />
        </main>
      </div>
    </>
  );
}
