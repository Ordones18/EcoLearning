import React, { useState } from 'react';

interface PlanosProps {
  onNavigate: (section: string) => void;
}

const Planos: React.FC<PlanosProps> = ({ onNavigate }) => {
  const [selectedPlano, setSelectedPlano] = useState<number | null>(null);

  const planosData = [
    {
      title: "Plano General del EcoLearning",
      description: "Vista general del proyecto mostrando la distribución de nidos, senderos y jardín botánico.",
      image: "/images/plano1.png",
      detalles: {
        escala: "1:500",
        area: "2.5 hectáreas",
        elementos: [
          "2 Nidos de Aprendizaje (75m² y 85m²)",
          "Red de senderos interpretativos",
          "Jardín botánico con especies nativas",
          "Puntos de acceso WiFi estratégicos",
          "Paneles solares integrados",
          "Códigos QR para realidad aumentada",
          "Zonas de contemplación y descanso"
        ],
        especificaciones: [
          "Senderos de piedra volcánica local",
          "Orientación optimizada para luz natural",
          "Integración con topografía existente",
          "Drenaje natural y captación de agua lluvia"
        ]
      }
    },
    {
      title: "Diseño Interior de los Nidos",
      description: "Distribución interna de los espacios de lectura con mobiliario ergonómico y tecnología integrada.",
      image: "/images/plano2.png",
      detalles: {
        escala: "1:100",
        area: "75-85 m²",
        elementos: [
          "Zona de lectura individual (6-8 puestos)",
          "Área de lectura grupal (4 puestos)",
          "Zona tecnológica AR/QR",
          "Plantas interiores nativas",
          "Grandes ventanales panorámicos",
          "Mobiliario ergonómico de madera",
          "Estanterías empotradas"
        ],
        especificaciones: [
          "Estructura circular/orgánica",
          "Materiales: piedra volcánica y madera reciclada",
          "Iluminación natural híbrida",
          "Ventilación cruzada natural",
          "Puertos de carga solar integrados"
        ]
      }
    },
    {
      title: "Sistemas Sostenibles",
      description: "Integración de sistemas bioclimáticos, captación de agua lluvia y energía solar.",
      image: "/images/plano3.png",
      detalles: {
        escala: "1:200",
        area: "Sistemas integrados",
        elementos: [
          "Paneles solares (5 kW por nido)",
          "Techo verde con vegetación nativa",
          "Sistema de captación de agua lluvia",
          "Cisterna subterránea (2000 L)",
          "Ventilación natural cruzada",
          "Iluminación LED eficiente",
          "Tratamiento de aguas grises"
        ],
        especificaciones: [
          "Autoabastecimiento energético",
          "Materiales de construcción locales",
          "Sistemas pasivos de climatización",
          "Reducción de huella de carbono 80%",
          "Integración con ecosistema del páramo"
        ]
      }
    },
    {
      title: "Paisajismo del Páramo",
      description: "Diseño del jardín botánico con flora nativa y senderos ecológicos.",
      image: "/images/plano4.png",
      detalles: {
        escala: "1:300",
        area: "1.8 hectáreas",
        elementos: [
          "Zona de frailejones (Espeletia pycnophylla)",
          "Área de musgos y pastizales",
          "Senderos interpretativos",
          "Códigos QR educativos",
          "Bancas ecológicas",
          "Sistema de riego por goteo",
          "Puntos de observación"
        ],
        especificaciones: [
          "15 ejemplares de frailejones",
          "Especies nativas: Calamagrostis, Plantago rigida",
          "Senderos de piedra local",
          "Riego alimentado por agua lluvia",
          "Zonificación por ecosistemas",
          "Preservación de flora existente"
        ]
      }
    }
  ];

  const openModal = (index: number) => {
    setSelectedPlano(index);
  };

  const closeModal = () => {
    setSelectedPlano(null);
  };

  return (
    <section
      id="planos"
      className="min-h-screen relative py-20"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)),
          url('https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2131&q=80')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay arquitectónico */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 via-stone-900/20 to-amber-900/30"></div>

      {/* Efectos de líneas arquitectónicas */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-stone-300/30 to-transparent"></div>
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-stone-300/20 to-transparent"></div>
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-stone-300/30 to-transparent"></div>

        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-stone-300/20 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-stone-300/20 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            <span className="bg-gradient-to-r from-stone-100 to-amber-100 bg-clip-text text-transparent">
              Planos Arquitectónicos
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
            Descubre los planos arquitectónicos y el diseño detallado de los Nidos de Aprendizaje,
            integrando materiales locales y principios de sostenibilidad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-2 gap-8 mb-16">
          {planosData.map((plano, index) => (
            <div
              key={index}
              className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/30 transition-all duration-300 group hover:bg-white/20 shadow-xl hover:shadow-2xl"
            >
              <div className="mb-4 overflow-hidden rounded-lg">
                <img
                  src={plano.image}
                  alt={plano.title}
                  className="w-full h-96 object-contain bg-white/10 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-sm">{plano.title}</h3>
              <p className="text-white/80 mb-4 drop-shadow-sm">{plano.description}</p>
              <div className="flex justify-center">
                <button
                  onClick={() => openModal(index)}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-full shadow-lg hover:from-emerald-500 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 hover:shadow-emerald-500/25"
                >
                  Ver Detalle
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate('hero')}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-full hover:from-emerald-500 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
          >
            Volver al Inicio
          </button>
        </div>
      </div>

      {/* Modal de detalles */}
      {selectedPlano !== null && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-800">
                  {planosData[selectedPlano].title}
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
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <img
                    src={planosData[selectedPlano].image}
                    alt={planosData[selectedPlano].title}
                    className="w-full h-64 object-contain bg-gray-100 rounded-lg"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Especificaciones Técnicas:</h4>
                    <p className="text-gray-600"><strong>Escala:</strong> {planosData[selectedPlano].detalles.escala}</p>
                    <p className="text-gray-600"><strong>Área:</strong> {planosData[selectedPlano].detalles.area}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Elementos Principales:</h4>
                    <ul className="text-gray-600 space-y-1">
                      {planosData[selectedPlano].detalles.elementos.map((elemento, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-emerald-600 mr-2">•</span>
                          {elemento}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Especificaciones de Diseño:</h4>
                    <ul className="text-gray-600 space-y-1">
                      {planosData[selectedPlano].detalles.especificaciones.map((spec, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-amber-600 mr-2">•</span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
                <p className="text-gray-700 text-sm">
                  <strong>Nota:</strong> {planosData[selectedPlano].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Planos;
