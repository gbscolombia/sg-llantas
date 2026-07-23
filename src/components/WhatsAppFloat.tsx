import { WHATSAPP_URL } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

/** Botón flotante de WhatsApp — siempre visible, esquina inferior derecha */
export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotiza por WhatsApp"
      className="wa-float fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-9 w-9" />
    </a>
  );
}
