import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import VisionSection from './components/VisionSection';
import NidosLectura from './components/NidosLectura';
import Tecnologia from './components/Tecnologia';
import ImpactoAmbiental from './components/ImpactoAmbiental';
import PlanificadorVisitas from './components/PlanificadorVisitas';
import Planos from './components/Planos';
import Footer from './components/Footer';

function App() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation onNavigate={scrollToSection} />
      <HeroSection onNavigate={scrollToSection} />
      <VisionSection onNavigate={scrollToSection} />
      <NidosLectura onNavigate={scrollToSection} />
      <Tecnologia onNavigate={scrollToSection} />
      <ImpactoAmbiental onNavigate={scrollToSection} />
      <PlanificadorVisitas onNavigate={scrollToSection} />
      <Planos onNavigate={scrollToSection} />
      <Footer />
    </div>
  );
}

export default App;
