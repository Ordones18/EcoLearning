import React, { useState } from 'react';
import { Calendar, Clock, Users, MapPin, CheckCircle, User, Mail, Phone, CalendarDays } from 'lucide-react';

interface PlanificadorVisitasProps {
  onNavigate: (section: string) => void;
}

const PlanificadorVisitas: React.FC<PlanificadorVisitasProps> = ({ onNavigate }) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedSpace, setSelectedSpace] = useState<string>('');
  const [groupSize, setGroupSize] = useState<number>(1);
  const [visitType, setVisitType] = useState<string>('');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    institucion: '',
    observaciones: ''
  });

  const espaciosDisponibles = [
    {
      id: 'nido1',
      nombre: 'Nido de Aprendizaje Principal',
      capacidad: 15,
      descripcion: 'Espacio amplio con vista panorámica del páramo',
      imagen: '/images/nido1.png',
      disponible: true
    },
    {
      id: 'nido2',
      nombre: 'Nido de Aprendizaje Secundario',
      capacidad: 12,
      descripcion: 'Ambiente íntimo perfecto para grupos pequeños',
      imagen: '/images/nido2.png',
      disponible: true
    },
    {
      id: 'jardin',
      nombre: 'Jardín Botánico',
      capacidad: 25,
      descripcion: 'Recorrido por especies nativas del páramo',
      imagen: '/images/plano4.png',
      disponible: true
    },
    {
      id: 'completo',
      nombre: 'Recorrido Completo',
      capacidad: 20,
      descripcion: 'Experiencia completa: nidos + jardín + tecnología',
      imagen: '/images/plano1.png',
      disponible: true
    }
  ];

  const tiposVisita = [
    {
      id: 'academica',
      nombre: 'Visita Académica',
      duracion: '2 horas',
      incluye: ['Recorrido guiado', 'Charla sobre sostenibilidad', 'Demostración AR']
    },
    {
      id: 'institucional',
      nombre: 'Visita Institucional',
      duracion: '1.5 horas',
      incluye: ['Presentación del proyecto', 'Recorrido técnico', 'Sesión de preguntas']
    },
    {
      id: 'estudiantil',
      nombre: 'Visita Estudiantil',
      duracion: '3 horas',
      incluye: ['Actividades interactivas', 'Taller ambiental', 'Tiempo de lectura']
    },
    {
      id: 'investigacion',
      nombre: 'Visita de Investigación',
      duracion: '4 horas',
      incluye: ['Acceso a datos', 'Entrevistas', 'Documentación técnica']
    }
  ];

  const horariosDisponibles = [
    '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'
  ];

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    // Aquí iría la lógica para enviar la reserva
    alert('¡Reserva enviada exitosamente! Te contactaremos pronto.');
    setCurrentStep(5); // Mostrar confirmación
  };

  const generateCalendar = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();

    const calendar = [];

    // Días vacíos al inicio
    for (let i = 0; i < firstDay; i++) {
      calendar.push(null);
    }

    // Días del mes
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const isToday = day === today.getDate();
      const isPast = date < today;
      const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      calendar.push({
        day,
        date: dateString,
        isToday,
        isPast,
        isSelected: selectedDate === dateString
      });
    }

    return calendar;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Selecciona el Tipo de Visita
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {tiposVisita.map((tipo) => (
                <div
                  key={tipo.id}
                  onClick={() => setVisitType(tipo.id)}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    visitType === tipo.id
                      ? 'border-emerald-500 bg-emerald-500/20'
                      : 'border-white/30 bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <h4 className="text-xl font-semibold text-white mb-2">{tipo.nombre}</h4>
                  <p className="text-emerald-300 mb-4">Duración: {tipo.duracion}</p>
                  <ul className="space-y-2">
                    {tipo.incluye.map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-white/80">
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Selecciona Fecha y Hora
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Calendario */}
              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Selecciona una Fecha
                </h4>
                <div className="grid grid-cols-7 gap-2 text-center">
                  {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
                    <div key={day} className="text-white/60 text-sm font-medium py-2">
                      {day}
                    </div>
                  ))}
                  {generateCalendar().map((day, index) => (
                    <div key={index} className="aspect-square">
                      {day && (
                        <button
                          onClick={() => setSelectedDate(day.date)}
                          disabled={day.isPast}
                          className={`w-full h-full rounded-lg text-sm transition-all duration-200 ${
                            day.isPast
                              ? 'text-white/30 cursor-not-allowed'
                              : day.isSelected
                              ? 'bg-emerald-500 text-white'
                              : day.isToday
                              ? 'bg-amber-500 text-white'
                              : 'text-white hover:bg-white/20'
                          }`}
                        >
                          {day.day}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Horarios */}
              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Selecciona una Hora
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {horariosDisponibles.map((hora) => (
                    <button
                      key={hora}
                      onClick={() => setSelectedTime(hora)}
                      className={`py-3 px-4 rounded-lg text-center transition-all duration-200 ${
                        selectedTime === hora
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {hora}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Selecciona el Espacio
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {espaciosDisponibles.map((espacio) => (
                <div
                  key={espacio.id}
                  onClick={() => setSelectedSpace(espacio.id)}
                  className={`rounded-xl border-2 cursor-pointer transition-all duration-300 overflow-hidden ${
                    selectedSpace === espacio.id
                      ? 'border-emerald-500 bg-emerald-500/20'
                      : 'border-white/30 bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <img
                    src={espacio.imagen}
                    alt={espacio.nombre}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h4 className="text-lg font-semibold text-white mb-2">{espacio.nombre}</h4>
                    <p className="text-white/80 text-sm mb-3">{espacio.descripcion}</p>
                    <div className="flex items-center gap-4 text-emerald-300">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {espacio.capacidad} personas
                      </span>
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Disponible
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/10 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-4">Tamaño del Grupo</h4>
              <div className="flex items-center gap-4">
                <Users className="w-5 h-5 text-emerald-400" />
                <input
                  type="number"
                  min="1"
                  max="25"
                  value={groupSize}
                  onChange={(e) => setGroupSize(parseInt(e.target.value))}
                  className="bg-white/10 text-white px-4 py-2 rounded-lg border border-white/30 focus:border-emerald-500 focus:outline-none"
                />
                <span className="text-white/80">personas</span>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Información de Contacto
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-white mb-2">Nombre Completo *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => handleFormChange('nombre', e.target.value)}
                      className="w-full bg-white/10 text-white px-12 py-3 rounded-lg border border-white/30 focus:border-emerald-500 focus:outline-none"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white mb-2">Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      className="w-full bg-white/10 text-white px-12 py-3 rounded-lg border border-white/30 focus:border-emerald-500 focus:outline-none"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white mb-2">Teléfono</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                    <input
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) => handleFormChange('telefono', e.target.value)}
                      className="w-full bg-white/10 text-white px-12 py-3 rounded-lg border border-white/30 focus:border-emerald-500 focus:outline-none"
                      placeholder="+593 99 123 4567"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-white mb-2">Institución</label>
                  <input
                    type="text"
                    value={formData.institucion}
                    onChange={(e) => handleFormChange('institucion', e.target.value)}
                    className="w-full bg-white/10 text-white px-4 py-3 rounded-lg border border-white/30 focus:border-emerald-500 focus:outline-none"
                    placeholder="Universidad, colegio, empresa..."
                  />
                </div>

                <div>
                  <label className="block text-white mb-2">Observaciones</label>
                  <textarea
                    value={formData.observaciones}
                    onChange={(e) => handleFormChange('observaciones', e.target.value)}
                    rows={4}
                    className="w-full bg-white/10 text-white px-4 py-3 rounded-lg border border-white/30 focus:border-emerald-500 focus:outline-none resize-none"
                    placeholder="Necesidades especiales, preguntas, etc."
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white">¡Reserva Confirmada!</h3>
            <p className="text-white/80 text-lg">
              Hemos recibido tu solicitud de visita. Te contactaremos pronto para confirmar los detalles.
            </p>
            <div className="bg-white/10 rounded-xl p-6 max-w-md mx-auto">
              <h4 className="text-lg font-semibold text-white mb-4">Resumen de tu Reserva</h4>
              <div className="space-y-2 text-white/80">
                <p><strong>Fecha:</strong> {selectedDate}</p>
                <p><strong>Hora:</strong> {selectedTime}</p>
                <p><strong>Tipo:</strong> {tiposVisita.find(t => t.id === visitType)?.nombre}</p>
                <p><strong>Grupo:</strong> {groupSize} personas</p>
                <p><strong>Contacto:</strong> {formData.nombre}</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      id="planificador"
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
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 via-transparent to-blue-900/30"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full shadow-2xl">
              <CalendarDays className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            <span className="bg-gradient-to-r from-emerald-100 to-blue-100 bg-clip-text text-transparent">
              Planifica tu Visita
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
            Reserva tu visita a EcoLearning y descubre cómo el futuro de la educación se fusiona con la naturaleza
          </p>
        </div>

        {/* Indicador de progreso */}
        {currentStep < 5 && (
          <div className="mb-12">
            <div className="flex justify-center items-center gap-4 mb-6">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step <= currentStep 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-white/20 text-white/60'
                  }`}>
                    {step}
                  </div>
                  {step < 4 && (
                    <div className={`w-16 h-1 mx-2 ${
                      step < currentStep ? 'bg-emerald-500' : 'bg-white/20'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-8 text-sm text-white/80">
              <span className={currentStep === 1 ? 'text-emerald-300 font-semibold' : ''}>Tipo de Visita</span>
              <span className={currentStep === 2 ? 'text-emerald-300 font-semibold' : ''}>Fecha y Hora</span>
              <span className={currentStep === 3 ? 'text-emerald-300 font-semibold' : ''}>Espacio</span>
              <span className={currentStep === 4 ? 'text-emerald-300 font-semibold' : ''}>Contacto</span>
            </div>
          </div>
        )}

        {/* Contenido del paso */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 mb-8">
          {renderStepContent()}
        </div>

        {/* Botones de navegación */}
        {currentStep < 5 && (
          <div className="flex justify-between items-center">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                currentStep === 1 
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              Anterior
            </button>

            <div className="text-white/60">
              Paso {currentStep} de 4
            </div>

            {currentStep < 4 ? (
              <button
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && !visitType) ||
                  (currentStep === 2 && (!selectedDate || !selectedTime)) ||
                  (currentStep === 3 && !selectedSpace)
                }
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  (currentStep === 1 && !visitType) ||
                  (currentStep === 2 && (!selectedDate || !selectedTime)) ||
                  (currentStep === 3 && !selectedSpace)
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-emerald-600 text-white hover:bg-emerald-500'
                }`}
              >
                Siguiente
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!formData.nombre || !formData.email}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  !formData.nombre || !formData.email
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-emerald-600 text-white hover:bg-emerald-500'
                }`}
              >
                Confirmar Reserva
              </button>
            )}
          </div>
        )}

        {/* Botón de navegación final */}
        {currentStep === 5 && (
          <div className="text-center">
            <button
              onClick={() => onNavigate('hero')}
              className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-full hover:from-emerald-500 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
            >
              <MapPin className="w-5 h-5 inline mr-2" />
              Volver al Inicio
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PlanificadorVisitas;
