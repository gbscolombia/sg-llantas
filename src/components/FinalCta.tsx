import Reveal from "./Reveal";
import { WHATSAPP_URL, WHATSAPP_DISPLAY } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FinalCta() {
  return (
    <section id="contacto" className="relative overflow-hidden bg-red-gradient py-20 sm:py-28">
      {/* Textura diagonal sutil */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0, #fff 2px, transparent 2px, transparent 14px)",
        }}
        aria-hidden="true"
      />

      <Reveal className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-white sm:text-6xl">
          ¿Listo para rodar
          <br />
          con toda tu fuerza?
        </h2>
        <p className="mx-auto mt-5 max-w-xl font-body text-xl text-white/85">
          Escríbenos ahora y recibe tu cotización al instante. Sin vueltas, sin
          esperas.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-10 inline-flex items-center gap-3 rounded-sm bg-sg-black px-12 py-6 font-heading text-2xl font-bold uppercase tracking-wider text-white shadow-hard transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
        >
          <WhatsAppIcon className="h-7 w-7 text-[#25D366]" />
          Cotiza por WhatsApp
        </a>

        <p className="mt-6 font-heading text-lg uppercase tracking-widest text-white/80">
          {WHATSAPP_DISPLAY}
        </p>
      </Reveal>
    </section>
  );
}
