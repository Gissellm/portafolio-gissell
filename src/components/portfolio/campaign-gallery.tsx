import DocumentLinks from "@/components/portfolio/document-links";

const belamWork = [
  "Activación de marca con pitch de presentación y participación de dos perfiles de modelo.",
  "Cuponera de fidelización: concepto, diseño y producción impresa.",
  "Stand interactivo con ambientación y dinámicas alrededor del maquillaje.",
  "Comercial inclusivo sobre maquillaje como forma de expresión cotidiana.",
  "Video de tendencia con el pasaporte BELAM y baile grupal.",
];

export default function CampaignGallery() {
  return (
    <div className="space-y-8">
      <article className="overflow-hidden rounded-[1.75rem] border border-[color:var(--border)] bg-[color:var(--cream)]" data-reveal>
        <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
          <div className="bg-[color:var(--ink-night)] p-4 sm:p-6">
            <div className="overflow-hidden rounded-xl bg-[color:var(--ink-night)]">
              <img alt="Captura del perfil de Instagram de Neta Creativa con 77 seguidores y 34.8 mil visualizaciones en los últimos 30 días" className="mx-auto h-auto max-h-[42rem] w-full object-contain" src="https://portafolio-gissell-mariscal.imaginesites.app/portfolio/neta-creativa-perfil.jpg" />
            </div>
            <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-white/55">Evidencia compartida · perfil de Instagram</p>
          </div>
          <div className="flex flex-col p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[color:var(--deep-teal)] px-3 py-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white">Caso real</span><span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-[color:var(--muted-foreground)]">Instagram · gestión iniciada en octubre de 2026</span></div>
            <h3 className="display-type mt-5 text-3xl leading-tight md:text-4xl">Neta Creativa · alcance más allá de la comunidad</h3>
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--muted-foreground)]">La cuenta registra 34.8 mil visualizaciones en los últimos 30 días con 77 seguidores en el perfil. El 82.1% de las visualizaciones provino de personas que aún no seguían la cuenta, una señal clara de descubrimiento fuera de su comunidad actual.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[color:var(--paper)] p-4"><p className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-[color:var(--muted-foreground)]">Vistas · últimos 30 días</p><p className="display-type mt-1 text-3xl text-[color:var(--terra-ink)]">34.8 mil</p></div>
              <div className="rounded-xl bg-[color:var(--paper)] p-4"><p className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-[color:var(--muted-foreground)]">Seguidores del perfil</p><p className="display-type mt-1 text-3xl text-[color:var(--deep-teal)]">77</p></div>
              <div className="col-span-2 rounded-xl border border-[color:var(--terra)]/30 bg-[color:var(--paper)] p-4"><div className="flex items-end justify-between gap-4"><div><p className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-[color:var(--muted-foreground)]">Visualizaciones de no seguidores</p><p className="display-type mt-1 text-3xl text-[color:var(--terra-ink)]">82.1%</p></div><p className="max-w-[13rem] text-right text-xs leading-relaxed text-[color:var(--muted-foreground)]">Descubrimiento más allá de la audiencia que ya seguía la cuenta.</p></div></div>
            </div>
            <p className="mt-5 border-l border-[color:var(--terra)] pl-3 text-xs leading-relaxed text-[color:var(--muted-foreground)]">La administración comenzó en octubre de 2026. Las capturas permiten mostrar las vistas del periodo, pero no una comparación porcentual con una línea base anterior ni resultados separados por cada marca atendida.</p>
            <p className="mt-5 border-t border-[color:var(--border)] pt-4 text-xs leading-relaxed text-[color:var(--muted-foreground)]">La gestión de Neta Creativa incluye contenido de las cuentas atendidas Barba Negra 1988 y Pastelerías Petit. Las métricas corresponden a la cuenta de Neta Creativa, no al desempeño individual de cada cliente.</p>
            <div className="mt-auto pt-4"><DocumentLinks documents={[{ label: "Estrategia de apertura · Petit Tonalá", href: "https://drive.google.com/file/d/1kqKnJ5dVBmAWyyY20ymkYb7AXKJN6oTJ/view?usp=drive_link" }]} heading="Material relacionado" /></div>
          </div>
        </div>
      </article>

      <article className="rounded-[1.75rem] border border-[color:var(--border)] bg-[color:var(--cream)] p-6 sm:p-8" data-reveal>
        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10">
          <div><span className="rounded-full border border-dashed border-[color:var(--terra)] px-3 py-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-[color:var(--terra-ink)]">Proyecto documentado</span><h3 className="display-type mt-5 text-3xl leading-tight md:text-4xl">BELAM · promoción y publicidad</h3><p className="mt-3 text-sm leading-relaxed text-[color:var(--muted-foreground)]">Trabajo de identidad, promoción y comunicación para una marca de cosméticos.</p></div>
          <div>
            <ul className="grid gap-3 sm:grid-cols-2">{belamWork.map((item, index) => <li className="flex gap-3 rounded-xl bg-[color:var(--paper)] p-4 text-sm leading-relaxed" key={item}><span className="font-mono text-xs text-[color:var(--terra)]">0{index + 1}</span><span>{item}</span></li>)}</ul>
            <div className="mt-5"><DocumentLinks documents={[{ label: "Portafolio de evidencias BELAM", href: "https://drive.google.com/file/d/1i6HqU_uIIS4bh6XGfG-AW-_MVNsRKyRT/view?usp=drive_link" }]} heading="Consultar el trabajo" /></div>
          </div>
        </div>
      </article>
    </div>
  );
}
