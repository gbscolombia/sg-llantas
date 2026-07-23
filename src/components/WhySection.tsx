import Reveal from "./Reveal";

const REASONS = [
  {
    title: "Multimarca real",
    description:
      "Trabajamos con las marcas líderes del mercado en llantas y baterías. Tú eliges: nosotros conseguimos la referencia exacta que necesitas.",
    icon: (
      <svg className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
      </svg>
    ),
  },
  {
    title: "Cobertura total",
    description:
      "Carro, moto, camión y maquinaria agrícola. De la ciudad al campo, un solo proveedor para toda tu flota y tu familia.",
    icon: (
      <svg className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3 7.5 7.03 7.5 12s2.015 9 4.5 9zm-8.716-6.747h17.432M3.284 9.747h17.432" />
      </svg>
    ),
  },
  {
    title: "Respaldo y garantía",
    description:
      "Productos originales con garantía de fábrica y asesoría honesta. Te vendemos lo que tu vehículo necesita, no lo que más cueste.",
    icon: (
      <svg className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Próximamente: autopartes",
    description:
      "Estamos creciendo contigo. Muy pronto encontrarás repuestos y autopartes multimarca en el mismo lugar de confianza.",
    icon: (
      <svg className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085" />
      </svg>
    ),
  },
];

export default function WhySection() {
  return (
    <section id="por-que" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 text-center">
          <span className="font-heading text-sm font-semibold uppercase tracking-[0.3em] text-sg-red">
            Nuestro compromiso
          </span>
          <h2 className="mt-3 font-heading text-4xl font-bold uppercase text-sg-black sm:text-5xl">
            ¿Por qué <span className="text-sg-red">SG Llantas</span>?
          </h2>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, i) => (
            <Reveal key={reason.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
              <article className="group h-full border border-sg-silver/60 bg-white p-8 shadow-hard transition-all hover:-translate-y-1 hover:border-sg-red hover:shadow-hard-red">
                <div className="mb-5 inline-flex rounded-sm bg-sg-black p-3 text-sg-red transition-colors group-hover:bg-sg-red group-hover:text-white">
                  {reason.icon}
                </div>
                <h3 className="font-heading text-xl font-bold uppercase text-sg-black">
                  {reason.title}
                </h3>
                <p className="mt-3 font-body text-base leading-relaxed text-sg-black/70">
                  {reason.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
