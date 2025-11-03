import React, { useState, useEffect } from "react";
import Navbar from "./components/ui/navbar";
import imagen from "/casa.jpg";
import { Parallax } from 'react-parallax';
import {AppleCardsCarouselDemo} from "./components/features/carouselapple";
import Footer from "./components/ui/footer";
import logo from '/logoAbreviado.png';


// Hook personalizado para detectar scroll optimizado
const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 64; // Altura del navbar fijo
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollY, scrollToSection };
};

function App() {
  const { scrollY, scrollToSection } = useScrollPosition();

  // Calcula el offset del texto basado en el scroll
  const textOffset = scrollY * 0.15; // Ajusta este valor para cambiar la velocidad
  const textOpacity = Math.max(0, 1 - scrollY / 600); // El texto se desvanece después de 600px de scroll

  return (
    <div style={{ backgroundColor: '#121418' }}>
      {/* Navbar Fijo */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar scrollToSection={scrollToSection} />
      </div>

      {/* Primer Parallax */}
      <Parallax
        blur={1}
        bgImage={imagen}
        bgImageAlt="Casa parallax background"
        strength={-100}
        className="min-h-screen relative"
      >
        <div
          className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 text-center absolute inset-0 text-white"
          style={{
            transform: `translateY(-${textOffset}px)`,
            opacity: textOpacity,
          }}
        >
          <div id="nosotros" className="w-full max-w-lg mx-auto mb-8">
            <img src={logo} alt="Logo" className="h-32 sm:h-40 md:h-48 lg:h-56 xl:h-64 w-auto mx-auto" />       
          </div>
          <div className="w-full max-w-4xl mx-auto">
            <h1 className="font-Montserrat-semi-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center px-4 leading-tight" style={{ color: '#f5f4f0' }}>
              Cada trazo refleja una visión; cada proyecto, una firma de excelencia
            </h1>
          </div>
        </div>
      </Parallax>

      {/* Contenido adicional */}
      <div id="proyectos" className="min-h-screen p-4 sm:p-6 lg:p-8 relative overflow-hidden" style={{ backgroundColor: '#121418' }}>
        <div
          className="max-w-6xl mx-auto"
          style={{
            transform: `translateY(${Math.max(0, (scrollY - 500) * -0.3)}px)`,
            opacity: Math.min(1, Math.max(0, (scrollY - 300) / 200)),
          }}
        >
          <div className="flex flex-col items-center mt-4 sm:mt-6 lg:mt-8 space-y-4 sm:space-y-6 lg:space-y-8">
            <AppleCardsCarouselDemo />
          </div>
        </div>
      </div>

      {/* Sección Servicios (opcional) */}
      <div id="servicios" className="min-h-screen p-4 sm:p-6 lg:p-8 relative overflow-hidden" style={{ backgroundColor: '#121418' }}>
        <div
          className="max-w-6xl mx-auto"
          style={{
            transform: `translateY(${Math.max(0, (scrollY - 1000) * -0.2)}px)`,
            opacity: Math.min(1, Math.max(0, (scrollY - 800) / 200)),
          }}
        >
          <div className="flex flex-col items-center mt-4 sm:mt-6 lg:mt-8 space-y-6 sm:space-y-8 lg:space-y-12">
            <div className="text-center mb-8 sm:mb-12">
              <h1 className="font-Montserrat-semi-bold text-3xl sm:text-4xl lg:text-5xl text-center px-4 mb-4" style={{ color: '#f5f4f0' }}>
                Servicios
              </h1>
              <div className="w-24 h-1 bg-[#b89563] mx-auto rounded-full mb-6"></div>
              <p className="text-[#f5f4f0] text-sm sm:text-base lg:text-lg px-4 max-w-3xl mx-auto opacity-80 leading-relaxed">
                Ofrecemos soluciones arquitectónicas integrales que combinan diseño de autor, construcción de precisión y acabados de lujo para crear espacios únicos y atemporales
              </p>
            </div>
            {/* Servicios profesionales */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 w-full px-4">
              <div className="bg-[#2a2f36] p-6 lg:p-8 rounded-xl text-center hover:bg-[#323840] transition-colors duration-300 border border-[#3a4048]">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[#b89563] rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">🏗️</span>
                  </div>
                  <h3 className="text-[#b89563] text-xl lg:text-2xl font-semibold mb-4 leading-tight">Diseño & Construcción de Alto Nivel</h3>
                </div>
                <p className="text-[#f5f4f0] text-sm lg:text-base leading-relaxed text-left">
                  Creamos espacios donde la arquitectura se convierte en una expresión de distinción. Cada proyecto refleja una visión personalizada de lujo, funcionalidad y perfección estética. Desde el concepto inicial hasta la entrega final, combinamos diseño arquitectónico de autor, materiales exclusivos y ejecución impecable para dar vida a proyectos que trascienden el tiempo y elevan el estilo de vida de quienes los habitan.
                </p>
              </div>
              
              <div className="bg-[#2a2f36] p-6 lg:p-8 rounded-xl text-center hover:bg-[#323840] transition-colors duration-300 border border-[#3a4048]">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[#b89563] rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">🏛️</span>
                  </div>
                  <h3 className="text-[#b89563] text-xl lg:text-2xl font-semibold mb-4 leading-tight">Arquitectura de Prestigio</h3>
                </div>
                <p className="text-[#f5f4f0] text-sm lg:text-base leading-relaxed text-left">
                  Diseñamos y construimos obras que comunican poder, elegancia y carácter. Nuestro enfoque combina la precisión técnica con una sensibilidad estética única, garantizando resultados de alto impacto visual y estructural. En cada vivienda, local o edificio exclusivo, plasmamos un sello de excelencia donde el detalle, la innovación y la armonía se fusionan para crear verdaderas experiencias arquitectónicas.
                </p>
              </div>
              
              <div className="bg-[#2a2f36] p-6 lg:p-8 rounded-xl text-center hover:bg-[#323840] transition-colors duration-300 border border-[#3a4048]">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[#b89563] rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">✨</span>
                  </div>
                  <h3 className="text-[#b89563] text-xl lg:text-2xl font-semibold mb-4 leading-tight">Espacios con Identidad y Grandeza</h3>
                </div>
                <p className="text-[#f5f4f0] text-sm lg:text-base leading-relaxed text-left">
                  Más que estructuras, creamos símbolos de sofisticación. Nuestra firma se especializa en el desarrollo integral de proyectos de lujo, fusionando diseño contemporáneo, ingeniería de precisión y acabados premium. Cada proyecto es concebido con la visión de transformar el entorno, inspirar emociones y proyectar la esencia de quienes confían en nosotros para materializar su visión de grandeza.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Segundo Parallax */}
      <Parallax
        blur={1}
        bgImage={imagen}
        bgImageAlt="Casa parallax background"
        strength={-100}
        className="min-h-screen relative"
      >
        <div id="contacto" className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 text-center absolute inset-0 text-white">
          <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
            <div className="space-y-4 sm:space-y-6">
              <h1 className="font-Montserrat-semi-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                ESTO ES ELEMENT
              </h1>
              <div className="w-32 h-1 bg-[#b89563] mx-auto rounded-full"></div>
              <p className="font-Montserrat-semi-bold text-lg sm:text-xl md:text-2xl lg:text-3xl opacity-90">
                INNOVACIÓN, EXCELENCIA, LIDERAZGO.
              </p>
            </div>
            <div className="pt-4 sm:pt-6">
              <a
                href="https://wa.me/c/573184575744"
                className="inline-block font-Montserrat-semi-bold bg-[#b89563] text-white px-8 sm:px-12 py-3 sm:py-4 rounded-full hover:bg-[#a08556] transition-all duration-300 text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Contáctanos Ahora
              </a>
              <p className="text-sm sm:text-base mt-4 opacity-75">
                Transformemos tu visión en realidad
              </p>
            </div>
          </div>
        </div>
      </Parallax>
      <Footer />
    </div>
  );
}

export default App;