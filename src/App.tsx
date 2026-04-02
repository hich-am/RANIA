import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import PortfolioGrid from './components/PortfolioGrid';
import SocialSection from './components/SocialSection';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <main className="min-h-screen bg-brand-beige selection:bg-brand-black selection:text-white">
      <Navbar />
      <Hero />
      <StatsStrip />
      <PortfolioGrid />
      <SocialSection />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
