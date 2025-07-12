import { useState, useEffect } from 'react';
import { ChevronDown, Leaf, MapPin } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="min-h-screen relative">
      {/* Animated Background with Nature Image */}
      <div className="fixed inset-0 z-0">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `
              linear-gradient(rgba(16, 185, 129, 0.4), rgba(5, 150, 105, 0.6), rgba(6, 95, 70, 0.8)),
              url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')
            `
          }}
        />

        {/* Enhanced Atmospheric Effects */}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 via-emerald-800/30 to-emerald-700/20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-emerald-600/10 to-emerald-900/40"></div>

        {/* Animated Particles - Enhanced */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-pulse"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                backgroundColor: `rgba(52, 211, 153, ${0.2 + Math.random() * 0.3})`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        {/* Floating Nature Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-emerald-300/20 rounded-full animate-bounce"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${4 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        {/* Enhanced Paramo Landscape */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-emerald-900/50 via-emerald-800/30 to-transparent"></div>

        {/* Stylized Reading Nests */}
        <div className="absolute bottom-20 left-1/4 w-40 h-20 bg-emerald-700/30 rounded-t-full blur-sm animate-pulse"></div>
        <div className="absolute bottom-16 right-1/3 w-32 h-16 bg-emerald-600/25 rounded-t-full blur-sm animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-24 left-1/2 w-44 h-24 bg-emerald-800/35 rounded-t-full blur-sm animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Mouse Follower for Interactive Elements */}
      <div
        className="fixed w-32 h-32 pointer-events-none z-10 opacity-20"
        style={{
          left: mousePosition.x - 64,
          top: mousePosition.y - 64,
          background: 'radial-gradient(circle, rgba(52, 211, 153, 0.1) 0%, transparent 70%)',
          transition: 'all 0.1s ease-out'
        }}
      />

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col justify-center items-center px-4 pt-20">
        {/* AR-inspired Connection Lines */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-px bg-gradient-to-b from-transparent via-emerald-400/30 to-transparent transform origin-bottom ${
                isLoaded ? 'animate-pulse' : ''
              }`}
              style={{
                left: `${20 + i * 30}%`,
                top: '20%',
                height: '60%',
                animationDelay: `${i * 0.5}s`,
                animationDuration: '3s'
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className={`text-center max-w-5xl mx-auto transition-all duration-2000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Logo/Icon */}
          <div className="mb-16 flex justify-center">
            <div className="relative">
              <div className="w-48 h-48 flex items-center justify-center">
                <img src="/images/logo.png" alt="EcoLearning" className="w-full h-full object-contain drop-shadow-2xl filter brightness-110" />
              </div>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-12 tracking-tight leading-none">
            <span className="text-white drop-shadow-2xl font-serif">
              EcoLearning UNACH
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl text-stone-200 mb-20 font-light leading-relaxed max-w-4xl mx-auto">
            <span className="bg-gradient-to-r from-emerald-200 via-white to-emerald-200 bg-clip-text text-transparent font-serif italic">
              Donde el conocimiento florece en armonía con la naturaleza
            </span>
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-8 mb-20">
            {[
              { icon: Leaf, text: 'Sostenible', color: 'emerald' },
              { icon: MapPin, text: 'Innovador', color: 'blue' }
            ].map((feature, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 px-8 py-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 transition-all duration-500 hover:bg-white/20 hover:scale-105 hover:shadow-xl ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <feature.icon className={`w-6 h-6 text-${feature.color}-300`} />
                <span className="text-white font-medium text-lg">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="space-y-8">
            <button
              onClick={() => onNavigate('vision')}
              className="group relative px-12 py-5 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-bold text-lg rounded-full shadow-2xl hover:from-emerald-500 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 hover:shadow-emerald-500/25"
            >
              <span className="relative z-10 tracking-wide">Explora el Futuro del Aprendizaje</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            </button>

            {/* Scroll Indicator */}
            <div className="animate-bounce cursor-pointer" onClick={() => onNavigate('vision')}>
              <ChevronDown className="w-8 h-8 text-white/60 mx-auto hover:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 hidden md:block">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          <div className="w-px h-16 bg-gradient-to-b from-emerald-400 to-transparent mx-auto mt-2"></div>
        </div>

        <div className="absolute top-1/3 right-16 hidden md:block">
          <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="w-px h-20 bg-gradient-to-b from-amber-400 to-transparent mx-auto mt-2"></div>
        </div>

        <div className="absolute bottom-1/4 left-1/4 hidden lg:block">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="w-px h-12 bg-gradient-to-b from-blue-400 to-transparent mx-auto mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
