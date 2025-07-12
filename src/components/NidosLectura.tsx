import React, { useState } from 'react';
import { Eye } from 'lucide-react';

interface NidosLecturaProps {
  onNavigate: (section: string) => void;
}

const NidosLectura: React.FC<NidosLecturaProps> = ({ onNavigate }) => {
  const [selectedNido, setSelectedNido] = useState<number | null>(null);

  const nidosData = [
    {
      title: "Nido 1: El Refugio Verde",
      description: "Un espacio rodeado de plantas nativas, equipado con tecnología de punta para una experiencia de lectura inmersiva.",
      features: ["Realidad Aumentada", "Conexión WiFi", "Iluminación Natural"],
      image: "/images/nido1.png",
      detalles: {
        area: "75 m²",
        capacidad: "12 personas",
        ubicacion: "Zona norte del páramo",
        elementos: [
          "6 puestos de lectura individual con vista al páramo",
          "Mesa circular central para trabajo colaborativo",
          "Estanterías empotradas con libros físicos y digitales",
          "Sistema de realidad aumentada integrado",
          "Plantas nativas del páramo (frailejones, musgos)",
          "Grandes ventanales panorámicos de 270°",
          "Puertos de carga solar en cada puesto"
        ],
        tecnologia: [
          "Códigos QR en plantas para información botánica",
          "Gafas AR disponibles para experiencias inmersivas",
          "WiFi 6 de alta velocidad (1 Gbps)",
          "Pantallas táctiles integradas en mesas",
          "Sistema de sonido ambiental con sonidos del páramo",
          "Iluminación LED adaptativa según hora del día"
        ],
        sostenibilidad: [
          "Construcción con piedra volcánica local",
          "Madera reciclada de bosques certificados",
          "Techo verde con vegetación nativa",
          "Captación de agua lluvia para riego",
          "Paneles solares de 3 kW integrados",
          "Ventilación natural cruzada"
        ],
        experiencia: [
          "Ambiente silencioso ideal para concentración",
          "Conexión visual constante con la naturaleza",
          "Aromaterapia natural de plantas del páramo",
          "Temperatura regulada naturalmente",
          "Espacios flexibles para diferentes tipos de estudio"
        ]
      }
    },
    {
      title: "Nido 2: La Cabaña del Saber",
      description: "Cabaña acogedora con recursos digitales y físicos, diseñada para el estudio y la investigación.",
      features: ["Biblioteca Digital", "Espacios de Colaboración", "Vista Panorámica"],
      image: "/images/nido2.png",
      detalles: {
        area: "85 m²",
        capacidad: "16 personas",
        ubicacion: "Zona central del páramo",
        elementos: [
          "4 mesas de trabajo grupal para 4 personas cada una",
          "Área de lectura individual con 8 puestos",
          "Biblioteca digital con 10,000 títulos",
          "Sala de videoconferencias integrada",
          "Zona de descanso con vista panorámica",
          "Cocina pequeña para preparar infusiones",
          "Área de exposición de proyectos estudiantiles"
        ],
        tecnologia: [
          "Pantallas interactivas de 75 pulgadas",
          "Sistema de videoconferencia 4K",
          "Proyector holográfico para presentaciones",
          "Tabletas digitales disponibles para préstamo",
          "Sistema de reserva de espacios por app",
          "Impresora 3D para proyectos de investigación"
        ],
        sostenibilidad: [
          "Diseño bioclimático para aprovechamiento solar",
          "Materiales locales: adobe y madera de eucalipto",
          "Sistema de tratamiento de aguas grises",
          "Compostaje para desechos orgánicos",
          "Paneles solares de 5 kW con baterías",
          "Aislamiento térmico con lana de oveja local"
        ],
        experiencia: [
          "Espacios modulares adaptables a diferentes actividades",
          "Acústica optimizada para trabajo colaborativo",
          "Vistas de 360° del paisaje andino",
          "Zonas de silencio y zonas de colaboración",
          "Mobiliario ergonómico certificado",
          "Conexión directa con senderos interpretativos"
        ]
      }
    }
  ];

  const openModal = (index: number) => {
    setSelectedNido(index);
  };

  const closeModal = () => {
    setSelectedNido(null);
  };

  return (
    <section
      id="nidos"
      className="min-h-screen relative py-20"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)),
          url('/images/Nido_lectura.png')
         
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay con tonos del páramo andino */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-slate-800/30 to-amber-900/25"></div>

      {/* Efectos de niebla del páramo */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1/4 bg-gradient-to-b from-slate-300/15 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-1/3 bg-gradient-to-t from-emerald-800/20 to-transparent"></div>
        <div className="absolute top-20 left-1/4 w-40 h-40 bg-emerald-300/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-1/3 w-56 h-56 bg-amber-300/8 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            <span className="bg-gradient-to-r from-emerald-100 to-amber-100 bg-clip-text text-transparent">
              Nidos de Aprendizaje
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
            Espacios diseñados para fomentar la lectura y el aprendizaje colaborativo,
            integrando tecnología y naturaleza en armonía.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {nidosData.map((nido, index) => (
            <div
              key={index}
              className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/30 transition-all duration-300 group shadow-xl hover:shadow-2xl hover:bg-white/20"
            >
              <div className="mb-4 overflow-hidden rounded-lg">
                <img
                  src={nido.image}
                  alt={nido.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-sm">{nido.title}</h3>
              <p className="text-white/80 mb-4 drop-shadow-sm">{nido.description}</p>
              <ul className="list-disc list-inside mb-4">
                {nido.features.map((feature, i) => (
                  <li key={i} className="text-white/90 drop-shadow-sm">
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex justify-center">
                <button
                  onClick={() => openModal(index)}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-full shadow-lg hover:from-emerald-400 hover:to-emerald-500 transition-all duration-300 transform hover:scale-105 hover:shadow-emerald-500/25"
                >
                  Explorar
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('tecnologia')}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-full hover:from-emerald-500 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
          >
            <Eye className="w-5 h-5 inline mr-2" />
            Descubre la Tecnología Detrás de los Nidos
          </button>
        </div>
      </div>

      {/* Modal de detalles del nido */}
      {selectedNido !== null && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-800">
                  {nidosData[selectedNido].title}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <img
                    src={nidosData[selectedNido].image}
                    alt={nidosData[selectedNido].title}
                    className="w-full h-64 object-cover rounded-lg shadow-md"
                  />
                  <div className="mt-4 p-4 bg-emerald-50 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Especificaciones:</h4>
                    <p className="text-gray-600"><strong>Área:</strong> {nidosData[selectedNido].detalles.area}</p>
                    <p className="text-gray-600"><strong>Capacidad:</strong> {nidosData[selectedNido].detalles.capacidad}</p>
                    <p className="text-gray-600"><strong>Ubicación:</strong> {nidosData[selectedNido].detalles.ubicacion}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Elementos del Espacio:</h4>
                    <ul className="text-gray-600 space-y-1 max-h-32 overflow-y-auto">
                      {nidosData[selectedNido].detalles.elementos.map((elemento, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-emerald-600 mr-2">•</span>
                          <span className="text-sm">{elemento}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Tecnología Integrada:</h4>
                    <ul className="text-gray-600 space-y-1 max-h-32 overflow-y-auto">
                      {nidosData[selectedNido].detalles.tecnologia.map((tech, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span className="text-sm">{tech}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Sostenibilidad:</h4>
                  <ul className="text-gray-600 space-y-1">
                    {nidosData[selectedNido].detalles.sostenibilidad.map((sustain, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-green-600 mr-2">•</span>
                        <span className="text-sm">{sustain}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Experiencia del Usuario:</h4>
                  <ul className="text-gray-600 space-y-1">
                    {nidosData[selectedNido].detalles.experiencia.map((exp, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-amber-600 mr-2">•</span>
                        <span className="text-sm">{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg">
                <p className="text-gray-700 text-sm">
                  <strong>Concepto:</strong> {nidosData[selectedNido].description} Este espacio representa la perfecta fusión entre el aprendizaje tradicional y la innovación tecnológica, todo en armonía con el ecosistema único del páramo andino ecuatoriano.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default NidosLectura;
