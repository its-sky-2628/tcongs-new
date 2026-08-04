import Navbar from "./components/Navbar";
import PageMeta from "./components/PageMeta";
import HeroTicker from "./components/HeroTicker";
import ServicesStatement from "./components/ServicesStatement";
import WorkMarquee from "./components/WorkMarquee";
import CapabilitiesMarquee from "./components/CapabilitiesMarquee";
import ProofStatement from "./components/ProofStatement";
import ConversionCTA from "./components/ConversionCTA";
import BackToTop from "./components/BackToTop";
import MobileProjectCTA from "./components/MobileProjectCTA";
import SkipLink from "./components/SkipLink";
import PageLoader from "./components/PageLoader";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import GrainOverlay from "./components/GrainOverlay";

import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Services from "./sections/Services";
import WhyTcongs from "./sections/WhyTcongs";
import Comparison from "./sections/Comparison";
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

        <Stats />

        <Services />

        <ServicesStatement />

        <WhyTcongs />

        <Comparison />

        <Process />

        <SelectedWork />

        <WorkMarquee />

        <TechStack />

        <CapabilitiesMarquee />

        <ClientExperience />

        <ProofStatement />

        <FAQ />

        <ConversionCTA />

        <Contact />
      </main>

      <Footer />

      <BackToTop />

      <MobileProjectCTA />
    </>
  );
}
