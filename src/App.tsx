import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PillarSoftwareSection } from './components/PillarSoftwareSection';
import { PillarRfTubeSection } from './components/PillarRfTubeSection';
import { PillarHwInfraSection } from './components/PillarHwInfraSection';
import { PillarFusionSection } from './components/PillarFusionSection';
import { PillarRegulatorySection } from './components/PillarRegulatorySection';
import { IpLeadershipSection } from './components/IpLeadershipSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header />
      <main>
        <HeroSection />
        <PillarSoftwareSection />
        <PillarRfTubeSection />
        <PillarHwInfraSection />
        <PillarFusionSection />
        <PillarRegulatorySection />
        <IpLeadershipSection />
        <ContactFooter />
      </main>
    </div>
  );
}
