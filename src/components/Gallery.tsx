import Image from "next/image";
import Reveal from "./Reveal";
import { WHATSAPP_NUMBER } from "@/lib/constants";

type Product = {
  key: string;
  name: string;
  category: string;
  image: string;
};

const PRODUCTS: Product[] = [
  {
    key: "llanta-urbana",
    name: "Llanta urbana 185/65 R15",
    category: "Carro",
    image: "/images/prod-carro.jpg",
  },
  {
    key: "llanta-at",
    name: "All-Terrain 265/65 R17",
    category: "Camioneta",
    image: "/images/prod-camioneta.jpg",
  },
  {
    key: "llanta-moto",
    name: "Deportiva 180/55 R17",
    category: "Moto",
    image: "/images/prod-moto.jpg",
  },
  {
    key: "llanta-camion",
    name: "Radial de carga 295/80 R22.5",
    category: "Camión",
    image: "/images/prod-camion.jpg",
  },
  {
    key: "llanta-agricola",
    name: "Tractor R-1 18.4-30",
    category: "Agrícola",
    image: "/images/prod-agricola.jpg",
  },
  {
    key: "bateria",
    name: "Batería 12V alto arranque",
    category: "Baterías",
    image: "/images/prod-bateria.jpg",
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
                <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-[#1a1a1d] to-[#0f0f11]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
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
