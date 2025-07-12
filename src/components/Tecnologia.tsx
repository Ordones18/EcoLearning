import { Eye } from 'lucide-react';

interface TecnologiaProps {
  onNavigate: (section: string) => void;
}

const Tecnologia: React.FC<TecnologiaProps> = ({ onNavigate }) => {
  return (
    <section
      id="tecnologia"
      className="min-h-screen relative py-20"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)),
          url('/images/tec_paramo.png')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay que fusiona naturaleza y tecnología */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/25 via-blue-900/20 to-purple-900/25"></div>

      {/* Efectos de luz tecnológica integrada con naturaleza */}
      <div className="absolute inset-0">
        {/* Luces tecnológicas suaves */}
        <div className="absolute top-32 right-1/4 w-40 h-40 bg-blue-400/8 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 left-1/4 w-56 h-56 bg-emerald-400/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-purple-400/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

        {/* Efectos de conexión digital */}
        <div className="absolute top-1/4 left-1/4 w-1 h-32 bg-gradient-to-b from-blue-400/20 to-transparent"></div>
        <div className="absolute bottom-1/3 right-1/4 w-1 h-24 bg-gradient-to-t from-emerald-400/20 to-transparent"></div>

        {/* Partículas de datos flotantes */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/40 rounded-full animate-pulse"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            <span className="bg-gradient-to-r from-blue-100 via-emerald-100 to-purple-100 bg-clip-text text-transparent">
              Tecnología
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
            Innovaciones tecnológicas implementadas en los Nidos de Aprendizaje para enriquecer la experiencia educativa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {[
            {
              title: "Realidad Aumentada",
              description: "Integración de elementos virtuales en el entorno físico para una experiencia de aprendizaje inmersiva.",
              image: "/images/realidadA.png"
            },
            {
              title: "Conexión WiFi de Alta Velocidad",
              description: "Acceso a internet rápido y estable en todos los espacios de los Nidos de Aprendizaje.",
              image: "/images/conexion.png"
            },
            {
              title: "Iluminación Natural y Artificial",
              description: "Diseño que maximiza la entrada de luz natural y complementa con iluminación LED eficiente.",
              image: "/images/iluminación.png"
            },
            {
              title: "Mobiliario Ergonómico",
              description: "Muebles diseñados para el confort y la salud postural de los usuarios.",
              image: "/images/mobiliario.png"
            }
          ].map((tech, index) => (
            <div
              key={index}
              className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/30 transition-all duration-300 group shadow-xl hover:shadow-2xl hover:bg-white/20"
            >
              <div className="mb-4 overflow-hidden rounded-lg">
                <img
                  src={tech.image}
                  alt={tech.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-sm">{tech.title}</h3>
              <p className="text-white/80 mb-4 drop-shadow-sm">{tech.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('impacto')}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-full hover:from-emerald-500 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
          >
            <Eye className="w-5 h-5 inline mr-2" />
            Conoce el Impacto Ambiental
          </button>
        </div>
      </div>
    </section>
  );
};

export default Tecnologia;
