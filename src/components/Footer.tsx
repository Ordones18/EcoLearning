import { MapPin, Heart, Mail, Phone, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-800 py-16">
      {/* Fondo con textura */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

      {/* Efectos de luz suaves */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-1/4 w-32 h-32 bg-emerald-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-1/3 w-40 h-40 bg-amber-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Sección principal del footer */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Información del proyecto */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-emerald-200 to-amber-200 bg-clip-text text-transparent">
                EcoLearning UNACH
              </span>
            </h3>
            <p className="text-white/80 mb-4 leading-relaxed">
              Donde el conocimiento florece en la naturaleza. Un espacio innovador que fusiona
              la biblioteca moderna con la riqueza del páramo andino.
            </p>
            <div className="flex items-center gap-2 text-white/70">
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-sm">Hecho con amor para la educación sostenible</span>
            </div>
          </div>

          {/* Información de la universidad */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Universidad</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Universidad Nacional de Chimborazo</p>
                  <p className="text-white/70 text-sm">Riobamba, Ecuador</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <p className="text-white/70 text-sm">info@unach.edu.ec</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <p className="text-white/70 text-sm">+593 3 373 0880</p>
              </div>
            </div>
          </div>

          {/* Enlaces útiles */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Enlaces</h4>
            <div className="space-y-3">
              <a href="#" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors group">
                <ExternalLink className="w-4 h-4 group-hover:text-emerald-400" />
                <span>Portal UNACH</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors group">
                <ExternalLink className="w-4 h-4 group-hover:text-emerald-400" />
                <span>Biblioteca Digital</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors group">
                <ExternalLink className="w-4 h-4 group-hover:text-emerald-400" />
                <span>Investigación</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors group">
                <ExternalLink className="w-4 h-4 group-hover:text-emerald-400" />
                <span>Sostenibilidad</span>
              </a>
            </div>
          </div>
        </div>

        {/* Separador */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

        {/* Sección inferior */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span className="text-white/80 font-medium">Universidad Nacional de Chimborazo</span>
            </div>
            <div className="flex items-center gap-6 text-white/70">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                Innovación
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                Sostenibilidad
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                Conocimiento
              </span>
            </div>
          </div>

          <div className="text-white/60 text-sm">
            © 2025 EcoLearning UNACH. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
