import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-sg-black"
    >
      {/* Video de fondo generado con Higgsfield (Cinema Studio 3.0):
          push-in cinematográfico sobre pared de rines cromados con
          iluminación roja/negra, cierre en rin girando. */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/cat-deportivo.jpg"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay para legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-b from-sg-black/70 via-sg-black/40 to-sg-black/90" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-24 pb-16 text-center sm:px-6">
        <Image
          src="/images/logo.jpeg"
          alt="SG Llantas — distribuidor multimarca de llantas y baterías"
          width={180}
          height={180}
          priority
          className="mb-8 h-32 w-32 rounded-full object-cover shadow-glow sm:h-44 sm:w-44"
        />

        <h1 className="font-heading text-5xl font-bold uppercase leading-none tracking-tight text-white sm:text-7xl lg:text-8xl">
          Todo tu vehículo.
          <br />
          <span className="text-chrome">Toda tu </span>
          <span className="text-sg-red">fuerza.</span>
        </h1>

        <p className="mt-6 max-w-2xl font-body text-xl font-medium text-sg-silver sm:text-2xl">
          Llantas, baterías y repuestos multimarca para carro, moto, camión y
          campo.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 flex items-center gap-3 rounded-sm bg-sg-red px-10 py-5 font-heading text-xl font-bold uppercase tracking-wider text-white shadow-hard transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
        >
          <WhatsAppIcon className="h-6 w-6" />
          Cotiza por WhatsApp
        </a>

        <span className="mt-6 font-body text-sm uppercase tracking-widest text-sg-silver/70">
          Distribuidor multimarca · Respuesta inmediata
        </span>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-sg-silver/60">
        <svg
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 14l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
