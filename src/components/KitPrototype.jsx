import React, { useState } from 'react';
import {
  Palette,
  Hash,
  Sparkles,
  RotateCw,
  MessageCircle,
  Shield,
  Tag,
  SlidersHorizontal,
} from 'lucide-react';

const coloresDisponibles = [
  { nombre: 'Bordó LEFA', hex: '#6b1d2f', textHex: '#ffffff' },
  { nombre: 'Negro', hex: '#111827', textHex: '#ffffff' },
  { nombre: 'Azul Rey', hex: '#1d4ed8', textHex: '#ffffff' },
  { nombre: 'Blanco', hex: '#f8fafc', textHex: '#111827' },
  { nombre: 'Rojo', hex: '#dc2626', textHex: '#ffffff' },
  { nombre: 'Verde', hex: '#15803d', textHex: '#ffffff' },
  { nombre: 'Amarillo', hex: '#eab308', textHex: '#111827' },
  { nombre: 'Violeta', hex: '#7e22ce', textHex: '#ffffff' },
];

export default function KitPrototype() {
  const [vista, setVista] = useState('frente'); // 'frente' | 'espalda'
  const [colorCamiseta, setColorCamiseta] = useState('#6b1d2f');
  const [colorDetalle, setColorDetalle] = useState('#ffffff');
  const [colorShort, setColorShort] = useState('#111827');
  const [numero, setNumero] = useState('10');
  const [nombreJugador, setNombreJugador] = useState('PLANTEL');

  // Agregados del conjunto
  const [conEscudo, setConEscudo] = useState(true);
  const [conSponsor, setConSponsor] = useState(true);
  const [conVivosLaterales, setConVivosLaterales] = useState(true);
  const [conNumeroPecho, setConNumeroPecho] = useState(false);

  const nombreColor = (hex) =>
    coloresDisponibles.find((c) => c.hex.toLowerCase() === hex.toLowerCase())?.nombre || hex;

  const armarResumenWhatsApp = () => {
    const agregados = [
      conEscudo ? 'Escudo' : null,
      conSponsor ? 'Sponsor frente' : null,
      conVivosLaterales ? 'Vivos laterales' : null,
      conNumeroPecho ? 'Número en pecho' : null,
    ]
      .filter(Boolean)
      .join(', ');

    const texto =
      `Hola LEFA! Armé este prototipo de conjunto en la web:\n\n` +
      `👕 *Color camiseta:* ${nombreColor(colorCamiseta)}\n` +
      `🎨 *Color detalles / vivos:* ${nombreColor(colorDetalle)}\n` +
      `🩳 *Color short:* ${nombreColor(colorShort)}\n` +
      `🔢 *Número de ejemplo:* #${numero || 'S/N'}\n` +
      `🏷️ *Nombre / etiqueta:* ${nombreJugador || 'Sin nombre'}\n` +
      `✨ *Agregados:* ${agregados || 'Básico'}\n\n` +
      `¿Podemos cotizar algo así para mi equipo?`;

    return `https://wa.me/5493543609577?text=${encodeURIComponent(texto)}`;
  };

  return (
    <section id="prototipo" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase px-3 py-1 rounded bg-gray-900 text-blue-400">
            Prototipo Interactivo
          </span>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-gray-900 mt-3 mb-3">
            Probá tu Conjunto Antes de Pedir
          </h2>
          <p className="text-gray-600 text-sm">
            Combiná colores, revisá frente y espalda, probá el número y mandale la idea directa a LEFA.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* VISOR DEL CONJUNTO (IZQUIERDA) */}
          <div className="lg:col-span-6 bg-gray-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-800 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Vista: <strong className="text-white">{vista === 'frente' ? 'Frente' : 'Espalda'}</strong>
              </span>

              <div className="flex items-center gap-2 bg-gray-900 p-1 rounded-xl border border-gray-800">
                <button
                  type="button"
                  onClick={() => setVista('frente')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
                    vista === 'frente'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Frente
                </button>
                <button
                  type="button"
                  onClick={() => setVista('espalda')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
                    vista === 'espalda'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Espalda
                </button>
              </div>
            </div>

            {/* Ilustración Vectorial del Conjunto (Camiseta + Short) */}
            <div className="w-full max-w-sm py-4 flex flex-col items-center select-none">
              <svg
                viewBox="0 0 320 390"
                className="w-full h-auto drop-shadow-2xl"
                role="img"
                aria-label="Prototipo de camiseta y short LEFA"
              >
                {/* CAMISETA */}
                <g>
                  {/* Mangas */}
                  <path
                    d="M82 52 L28 96 L56 128 L92 98 Z"
                    fill={colorCamiseta}
                    stroke={colorDetalle}
                    strokeWidth="2.5"
                  />
                  <path
                    d="M238 52 L292 96 L264 128 L228 98 Z"
                    fill={colorCamiseta}
                    stroke={colorDetalle}
                    strokeWidth="2.5"
                  />
                  {/* Puños de manga */}
                  <path d="M28 96 L56 128 L47 137 L20 106 Z" fill={colorDetalle} />
                  <path d="M292 96 L264 128 L273 137 L300 106 Z" fill={colorDetalle} />

                  {/* Cuerpo de camiseta */}
                  <path
                    d="M92 48 Q160 72 228 48 L244 218 L76 218 Z"
                    fill={colorCamiseta}
                  />

                  {/* Cuello */}
                  <path
                    d="M122 50 Q160 78 198 50 Q188 66 160 70 Q132 66 122 50 Z"
                    fill={colorDetalle}
                  />

                  {/* Vivos laterales opcionales */}
                  {conVivosLaterales && (
                    <>
                      <line
                        x1="88"
                        y1="95"
                        x2="79"
                        y2="216"
                        stroke={colorDetalle}
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <line
                        x1="232"
                        y1="95"
                        x2="241"
                        y2="216"
                        stroke={colorDetalle}
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </>
                  )}

                  {/* FRENTE: Logo LEFA + Escudo + Sponsor */}
                  {vista === 'frente' && (
                    <>
                      <text
                        x="114"
                        y="104"
                        fill={colorDetalle}
                        fontSize="11"
                        fontWeight="900"
                        letterSpacing="1.5"
                      >
                        LEFA
                      </text>

                      {conEscudo && (
                        <g transform="translate(188, 86)">
                          <path
                            d="M14 0 L28 5 L26 20 Q14 31 14 31 Q14 31 2 20 L0 5 Z"
                            fill={colorDetalle}
                            fillOpacity="0.92"
                          />
                          <text
                            x="14"
                            y="17"
                            textAnchor="middle"
                            fill={colorCamiseta}
                            fontSize="8"
                            fontWeight="900"
                          >
                            CLUB
                          </text>
                        </g>
                      )}

                      {conNumeroPecho && (
                        <text
                          x="160"
                          y="132"
                          textAnchor="middle"
                          fill={colorDetalle}
                          fontSize="26"
                          fontWeight="900"
                        >
                          {numero || '10'}
                        </text>
                      )}

                      {conSponsor && (
                        <g transform="translate(105, 146)">
                          <rect
                            x="0"
                            y="0"
                            width="110"
                            height="28"
                            rx="6"
                            fill="rgba(0,0,0,0.25)"
                            stroke={colorDetalle}
                            strokeWidth="1.2"
                            strokeDasharray="3 2"
                          />
                          <text
                            x="55"
                            y="18"
                            textAnchor="middle"
                            fill={colorDetalle}
                            fontSize="10"
                            fontWeight="800"
                            letterSpacing="1.5"
                          >
                            TU SPONSOR
                          </text>
                        </g>
                      )}
                    </>
                  )}

                  {/* ESPALDA: Nombre + Número grande */}
                  {vista === 'espalda' && (
                    <>
                      <text
                        x="160"
                        y="98"
                        textAnchor="middle"
                        fill={colorDetalle}
                        fontSize="13"
                        fontWeight="800"
                        letterSpacing="2.5"
                      >
                        {(nombreJugador || 'JUGADOR').toUpperCase().slice(0, 12)}
                      </text>
                      <text
                        x="160"
                        y="162"
                        textAnchor="middle"
                        fill={colorDetalle}
                        fontSize="58"
                        fontWeight="900"
                      >
                        {numero || '10'}
                      </text>
                    </>
                  )}
                </g>

                {/* SHORT */}
                <g transform="translate(0, 228)">
                  {/* Cintura */}
                  <rect
                    x="86"
                    y="0"
                    width="148"
                    height="22"
                    rx="5"
                    fill={colorShort}
                    stroke={colorDetalle}
                    strokeWidth="2"
                  />
                  {/* Pierna izquierda */}
                  <path
                    d="M86 22 L156 22 L152 132 L72 132 Z"
                    fill={colorShort}
                  />
                  {/* Pierna derecha */}
                  <path
                    d="M164 22 L234 22 L248 132 L168 132 Z"
                    fill={colorShort}
                  />

                  {conVivosLaterales && (
                    <>
                      <line
                        x1="88"
                        y1="24"
                        x2="75"
                        y2="128"
                        stroke={colorDetalle}
                        strokeWidth="5"
                      />
                      <line
                        x1="232"
                        y1="24"
                        x2="245"
                        y2="128"
                        stroke={colorDetalle}
                        strokeWidth="5"
                      />
                    </>
                  )}

                  {/* Número en pierna derecha */}
                  <text
                    x="205"
                    y="92"
                    textAnchor="middle"
                    fill={colorDetalle}
                    fontSize="22"
                    fontWeight="900"
                  >
                    {numero || '10'}
                  </text>
                </g>
              </svg>

              <button
                type="button"
                onClick={() => setVista(vista === 'frente' ? 'espalda' : 'frente')}
                className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5 text-blue-400" />
                <span>Girar a {vista === 'frente' ? 'Espalda' : 'Frente'}</span>
              </button>
            </div>
          </div>

          {/* CONTROLES DEL PROTOTIPO (DERECHA) */}
          <div className="lg:col-span-6 bg-gray-50 rounded-3xl p-6 sm:p-8 border border-gray-200 space-y-6">
            {/* Colores */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gray-900 font-bold text-sm uppercase">
                <Palette className="w-4 h-4 text-blue-600" />
                <h3>1. Colores del Conjunto</h3>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                  Camiseta ({nombreColor(colorCamiseta)})
                </label>
                <div className="flex flex-wrap gap-2">
                  {coloresDisponibles.map((c) => (
                    <button
                      key={`cam-${c.hex}`}
                      type="button"
                      onClick={() => setColorCamiseta(c.hex)}
                      title={c.nombre}
                      style={{ backgroundColor: c.hex }}
                      className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                        colorCamiseta.toLowerCase() === c.hex.toLowerCase()
                          ? 'border-blue-600 scale-110 ring-2 ring-blue-300'
                          : 'border-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                    Detalles / Vivos ({nombreColor(colorDetalle)})
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {coloresDisponibles.map((c) => (
                      <button
                        key={`det-${c.hex}`}
                        type="button"
                        onClick={() => setColorDetalle(c.hex)}
                        title={c.nombre}
                        style={{ backgroundColor: c.hex }}
                        className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                          colorDetalle.toLowerCase() === c.hex.toLowerCase()
                            ? 'border-blue-600 scale-110 ring-2 ring-blue-300'
                            : 'border-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                    Short ({nombreColor(colorShort)})
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {coloresDisponibles.map((c) => (
                      <button
                        key={`sho-${c.hex}`}
                        type="button"
                        onClick={() => setColorShort(c.hex)}
                        title={c.nombre}
                        style={{ backgroundColor: c.hex }}
                        className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                          colorShort.toLowerCase() === c.hex.toLowerCase()
                            ? 'border-blue-600 scale-110 ring-2 ring-blue-300'
                            : 'border-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Número y Nombre */}
            <div className="pt-4 border-t border-gray-200 space-y-4">
              <div className="flex items-center gap-2 text-gray-900 font-bold text-sm uppercase">
                <Hash className="w-4 h-4 text-blue-600" />
                <h3>2. Número y Texto</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                    Número de prueba
                  </label>
                  <input
                    type="text"
                    maxLength={3}
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    placeholder="10"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-bold focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                    Nombre en espalda
                  </label>
                  <input
                    type="text"
                    maxLength={12}
                    value={nombreJugador}
                    onChange={(e) => setNombreJugador(e.target.value)}
                    placeholder="PLANTEL"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>
            </div>

            {/* Agregados */}
            <div className="pt-4 border-t border-gray-200 space-y-3">
              <div className="flex items-center gap-2 text-gray-900 font-bold text-sm uppercase">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                <h3>3. Agregados del Conjunto</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setConEscudo(!conEscudo)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                    conEscudo
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Shield className="w-4 h-4" /> Escudo del club
                  </span>
                  <span>{conEscudo ? 'Sí' : 'No'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConSponsor(!conSponsor)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                    conSponsor
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Tag className="w-4 h-4" /> Sponsor frente
                  </span>
                  <span>{conSponsor ? 'Sí' : 'No'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConVivosLaterales(!conVivosLaterales)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                    conVivosLaterales
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Vivos laterales
                  </span>
                  <span>{conVivosLaterales ? 'Sí' : 'No'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConNumeroPecho(!conNumeroPecho)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                    conNumeroPecho
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Hash className="w-4 h-4" /> Número en pecho
                  </span>
                  <span>{conNumeroPecho ? 'Sí' : 'No'}</span>
                </button>
              </div>
            </div>

            {/* Enviar prototipo a WhatsApp */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={armarResumenWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold text-xs uppercase px-6 py-4 rounded-xl shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Mandar este Prototipo por WhatsApp</span>
              </a>
              <a
                href="#presupuesto"
                className="flex items-center justify-center bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs uppercase px-5 py-4 rounded-xl transition-colors"
              >
                Ir al Presupuesto
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}