import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowToOrder from './components/HowToOrder';
import BudgetWizard from './components/BudgetWizard';
import Footer from './components/Footer';
import ScrollAnimation from './components/ScrollAnimation';
import LineGalleryModal from './components/LineGalleryModal';
import { ExternalLink, Images } from 'lucide-react';
import KitPrototype from './components/KitPrototype';


const prendas = [
  {
    badge: 'Línea Oficial',
    titulo: 'Juegos de fútbol',
    descripcion: 'Camisetas y shorts personalizados con los colores y escudos de tu institución.',
    imagen: '/EquipoFutbol.png',
    alt: 'Juegos de fútbol',
    direction: 'left',
    // Sumá acá las demás fotos de juegos de fútbol cuando te las pase el dueño: ['/EquipoFutbol.png', '/futbol-2.png']
    galeria: ['/EquipoFutbol.png'],
  },
  {
    badge: 'Térmicos y Abrigo',
    titulo: 'Equipos de invierno',
    descripcion: 'Buzos, camperas y conjuntos térmicos afrizados para proteger al plantel en los días fríos.',
    imagen: '/EquipoInvierno.png',
    alt: 'Equipos de invierno',
    direction: 'right',
    galeria: ['/EquipoInvierno.png'],
  },
  {
    badge: 'Staff y Dirigentes',
    titulo: 'Ropa institucional',
    descripcion: 'Chombas y prendas formales para cuerpo técnico, dirigentes y presentación.',
    imagen: '/RopaInstitucional.png',
    alt: 'Ropa institucional',
    direction: 'left',
    galeria: ['/RopaInstitucional.png'],
  },
  {
    badge: 'Casual y Relax',
    titulo: 'Equipos de 3er tiempo',
    descripcion: 'Indumentaria cómoda y casual diseñada especialmente para momentos fuera de la cancha.',
    imagen: '/TercerTiempo.png',
    alt: 'Equipos de 3er tiempo',
    direction: 'right',
    galeria: ['/TercerTiempo.png'],
  },
];

export default function App() {
  const [selectedLine, setSelectedLine] = useState(null);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-600 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />

        {/* Sección Quiénes Somos y las 4 Prendas */}
        <section id="quienes-somos" className="py-24 bg-white overflow-x-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Texto institucional */}
            <ScrollAnimation>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">Sobre LEFA</span>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-gray-900 mt-1 mb-6">
                  Pasión y tecnología textil en cada prenda
                </h2>
                <p className="text-gray-600 text-base mb-4 leading-relaxed">
                  En <strong className="font-bold text-gray-900">LEFA Indumentaria</strong> nos especializamos en diseñar y fabricar indumentaria deportiva de alta gama para clubes, torneos y planteles que buscan diferenciarse.
                </p>
                <p className="text-gray-600 text-base mb-8 leading-relaxed">
                  Utilizamos telas con tecnología de rápida evaporación, costuras reforzadas y sublimación digital de máxima definición para que los colores y escudos perduren intactos temporada tras temporada.
                </p>
                <div>
                  <a 
                    href="https://www.instagram.com/lefaindumentaria" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xs uppercase px-6 py-3.5 rounded-xl shadow-md hover:opacity-95 transition-opacity"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Ver Trabajos en Instagram</span>
                  </a>
                </div>
              </div>
            </ScrollAnimation>

            {/* Los 4 Grandes Cuadros abriendo su galería */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-gray-100">
              {prendas.map((prenda, index) => (
                <ScrollAnimation
                  key={prenda.titulo}
                  delay={index * 220}
                  direction={prenda.direction}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedLine(prenda)}
                    className="group relative h-96 w-full text-left rounded-3xl overflow-hidden shadow-lg flex flex-col justify-end p-6 border border-white/10 transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
                  >
                    <div className="absolute inset-0 z-0">
                      <img 
                        src={prenda.imagen} 
                        alt={prenda.alt} 
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent"></div>
                    </div>
                    <div className="relative z-10">
                      <span className="bg-blue-600 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-md mb-2 inline-block">
                        {prenda.badge}
                      </span>
                      <h3 className="text-xl font-black text-white uppercase mb-2">{prenda.titulo}</h3>
                      <p className="text-gray-300 text-xs leading-relaxed mb-4">
                        {prenda.descripcion}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 group-hover:underline">
                        <Images className="w-3.5 h-3.5" />
                        <span>Ver galería &rarr;</span>
                      </span>
                    </div>
                  </button>
                </ScrollAnimation>
              ))}
            </div>

          </div>
        </section>

        {/* Sección Como Hacer tu Pedido */}
        <ScrollAnimation>
          <HowToOrder />
        </ScrollAnimation>

        {/* Prototipo Interactivo de Conjunto */}
        <ScrollAnimation>
          <KitPrototype />
        </ScrollAnimation>

        {/* Simulador de Presupuesto */}
        <ScrollAnimation>
          <BudgetWizard />
        </ScrollAnimation>
      </main>

      <Footer />

      {/* Modal de Galería por Línea */}
      <LineGalleryModal
        item={selectedLine}
        onClose={() => setSelectedLine(null)}
      />
    </div>
  );
}