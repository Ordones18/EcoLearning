import { TreePine, Zap, Users, Eye } from 'lucide-react';

interface VisionSectionProps {
  onNavigate: (section: string) => void;
}

const VisionSection: React.FC<VisionSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="vision"
      className="min-h-screen relative py-20"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)),
          url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay para efecto páramo */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-transparent to-slate-900/50"></div>

      {/* Niebla del páramo */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-slate-200/10 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-emerald-800/20 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            <span className="bg-gradient-to-r from-emerald-100 to-amber-100 bg-clip-text text-transparent">
              Nuestra Visión
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
            Un espacio donde la biblioteca moderna se fusiona con la riqueza del páramo andino,
            creando un ambiente de aprendizaje único que conecta el conocimiento con la naturaleza.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: TreePine,
              title: "Conexión Natural",
              description: "Espacios de lectura integrados con flora nativa del páramo ecuatoriano"
            },
            {
              icon: Zap,
              title: "Tecnología Sostenible",
              description: "Realidad aumentada y códigos QR para conectar plantas con recursos digitales"
            },
            {
              icon: Users,
              title: "Bienestar Estudiantil",
              description: "Diseño biofílico que reduce el estrés y mejora la concentración"
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/30 hover:bg-white/25 transition-all duration-300 group shadow-lg"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 drop-shadow-sm">{feature.title}</h3>
              <p className="text-white/80 drop-shadow-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('nidos')}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-full hover:from-emerald-500 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
          >
            <Eye className="w-5 h-5 inline mr-2" />
            Descubre los Nidos de Aprendizaje
          </button>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
