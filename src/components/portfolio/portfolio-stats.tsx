const highlights = [
  { label: "Licenciatura en Mercadotecnia", detail: "CUCEA · Universidad de Guadalajara", period: "2024–actualidad" },
  { label: "Técnico en Contabilidad", detail: "Centro de Estudios Tecnológicos Industrial y de Servicios No. 14", period: "2017–2020" },
  { label: "Meta Ads", detail: "Nivel intermedio · Sociedad de Estudiantes CUCEA", period: "2026" },
  { label: "Producción multimedia", detail: "Servicio social · UMI / CTA · CUCEA", period: "Actual" },
];

export default function PortfolioStats() {
  return (
    <section aria-label="Formación y experiencia" className="border-y border-[color:var(--border)] bg-[color:var(--paper)] py-12 md:py-16">
      <div className="page-container">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow">Formación y experiencia</p>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[color:var(--muted-foreground)]">Información de currículum</span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <article className="min-w-0 border-l border-[color:var(--border)] pl-4 md:pl-6" key={item.label}>
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[color:var(--deep-teal)]">{item.period}</p>
              <h2 className="display-type mt-2 text-2xl text-[color:var(--foreground)]">{item.label}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[color:var(--muted-foreground)]">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
