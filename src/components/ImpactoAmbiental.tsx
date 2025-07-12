import React, { useState, useEffect } from 'react';
import { Leaf, Zap, Droplets, TreePine, Calculator, TrendingUp, Award } from 'lucide-react';

interface ImpactoAmbientalProps {
  onNavigate: (section: string) => void;
}

const ImpactoAmbiental: React.FC<ImpactoAmbientalProps> = ({ onNavigate }) => {
  const [timeRange, setTimeRange] = useState<'mes' | 'año' | '5años'>('año');
  const [animatedValues, setAnimatedValues] = useState({
    co2: 0,
    energia: 0,
    agua: 0,
    especies: 0
  });

  // Datos base para los cálculos
  const impactoBase = {
    co2Ahorrado: 2.5, // toneladas CO2 por mes vs biblioteca tradicional
    energiaGenerada: 850, // kWh por mes
    aguaCaptada: 1200, // litros por mes
    especiesPreservadas: 45 // especies nativas en el jardín botánico
  };

  // Animación de números optimizada - Sin parpadeo
  useEffect(() => {
    const calcularImpacto = () => {
      const multiplicador = timeRange === 'mes' ? 1 : timeRange === 'año' ? 12 : 60;

      return {
        co2: parseFloat((impactoBase.co2Ahorrado * multiplicador).toFixed(1)),
        energia: impactoBase.energiaGenerada * multiplicador,
        agua: impactoBase.aguaCaptada * multiplicador,
        especies: impactoBase.especiesPreservadas
      };
    };

    const targetValues = calcularImpacto();
    const startValues = { ...animatedValues };

    const duration = 800; // Duración más corta
    const steps = 20; // Menos pasos para animación más fluida
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = Math.min(currentStep / steps, 1); // Asegurar que no exceda 1

      // Usar easing para animación más suave
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues({
        co2: startValues.co2 + (targetValues.co2 - startValues.co2) * easeProgress,
        energia: startValues.energia + (targetValues.energia - startValues.energia) * easeProgress,
        agua: startValues.agua + (targetValues.agua - startValues.agua) * easeProgress,
        especies: startValues.especies + (targetValues.especies - startValues.especies) * easeProgress
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setAnimatedValues(targetValues);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [timeRange]); // Solo depende de timeRange, no de otros valores

  const impactoItems = [
    {
      icon: Leaf,
      title: "CO₂ Reducido",
      value: animatedValues.co2.toFixed(1),
      unit: "toneladas",
      color: "emerald",
      description: "Comparado con biblioteca tradicional",
      equivalencia: "Equivale a plantar " + Math.round(animatedValues.co2 * 18) + " árboles"
    },
    {
      icon: Zap,
      title: "Energía Solar",
      value: animatedValues.energia.toLocaleString(),
      unit: "kWh generados",
      color: "amber",
      description: "Energía limpia y renovable",
      equivalencia: "Suficiente para " + Math.round(animatedValues.energia / 300) + " hogares/mes"
    },
    {
      icon: Droplets,
      title: "Agua Captada",
      value: animatedValues.agua.toLocaleString(),
      unit: "litros",
      color: "blue",
      description: "Recolección de agua lluvia",
      equivalencia: "Equivale a " + Math.round(animatedValues.agua / 200) + " duchas de 10 min"
    },
    {
      icon: TreePine,
      title: "Flora Nativa",
      value: animatedValues.especies.toFixed(0),
      unit: "especies preservadas",
      color: "green",
      description: "Biodiversidad del páramo",
      equivalencia: "Incluyendo frailejones y musgos endémicos"
    }
  ];

  const beneficiosComparativos = [
    {
      aspecto: "Huella de Carbono",
      tradicional: "Alta (calefacción, iluminación)",
      ecolearning: "80% reducida",
      mejora: "80%"
    },
    {
      aspecto: "Consumo Energético",
      tradicional: "2,400 kWh/mes",
      ecolearning: "Autosuficiente",
      mejora: "100%"
    },
    {
      aspecto: "Gestión de Agua",
      tradicional: "Solo consumo",
      ecolearning: "Captación + reutilización",
      mejora: "200%"
    },
    {
      aspecto: "Biodiversidad",
      tradicional: "Nula",
      ecolearning: "45 especies nativas",
      mejora: "∞"
    }
  ];

  return (
    <section
      id="impacto"
      className="min-h-screen relative py-20"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.6)),
          url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay ambiental */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 via-transparent to-blue-900/30"></div>

      {/* Efectos de partículas */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-emerald-400/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full shadow-2xl">
              <Calculator className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            <span className="bg-gradient-to-r from-emerald-100 to-blue-100 bg-clip-text text-transparent">
              Impacto Ambiental
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md mb-8">
            Descubre el impacto positivo real que el EcoLearning tendrá en nuestro ecosistema
          </p>

          {/* Selector de tiempo */}
          <div className="flex justify-center mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/20">
              {(['mes', 'año', '5años'] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setTimeRange(period)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    timeRange === period
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {period === '5años' ? '5 Años' : period.charAt(0).toUpperCase() + period.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Métricas principales */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {impactoItems.map((item, index) => (
            <div
              key={index}
              className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/30 hover:bg-white/20 transition-all duration-300 group shadow-xl"
            >
              <div className={`w-12 h-12 bg-gradient-to-br from-${item.color}-400 to-${item.color}-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <div className="text-3xl font-bold text-white mb-1">
                {item.value}
                <span className="text-lg font-normal text-white/80 ml-2">{item.unit}</span>
              </div>
              <p className="text-white/70 text-sm mb-3">{item.description}</p>
              <div className="text-xs text-emerald-300 bg-emerald-900/30 rounded-full px-3 py-1">
                {item.equivalencia}
              </div>
            </div>
          ))}
        </div>

        {/* Comparación detallada */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-3">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
            Comparación: Biblioteca Tradicional vs EcoLearning
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-4 px-4 text-white font-semibold">Aspecto</th>
                  <th className="text-left py-4 px-4 text-white font-semibold">Biblioteca Tradicional</th>
                  <th className="text-left py-4 px-4 text-white font-semibold">EcoLearning</th>
                  <th className="text-left py-4 px-4 text-white font-semibold">Mejora</th>
                </tr>
              </thead>
              <tbody>
                {beneficiosComparativos.map((item, index) => (
                  <tr key={index} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white font-medium">{item.aspecto}</td>
                    <td className="py-4 px-4 text-red-300">{item.tradicional}</td>
                    <td className="py-4 px-4 text-emerald-300">{item.ecolearning}</td>
                    <td className="py-4 px-4">
                      <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        +{item.mejora}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Certificaciones y reconocimientos */}
        <div className="text-center bg-gradient-to-r from-emerald-600/20 to-blue-600/20 backdrop-blur-md rounded-2xl p-8 border border-white/20 mb-16">
          <Award className="w-12 h-12 text-amber-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">Certificaciones Proyectadas</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-2"></div>
              <h4 className="text-white font-semibold">LEED Gold</h4>
              <p className="text-white/70 text-sm">Construcción sostenible</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-2"></div>
              <h4 className="text-white font-semibold">ISO 14001</h4>
              <p className="text-white/70 text-sm">Gestión ambiental</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="w-8 h-8 bg-emerald-500 rounded-full mx-auto mb-2"></div>
              <h4 className="text-white font-semibold">Carbon Neutral</h4>
              <p className="text-white/70 text-sm">Huella de carbono cero</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('planificador')}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-full hover:from-emerald-500 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
          >
            <TreePine className="w-5 h-5 inline mr-2" />
            Planifica tu Visita
          </button>
        </div>
      </div>
    </section>
  );
};

export default ImpactoAmbiental;
