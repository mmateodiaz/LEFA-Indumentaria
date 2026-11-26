import React, { useState } from 'react';
import {
  User,
  Shield,
  Shirt,
  Send,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Users,
  Building2,
  Calendar,
} from 'lucide-react';

const cantidadesPorPerfil = {
  'Equipo / Plantel': [
    '10 a 15 jugadores',
    '15 a 25 jugadores',
    '25 a 40 jugadores',
  ],
  'Club / Institución': [
    '30 a 60 prendas (varias categorías)',
    '60 a 120 prendas',
    'Más de 120 prendas',
  ],
};

export default function BudgetWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    perfilPedido: 'Equipo / Plantel',
    nombreEquipo: '',
    subcategoria: 'Equipo amateur / Torneo',
    cantidadPersonas: '15 a 25 jugadores',
    tipoIndumentaria: 'Juegos de fútbol (Camisetas, Shorts, Medias)',
    fechaObjetivo: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectPerfil = (perfil) => {
    const esClub = perfil === 'Club / Institución';
    setFormData({
      ...formData,
      perfilPedido: perfil,
      subcategoria: esClub ? 'Club deportivo' : 'Equipo amateur / Torneo',
      cantidadPersonas: cantidadesPorPerfil[perfil][0],
    });
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    const fechaTexto = formData.fechaObjetivo.trim()
      ? formData.fechaObjetivo.trim()
      : 'A coordinar';

    const mensaje =
      `Hola LEFA! Quiero pedir un presupuesto:\n\n` +
      `👤 *Contacto:* ${formData.nombre} ${formData.apellido}\n` +
      `📧 *Email:* ${formData.email}\n` +
      `🏷️ *Tipo de pedido:* ${formData.perfilPedido} (${formData.subcategoria})\n` +
      `🛡️ *Nombre:* ${formData.nombreEquipo}\n` +
      `👥 *Cantidad aprox:* ${formData.cantidadPersonas}\n` +
      `👕 *Indumentaria:* ${formData.tipoIndumentaria}\n` +
      `📅 *Fecha / Torneo objetivo:* ${fechaTexto}\n\n` +
      `¿Me pasan info de diseños y precios?`;

    const url = `https://wa.me/5493543609577?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="presupuesto" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">
            Cotizador Online
          </span>
          <h2 className="text-3xl font-black tracking-tight text-gray-900 uppercase mt-1 mb-4">
            Armá tu Pedido en 3 Pasos
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto">
            Completá los datos de tu equipo o club y te abrimos WhatsApp con el mensaje listo para cotizar.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10">
          {/* Indicador de Pasos */}
          <div className="flex items-center justify-between mb-10 relative">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-100 z-0"></div>

            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full font-bold text-xs transition-colors ${
                  step >= num ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {num}
              </div>
            ))}
          </div>

          {/* PASO 1: Datos de contacto */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-gray-100 text-gray-900 font-bold">
                <User className="w-5 h-5 text-blue-600" />
                <h3>Paso 1: Tus Datos de Contacto</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                    Nombre:
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    required
                    value={formData.nombre}
                    onChange={handleChange}
                    placeholder="Ej: Mateo"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                    Apellido:
                  </label>
                  <input
                    type="text"
                    name="apellido"
                    required
                    value={formData.apellido}
                    onChange={handleChange}
                    placeholder="Ej: Díaz"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                  Correo Electrónico:
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tucorreo@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase px-8 py-4 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  <span>Siguiente</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* PASO 2: Equipo / Plantel vs Club / Institución */}
          {step === 2 && (
            <form onSubmit={handleNext} className="space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-gray-100 text-gray-900 font-bold">
                <Shield className="w-5 h-5 text-blue-600" />
                <h3>Paso 2: ¿Para quién es la indumentaria?</h3>
              </div>

              {/* Selector visual entre Equipo/Plantel y Club/Institución */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleSelectPerfil('Equipo / Plantel')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    formData.perfilPedido === 'Equipo / Plantel'
                      ? 'border-blue-600 bg-blue-50/60 shadow-sm'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        formData.perfilPedido === 'Equipo / Plantel'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <Users className="w-4 h-4" />
                    </div>
                    <span className="font-black text-sm text-gray-900 uppercase">
                      Equipo / Plantel
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Para un equipo de torneo, fútbol 7/11 o grupo que arma su juego completo.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPerfil('Club / Institución')}
                  className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    formData.perfilPedido === 'Club / Institución'
                      ? 'border-blue-600 bg-blue-50/60 shadow-sm'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        formData.perfilPedido === 'Club / Institución'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                    </div>
                    <span className="font-black text-sm text-gray-900 uppercase">
                      Club / Institución
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Para clubes con varias categorías, escuelitas, complejos deportivos o gimnasios.
                  </p>
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                  {formData.perfilPedido === 'Club / Institución'
                    ? 'Nombre del Club o Institución:'
                    : 'Nombre del Equipo:'}
                </label>
                <input
                  type="text"
                  name="nombreEquipo"
                  required
                  value={formData.nombreEquipo}
                  onChange={handleChange}
                  placeholder={
                    formData.perfilPedido === 'Club / Institución'
                      ? 'Ej: Club Atlético Villa Allende / Complejo Norte'
                      : 'Ej: La Banda FC'
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                    Detalle:
                  </label>
                  {formData.perfilPedido === 'Equipo / Plantel' ? (
                    <select
                      name="subcategoria"
                      value={formData.subcategoria}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600 bg-white"
                    >
                      <option value="Equipo amateur / Torneo">Equipo amateur / Torneo</option>
                      <option value="Equipo empresarial / Grupo">Equipo empresarial / Grupo</option>
                      <option value="Plantel único de club">Plantel único de club</option>
                    </select>
                  ) : (
                    <select
                      name="subcategoria"
                      value={formData.subcategoria}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600 bg-white"
                    >
                      <option value="Club deportivo">Club deportivo</option>
                      <option value="Escuela de fútbol / Inferiores">Escuela de fútbol / Inferiores</option>
                      <option value="Complejo deportivo">Complejo deportivo</option>
                      <option value="Gimnasio / Centro de entrenamiento">Gimnasio / Centro de entrenamiento</option>
                    </select>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                    Cantidad Aproximada:
                  </label>
                  <select
                    name="cantidadPersonas"
                    value={formData.cantidadPersonas}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600 bg-white"
                  >
                    {cantidadesPorPerfil[formData.perfilPedido].map((opcion) => (
                      <option key={opcion} value={opcion}>
                        {opcion}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs uppercase px-6 py-4 rounded-xl transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Volver</span>
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase px-8 py-4 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  <span>Siguiente</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* PASO 3: Indumentaria y Fecha / Torneo Objetivo */}
          {step === 3 && (
            <form onSubmit={handleSubmitWhatsApp} className="space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-gray-100 text-gray-900 font-bold">
                <Shirt className="w-5 h-5 text-blue-600" />
                <h3>Paso 3: Indumentaria y Fecha Objetivo</h3>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                  ¿Qué línea están buscando?
                </label>
                <select
                  name="tipoIndumentaria"
                  value={formData.tipoIndumentaria}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600 bg-white font-medium"
                >
                  <option value="Juegos de fútbol (Camisetas, Shorts, Medias)">
                    Juegos de fútbol (Camisetas, Shorts, Medias)
                  </option>
                  <option value="Equipos de invierno (Buzos, camperas, conjuntos)">
                    Equipos de invierno (Buzos, camperas, conjuntos)
                  </option>
                  <option value="Ropa institucional (Chombas, staff, dirigentes)">
                    Ropa institucional (Chombas, staff, dirigentes)
                  </option>
                  <option value="Equipos de 3er tiempo">
                    Equipos de 3er tiempo
                  </option>
                  <option value="Pack completo (Varias líneas combinadas)">
                    Pack completo (Varias líneas combinadas)
                  </option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase text-gray-600 mb-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>Fecha o Torneo Objetivo:</span>
                </label>
                <input
                  type="text"
                  name="fechaObjetivo"
                  required
                  value={formData.fechaObjetivo}
                  onChange={handleChange}
                  placeholder="Ej: Arranca el torneo en mayo / Para dentro de 6 semanas / Próxima temporada"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
                />
                <p className="text-[11px] text-gray-500 mt-1.5">
                  Recordá que la demora habitual de confección es de 5 semanas aproximadamente desde la confirmación y seña.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-blue-900 leading-relaxed">
                  Al tocar enviar se abre WhatsApp con todos estos datos cargados para pasarte valores y empezar a bocetar el diseño.
                </p>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs uppercase px-6 py-4 rounded-xl transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Volver</span>
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold text-xs uppercase px-8 py-4 rounded-xl shadow-lg transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Presupuesto por WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}