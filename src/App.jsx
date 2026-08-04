import Navbar from "./components/Navbar";
import PageMeta from "./components/PageMeta";
import HeroTicker from "./components/HeroTicker";
import ServicesStatement from "./components/ServicesStatement";
import WorkMarquee from "./components/WorkMarquee";
import CapabilitiesMarquee from "./components/CapabilitiesMarquee";
import ProofStatement from "./components/ProofStatement";
import BackToTop from "./components/BackToTop";
import MobileProjectCTA from "./components/MobileProjectCTA";
import SkipLink from "./components/SkipLink";
import PageLoader from "./components/PageLoader";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import GrainOverlay from "./components/GrainOverlay";
import ProductEstimator from "./components/ProductEstimator";
import Guarantees from "./components/Guarantees";
import StudioComparison from "./components/StudioComparison";
import FloatingProjectCTA from "./components/FloatingProjectCTA";
import StudioStatus from "./components/StudioStatus";
import MegaCTA from "./components/MegaCTA";

import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Services from "./sections/Services";
import WhyTcongs from "./sections/WhyTcongs";
import Process from "./sections/Process";
import SelectedWork from "./sections/SelectedWork";
import TechStack from "./sections/TechStack";
import ClientExperience from "./sections/ClientExperience";
import FAQ from "./sections/FAQ";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <>
      <PageMeta />

      <PageLoader />

      <ScrollProgress />

      <CustomCursor />

      <GrainOverlay />

      <SkipLink />

      <Navbar />

      <main id="main-content">
        <Hero />

        <HeroTicker />

        <StudioStatus />

        <Stats />

        <Services />

        <ServicesStatement />

        <WhyTcongs />

        <StudioComparison />

        <ProductEstimator />

        <Process />

        <SelectedWork />

        <WorkMarquee />

        <TechStack />

        <CapabilitiesMarquee />

        <Guarantees />

        <ClientExperience />

        <ProofStatement />

        <Guarantees />

        <FAQ />

        <MegaCTA />

        <Contact />
      </main>

      <Footer />

      <BackToTop />

      <FloatingProjectCTA />

      <MobileProjectCTA />
    </>
  );
}
