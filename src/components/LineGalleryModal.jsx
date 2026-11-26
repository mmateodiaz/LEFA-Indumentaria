import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Images } from 'lucide-react';

export default function LineGalleryModal({ item, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [item]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === 0 ? item.galeria.length - 1 : prev - 1));
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === item.galeria.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const fotos = item.galeria && item.galeria.length > 0 ? item.galeria : [item.imagen];
  const fotoActual = fotos[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? fotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === fotos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-gray-950/85 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-gray-900 text-white border border-white/15 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl"
      >
        {/* Cabecera de la galería */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-blue-400">
              {item.badge}
            </span>
            <h3 className="text-xl font-black uppercase tracking-tight">
              {item.titulo}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Cerrar galería"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visor de foto con flechas */}
        <div className="relative bg-black flex items-center justify-center min-h-[340px] sm:min-h-[460px] select-none">
          <img
            src={fotoActual}
            alt={`${item.titulo} - foto ${activeIndex + 1}`}
            className="max-h-[460px] w-full object-contain"
          />

          {fotos.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-gray-950/70 hover:bg-gray-950 text-white p-3 rounded-full border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                aria-label="Siguiente foto"
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-gray-950/70 hover:bg-gray-950 text-white p-3 rounded-full border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="absolute bottom-3 right-3 bg-gray-950/80 text-xs font-mono px-3 py-1 rounded-full border border-white/10">
            {activeIndex + 1} / {fotos.length}
          </div>
        </div>

        {/* Pie con miniaturas y acción */}
        <div className="px-6 py-4 bg-gray-950/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1">
            {fotos.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                onClick={() => setActiveIndex(idx)}
                className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                  idx === activeIndex
                    ? 'border-blue-500 scale-105'
                    : 'border-transparent opacity-55 hover:opacity-90'
                }`}
              >
                <img
                  src={src}
                  alt={`Miniatura ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-gray-400">
              <Images className="w-4 h-4 text-blue-400" />
              Galería {item.titulo}
            </span>
            <a
              href="#presupuesto"
              onClick={onClose}
              className="w-full sm:w-auto text-center bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase px-5 py-3 rounded-xl transition-colors"
            >
              Pedir Presupuesto
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}