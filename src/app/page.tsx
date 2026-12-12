import { SiteHeader } from "@/components/SiteHeader";
import { HeroBand } from "@/components/HeroBand";
import { SelectedSystemsBand } from "@/components/SelectedSystemsBand";
import { LogoCloud } from "@/components/LogoCloud";
import { ContactBand } from "@/components/ContactBand";
import { SiteFooter } from "@/components/SiteFooter";
import { getGitHubPortfolioSync } from "@/lib/github";

export default async function HomePage() {
  const githubSync = await getGitHubPortfolioSync();

  return (
    <div id="top" className="min-h-screen bg-ground text-ink-primary">
      <SiteHeader />
      <main>
        <HeroBand />
        <SelectedSystemsBand
          matchedBySystem={githubSync.matchedBySystem}
          syncSource={githubSync.source}
        />
        <LogoCloud />
        <ContactBand />
      </main>
      <SiteFooter />
    </div>
  );
}
