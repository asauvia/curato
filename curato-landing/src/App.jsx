import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EcosystemGrid from './components/EcosystemGrid';
import ResellerCalculator from './components/ResellerCalculator';
import IntegrationsSection from './components/IntegrationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#0c0806]">
      <Navbar />
      <main>
        <Hero />
        <EcosystemGrid />
        <ResellerCalculator />
        <IntegrationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
