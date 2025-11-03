"use client";

import React from "react";
import { Carousel, Card } from "../ui/apple-cards-carousel";

export function AppleCardsCarouselDemo() {
    const cards = data.map((card, index) => (
        <Card key={card.src} card={card} index={index} />
    ));

    return (
        <div className="w-full h-full py-8 sm:py-12 lg:py-20">
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
                <h1 className="font-Montserrat-semi-bold text-3xl sm:text-4xl lg:text-5xl text-center px-4 mb-4" style={{ color: '#f5f4f0' }}>
                    Proyectos
                </h1>
                <div className="w-24 h-1 bg-[#b89563] mx-auto rounded-full"></div>
                <p className="text-[#f5f4f0] text-sm sm:text-base lg:text-lg mt-6 px-4 max-w-2xl mx-auto opacity-80">
                    Descubre nuestra galería de proyectos arquitectónicos que reflejan excelencia, innovación y distinción
                </p>
            </div>
            <Carousel items={cards} />
        </div>
    );
}

const Section = ({ title, children, image }) => {
    return (
        <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-4 sm:p-6 md:p-8 lg:p-12 rounded-3xl mb-6">
            {title && (
                <h3 className="text-neutral-800 dark:text-neutral-100 text-lg sm:text-xl md:text-2xl font-semibold mb-3">
                    {title}
                </h3>
            )}
            <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base md:text-lg lg:text-xl font-sans max-w-4xl mx-auto leading-relaxed">
                {children}
            </p>
            {image && (
                <div className="mt-6 sm:mt-8">
                    <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full sm:w-4/5 md:w-3/5 lg:w-2/5 h-auto mx-auto object-cover rounded-2xl shadow-lg" />
                </div>
            )}
        </div>
    );
};

const data = [
    {
        category: "Arquitectura Residencial",
        title: "Villa de Lujo Moderna",
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: (
            <>
                <Section title="Concepto">
                    Una vivienda de líneas puras y materiales nobles que prioriza la luz natural, la integración interior-exterior y el confort térmico.
                </Section>
                <Section title="Distribución" image={{ src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3", alt: "Planta abierta salón-comedor" }}>
                    Planta abierta en zona social, suite principal con vista al jardín y áreas de servicio discretas para maximizar privacidad.
                </Section>
            </>
        ),
    },
    {
        category: "Diseño Comercial",
        title: "Edificio Corporativo Premium",
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: (
            <>
                <Section title="Identidad de marca">
                    Fachada de curtain wall con aletas metálicas que mejoran la eficiencia y proyectan una imagen de innovación y solidez.
                </Section>
                <Section title="Espacios flexibles">
                    Núcleo compacto que permite plantas libres y modulables, adaptándose a crecimiento y distintos layouts de oficinas.
                </Section>
            </>
        ),
    },
    {
        category: "Arquitectura Contemporánea",
        title: "Casa Minimalista de Autor",
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: (
            <>
                <Section title="Materialidad">
                    Concreto aparente, madera térmica y cristal para un lenguaje honesto, cálido y atemporal.
                </Section>
                <Section title="Experiencia">
                    Recorridos fluidos con dobles alturas y patios de luz que generan serenidad y contemplación.
                </Section>
            </>
        ),
    },
    {
        category: "Interiorismo Premium",
        title: "Espacios de Alto Diseño",
        src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2058&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: (
            <>
                <Section title="Curaduría">
                    Selección de mobiliario y luminarias de autor para realzar texturas y volúmenes.
                </Section>
                <Section title="Detalles">
                    Paleta cromática neutra con acentos en tonos tierra y metales cepillados.
                </Section>
            </>
        ),
    },
    {
        category: "Arquitectura Sustentable",
        title: "Diseño Ecológico Innovador",
        src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: (
            <>
                <Section title="Estrategias pasivas">
                    Orientación, ventilación cruzada y sombreamiento optimizados para reducir demanda energética.
                </Section>
                <Section title="Tecnología">
                    Paneles fotovoltaicos integrados y recolección de agua lluvia para operación de baja huella.
                </Section>
            </>
        ),
    },
    {
        category: "Proyectos Urbanos",
        title: "Desarrollo Inmobiliario Integral",
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: (
            <>
                <Section title="Plan maestro">
                    Mixto de vivienda, comercio y espacio público con movilidad sostenible al centro del diseño.
                </Section>
                <Section title="Impacto social">
                    Espacios de encuentro y servicios de proximidad que fortalecen comunidad y seguridad urbana.
                </Section>
            </>
        ),
    },
];
