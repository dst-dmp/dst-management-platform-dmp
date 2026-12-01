import { ThemeProvider } from './theme';
import { SiteHeader } from './components/SiteHeader';
import { HeroStage } from './components/HeroStage';
import { CapabilityScene } from './components/CapabilityScene';
import { CloudBand } from './components/CloudBand';
import { SourcePanel } from './components/SourcePanel';
import { PreviewStage } from './components/PreviewStage';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="noise" aria-hidden="true" />
      <a
        href="#capabilities"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:text-ink focus:shadow-lg"
      >
        跳到主要内容
      </a>

      <SiteHeader />

      <main id="top">
        <HeroStage />
        <CapabilityScene />
        <CloudBand />
        <SourcePanel />
        <PreviewStage />
        <FinalCta />
      </main>

      <Footer />
    </ThemeProvider>
  );
}
