interface NavigationProps {
  onNavigate: (section: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ onNavigate }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-emerald-900/30 via-emerald-800/25 to-emerald-900/30 backdrop-blur-md border-b border-emerald-500/20 shadow-lg shadow-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-emerald-600/20 border border-emerald-400/30">
              <img src="/images/logo.png" alt="EcoLearning" className="w-full h-full object-contain" />
            </div>
            <span className="text-white font-bold text-xl drop-shadow-md">EcoLearning</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => onNavigate('hero')} className="text-emerald-100/90 hover:text-emerald-200 transition-colors px-3 py-2 rounded-md hover:bg-emerald-700/20">
              Inicio
            </button>
            <button onClick={() => onNavigate('vision')} className="text-emerald-100/90 hover:text-emerald-200 transition-colors px-3 py-2 rounded-md hover:bg-emerald-700/20">
              Visión
            </button>
            <button onClick={() => onNavigate('nidos')} className="text-emerald-100/90 hover:text-emerald-200 transition-colors px-3 py-2 rounded-md hover:bg-emerald-700/20">
              Nidos de Aprendizaje
            </button>
            <button onClick={() => onNavigate('tecnologia')} className="text-emerald-100/90 hover:text-emerald-200 transition-colors px-3 py-2 rounded-md hover:bg-emerald-700/20">
              Tecnología
            </button>
            <button onClick={() => onNavigate('impacto')} className="text-emerald-100/90 hover:text-emerald-200 transition-colors px-3 py-2 rounded-md hover:bg-emerald-700/20">
              Impacto Ambiental
            </button>
            <button onClick={() => onNavigate('planificador')} className="text-emerald-100/90 hover:text-emerald-200 transition-colors px-3 py-2 rounded-md hover:bg-emerald-700/20">
              Planifica tu Visita
            </button>
            <button onClick={() => onNavigate('planos')} className="text-emerald-100/90 hover:text-emerald-200 transition-colors px-3 py-2 rounded-md hover:bg-emerald-700/20">
              Planos
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
