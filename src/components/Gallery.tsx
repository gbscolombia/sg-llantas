import Reveal from "./Reveal";
import { WHATSAPP_NUMBER } from "@/lib/constants";

/**
 * Catálogo destacado — 6 productos placeholder.
 *
 * HIGGSFIELD: cada item tiene su prompt sugerido en `higgsfieldPrompt`.
 * Genera la imagen (16:9 o 1:1, 2K, modelo Nano Banana Pro o similar),
 * guárdala en /public/images/prod-<key>.png y asigna la ruta en `image`.
 */
type Product = {
  key: string;
  name: string;
  category: string;
  image?: string;
  higgsfieldPrompt: string;
};

const PRODUCTS: Product[] = [
  {
    key: "llanta-urbana",
    name: "Llanta urbana 185/65 R15",
    category: "Carro",
    higgsfieldPrompt:
      "Studio product shot of a brand-new car tire standing upright on dark reflective surface, red rim light from the left, chrome accent from the right, black background, photorealistic commercial photography, no text, no logos",
  },
  {
    key: "llanta-at",
    name: "All-Terrain 265/65 R17",
    category: "Camioneta",
    higgsfieldPrompt:
      "Studio product shot of an aggressive all-terrain SUV tire standing upright, deep tread blocks visible, dramatic red and chrome lighting on black background, photorealistic commercial photography, no text, no logos",
  },
  {
    key: "llanta-moto",
    name: "Deportiva 180/55 R17",
    category: "Moto",
    higgsfieldPrompt:
      "Studio product shot of a sport motorcycle rear tire standing upright, sleek profile, red neon rim light, black background, photorealistic commercial photography, no text, no logos",
  },
  {
    key: "llanta-camion",
    name: "Radial de carga 295/80 R22.5",
    category: "Camión",
    higgsfieldPrompt:
      "Studio product shot of a heavy-duty truck tire standing upright, massive tread pattern, industrial red and chrome lighting on black background, photorealistic commercial photography, no text, no logos",
  },
  {
    key: "llanta-agricola",
    name: "Tractor R-1 18.4-30",
    category: "Agrícola",
    higgsfieldPrompt:
      "Studio product shot of an agricultural tractor tire with deep lug tread standing upright, warm side light with red accent, dark background, photorealistic commercial photography, no text, no logos",
  },
  {
    key: "bateria",
    name: "Batería 12V alto arranque",
    category: "Baterías",
    higgsfieldPrompt:
      "Studio product shot of a premium car battery on dark reflective surface, red and chrome accent lighting, black background, photorealistic commercial photography, no text, no logos",
  },
];

function waLink(product: Product) {
  const text = `Hola SG Llantas, quiero cotizar: ${product.name}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function Gallery() {
  return (
    <section id="catalogo" className="bg-sg-black py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 text-center">
          <span className="font-heading text-sm font-semibold uppercase tracking-[0.3em] text-sg-red">
            Catálogo destacado
          </span>
          <h2 className="mt-3 font-heading text-4xl font-bold uppercase text-white sm:text-5xl">
            Lo más <span className="text-chrome">cotizado</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-sg-silver">
            Referencias de ejemplo — pregúntanos por la medida exacta de tu
            vehículo y te la conseguimos.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, i) => (
            <Reveal key={product.key} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <article className="group overflow-hidden border border-sg-silver/15 bg-[#141416] transition-all hover:border-sg-red/60 hover:shadow-glow">
                {/* HIGGSFIELD: reemplazar este placeholder con la imagen
                    generada usando product.higgsfieldPrompt */}
                <div className="relative flex aspect-square items-center justify-center bg-gradient-to-br from-[#1a1a1d] to-[#0f0f11]">
                  <svg
                    className="h-24 w-24 text-sg-silver/20 transition-colors group-hover:text-sg-red/40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5" />
                  </svg>
                  <span className="absolute left-4 top-4 rounded-sm bg-sg-red px-3 py-1 font-heading text-xs font-semibold uppercase tracking-wider text-white">
                    {product.category}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 p-6">
                  <h3 className="font-heading text-lg font-semibold uppercase text-white">
                    {product.name}
                  </h3>
                  <a
                    href={waLink(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 rounded-sm border border-sg-red px-4 py-2 font-heading text-sm font-semibold uppercase tracking-wider text-sg-red transition-colors hover:bg-sg-red hover:text-white"
                  >
                    Cotizar
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
