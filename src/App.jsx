import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowToOrder from './components/HowToOrder';
import BudgetWizard from './components/BudgetWizard';
import Footer from './components/Footer';
import ScrollAnimation from './components/ScrollAnimation';
import { ExternalLink } from 'lucide-react';

const prendas = [
  {
    badge: 'Línea Oficial',
    titulo: 'Juegos de fútbol',
    descripcion: 'Camisetas y shorts personalizados con los colores y escudos de tu institución.',
    imagen: '/EquipoFutbol.png',
    alt: 'Juegos de fútbol',
    direction: 'left',
  },
  {
    badge: 'Térmicos y Abrigo',
    titulo: 'Equipos de invierno',
    descripcion: 'Buzos, camperas y conjuntos térmicos afrizados para proteger al plantel en los días fríos.',
    imagen: '/EquipoInvierno.png',
    alt: 'Equipos de invierno',
    direction: 'right',
  },
  {
    badge: 'Staff y Dirigentes',
    titulo: 'Ropa institucional',
    descripcion: 'Chombas y prendas formales para cuerpo técnico, dirigentes y presentación.',
    imagen: '/RopaInstitucional.png',
    alt: 'Ropa institucional',
    direction: 'left',
  },
  {
    badge: 'Casual y Relax',
    titulo: 'Equipos de 3er tiempo',
    descripcion: 'Indumentaria cómoda y casual diseñada especialmente para momentos fuera de la cancha.',
    imagen: '/TercerTiempo.png',
    alt: 'Equipos de 3er tiempo',
    direction: 'right',
  },
];

export default function App() {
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

            {/* Los 4 Grandes Cuadros entrando desde los costados */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-gray-100">
              {prendas.map((prenda, index) => (
                <ScrollAnimation
                  key={prenda.titulo}
                  delay={index * 220}
                  direction={prenda.direction}
                >
                  <a 
                    href="#presupuesto"
                    className="group relative h-96 rounded-3xl overflow-hidden shadow-lg flex flex-col justify-end p-6 border border-white/10 transition-transform duration-300 hover:-translate-y-2"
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
                      <span className="text-xs font-bold text-blue-400 group-hover:underline">
                        Pedir Presupuesto &rarr;
                      </span>
                    </div>
                  </a>
                </ScrollAnimation>
              ))}
            </div>

          </div>
        </section>

        {/* Sección Como Hacer tu Pedido */}
        <ScrollAnimation>
          <HowToOrder />
        </ScrollAnimation>

        {/* Simulador de Presupuesto */}
        <ScrollAnimation>
          <BudgetWizard />
        </ScrollAnimation>
      </main>

      <Footer />
    </div>
  );
}