import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Showcase from '../components/Showcase';
import Footer from '../components/Footer';

function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden">
      {/* Sticky top-level grid lines / ambient layout */}
      <div className="fixed inset-0 grid-pattern pointer-events-none z-0 opacity-40" />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Interactive Main Body */}
      <main className="relative z-10 flex flex-col">
        {/* Hero & Prompt Generation Terminal */}
        <Hero />

        {/* Dynamic Showcase of layouts */}
        <Showcase />

        {/* Feature Cards Grid */}
        <Features />
      </main>

      {/* Premium Footer */}
      <Footer />
    </div>
  );
}

export default LandingPage;
