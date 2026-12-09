const metrics = [
  { label: "Visualizaciones · últimos 30 días", value: "34.8 mil", note: "Cifra visible en el perfil de Instagram" },
  { label: "Visualizaciones · últimos 90 días", value: "47,010", note: "Periodo mostrado en las estadísticas compartidas" },
  { label: "De personas no seguidoras", value: "82.1%", note: "Distribución de visualizaciones del periodo" },
  { label: "Inversión en pauta", value: "$0", note: "No se ha pautado publicidad" },
];

export default function MetricsDashboard() {
  return (
    <section className="overflow-hidden bg-[color:var(--ink-night)] py-16 text-[color:var(--cream)] md:py-20" id="metricas">
      <div className="page-container">
        <div className="mb-8 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end" data-reveal>
          <div><p className="eyebrow !text-[color:var(--clay)]">Instagram · Neta Creativa</p><p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-white/55">Métricas observadas</p></div>
          <div><h2 className="display-type max-w-3xl text-4xl md:text-6xl">Métricas de Neta Creativa</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">Cifras de los periodos indicados en las capturas compartidas. La inversión en anuncios fue de cero pesos.</p></div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => <article className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 md:p-6" data-reveal key={metric.label}>
            <p className="font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.1em] text-white/55">{metric.label}</p>
            <p className="display-type mt-5 text-4xl text-[color:var(--clay)] md:text-5xl">{metric.value}</p>
            <p className="mt-3 text-xs leading-relaxed text-white/60">{metric.note}</p>
          </article>)}
        </div>
        <p className="mt-6 border-l border-[color:var(--clay)] pl-4 text-xs leading-relaxed text-white/65">El 82.1% de vistas de personas no seguidoras muestra alcance fuera de la comunidad actual. La gestión comenzó en octubre de 2026; no se calcula un porcentaje de crecimiento sin una línea base comparable. Las cifras pertenecen a la cuenta de Neta Creativa y no se separan por cliente.</p>
      </div>
    </section>
  );
}
