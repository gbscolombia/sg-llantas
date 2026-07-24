"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

type Slide = {
  key: string;
  title: string;
  subtitle: string;
  image?: string;
  /** Prompt sugerido si la imagen aún no existe (placeholder Higgsfield) */
  higgsfieldPrompt?: string;
  waText: string;
};

const SLIDES: Slide[] = [
  {
    key: "carro",
    title: "Llantas para Carro",
    subtitle: "Gama media y alta · todas las medidas",
    image: "/images/cat-carro.jpg",
    waText: "Hola SG Llantas, quiero cotizar llantas para mi carro",
  },
  {
    key: "camioneta",
    title: "Camioneta y SUV",
    subtitle: "All-terrain y carretera · máximo agarre",
    image: "/images/cat-camioneta.jpg",
    waText: "Hola SG Llantas, quiero cotizar llantas para mi camioneta",
  },
  {
    key: "deportivo",
    title: "Alto Desempeño",
    subtitle: "Perfil bajo · rines de lujo",
    image: "/images/cat-deportivo.jpg",
    waText: "Hola SG Llantas, quiero cotizar llantas deportivas",
  },
  {
    key: "moto",
    title: "Llantas para Moto",
    subtitle: "Urbanas y deportivas · todas las cilindradas",
    image: "/images/cat-moto.jpg",
    waText: "Hola SG Llantas, quiero cotizar llantas para mi moto",
  },
  {
    key: "agricola",
    title: "Camión y Agrícola",
    subtitle: "Carga pesada y campo · resistencia total",
    image: "/images/cat-agricola.jpg",
    waText: "Hola SG Llantas, quiero cotizar llantas de camión o agrícolas",
  },
  {
    key: "baterias",
    title: "Baterías Multimarca",
    subtitle: "Arranque garantizado · todas las referencias",
    image: "/images/prod-bateria.jpg",
    waText: "Hola SG Llantas, quiero cotizar una batería",
  },
];

function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function CategoryCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Desplaza solo el track horizontal (nunca la página) hasta centrar el slide
  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[index] as HTMLElement | undefined;
    if (!slide) return;
    const targetLeft =
      slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
    track.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, []);

  // Sincroniza el índice activo con la posición de scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(track.children).forEach((child, i) => {
        const el = child as HTMLElement;
        const elCenter = el.offsetLeft + el.offsetWidth / 2;
        const dist = Math.abs(elCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActive(best);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-avance cada 5s — se detiene si el usuario interactúa o si la
  // sección ya no está en pantalla (evita que el auto-scroll horizontal
  // "jale" la página de vuelta cuando el usuario ya bajó más abajo)
  const pausedRef = useRef(false);
  const inViewRef = useRef(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.2 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (pausedRef.current || !inViewRef.current) return;
      const next = (active + 1) % SLIDES.length;
      scrollTo(next);
    }, 5000);
    return () => clearInterval(id);
  }, [active, scrollTo]);

  return (
    <section
      id="categorias"
      ref={sectionRef}
      className="bg-dark-gradient py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="font-heading text-sm font-semibold uppercase tracking-[0.3em] text-sg-red">
            Cobertura total
          </span>
          <h2 className="mt-3 font-heading text-4xl font-bold uppercase text-white sm:text-5xl">
            Una llanta para cada{" "}
            <span className="text-chrome">camino</span>
          </h2>
        </div>
      </div>

      <div
        ref={trackRef}
        className="carousel-track flex gap-5 overflow-x-auto px-[8vw] pb-4 sm:px-[15vw]"
        onPointerDown={() => (pausedRef.current = true)}
        onPointerUp={() => (pausedRef.current = false)}
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
      >
        {SLIDES.map((slide) => (
          <article
            key={slide.key}
            className="carousel-slide group relative w-[84vw] flex-shrink-0 overflow-hidden rounded-md border border-sg-silver/15 bg-sg-black sm:w-[70vw] lg:w-[880px]"
          >
            <div className="relative aspect-video w-full">
              {slide.image ? (
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 640px) 84vw, (max-width: 1024px) 70vw, 880px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                /* Placeholder — reemplazar con imagen generada en Higgsfield:
                   ver higgsfieldPrompt en SLIDES */
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sg-black via-[#1c1c1f] to-sg-red-dark/40">
                  <div className="text-center">
                    <svg
                      className="mx-auto mb-4 h-16 w-16 text-sg-red"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11.25 4.5l7.5 7.5-7.5 7.5m-6-15l7.5 7.5-7.5 7.5"
                      />
                    </svg>
                    <p className="font-heading text-lg uppercase tracking-widest text-sg-silver">
                      {slide.higgsfieldPrompt}
                    </p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-sg-black via-transparent to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 flex flex-col items-start gap-3 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div>
                <h3 className="font-heading text-2xl font-bold uppercase text-white sm:text-4xl">
                  {slide.title}
                </h3>
                <p className="mt-1 font-body text-base text-sg-silver sm:text-lg">
                  {slide.subtitle}
                </p>
              </div>
              <a
                href={waLink(slide.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm bg-sg-red px-5 py-2.5 font-heading text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-sg-red-dark"
              >
                Cotizar
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Controles */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Anterior"
          onClick={() => scrollTo(Math.max(0, active - 1))}
          className="rounded-full border border-sg-silver/30 p-2 text-sg-silver transition-colors hover:border-sg-red hover:text-sg-red"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex gap-2">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.key}
              type="button"
              aria-label={`Ir a ${slide.title}`}
              onClick={() => scrollTo(i)}
              className={`h-2 rounded-full transition-all ${
                i === active ? "w-8 bg-sg-red" : "w-2 bg-sg-silver/40 hover:bg-sg-silver"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Siguiente"
          onClick={() => scrollTo(Math.min(SLIDES.length - 1, active + 1))}
          className="rounded-full border border-sg-silver/30 p-2 text-sg-silver transition-colors hover:border-sg-red hover:text-sg-red"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
