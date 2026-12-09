import { ArrowDown, ArrowUpRight, Camera, Compass, Megaphone, PenTool, Sparkles } from "lucide-react";
import BrandIdentityGallery from "@/components/portfolio/brand-identity-gallery";
import CampaignGallery from "@/components/portfolio/campaign-gallery";
import ContactForm from "@/components/portfolio/contact-form";
import MarketResearchGallery from "@/components/portfolio/market-research-gallery";
import MetricsDashboard from "@/components/portfolio/metrics-dashboard";
import PortfolioNav from "@/components/portfolio/portfolio-nav";
import PortfolioStats from "@/components/portfolio/portfolio-stats";
import ProposalGallery from "@/components/portfolio/proposal-gallery";
import ScrollReveal from "@/components/portfolio/scroll-reveal";

const services = [
  { number: "01", icon: Megaphone, title: "Campañas y publicidad", description: "De la pregunta de negocio a una propuesta con público, mensaje y una forma clara de medir.", deliverables: ["Meta Ads · nivel intermedio", "Plan de medios y segmentación", "Creatividades y pruebas"] },
  { number: "02", icon: PenTool, title: "Identidad e imagen corporativa", description: "Una marca coherente en su voz, su sistema visual y cada punto donde se encuentra con las personas.", deliverables: ["Arquetipo y tono de voz", "Paleta, tipografías y manual", "Aplicaciones de identidad"] },
  { number: "03", icon: Compass, title: "Estrategia y consultoría", description: "Investigar el contexto y traducir hallazgos en decisiones que el equipo pueda poner a prueba.", deliverables: ["Investigación y buyer persona", "Diagnóstico y posicionamiento", "Plan de contenido"] },
  { number: "04", icon: Sparkles, title: "Diseño y producción creativa", description: "Un concepto llevado a piezas útiles, reconocibles y adaptadas a cada canal.", deliverables: ["Piezas para redes", "Artes de campaña", "Adaptaciones por formato"] },
  { number: "05", icon: Camera, title: "Foto y video", description: "Contenido que muestra el producto y cuenta una idea con intención.", deliverables: ["Contenido de producto", "Guiones y reels", "Cobertura de activaciones"] },
];

const processSteps = [
  { number: "01", title: "Diagnóstico", copy: "Investigo el contexto, escucho a las personas y defino qué pregunta debe responder el proyecto." },
  { number: "02", title: "Estrategia", copy: "Convierto hallazgos en objetivo, audiencia, mensaje, canales e hipótesis medibles." },
  { number: "03", title: "Producción", copy: "Desarrollo el concepto y las piezas necesarias para poner la propuesta a prueba." },
  { number: "04", title: "Medición", copy: "Registro resultados, reviso qué funcionó y documento el siguiente aprendizaje." },
];

const skillList = ["Meta Ads · nivel intermedio", "Producción multimedia", "Fotografía y video", "Grabación de sonido", "Transmisiones en vivo", "Sesiones fotográficas", "Podcasts y comerciales", "Operación de switch", "Creatividad", "Organización", "Responsabilidad", "Compromiso"];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <ScrollReveal />
      <PortfolioNav />
      <section className="relative flex min-h-[88svh] items-center overflow-hidden bg-[color:var(--paper)] pb-12 pt-24 md:pt-28" id="inicio">
        <div aria-hidden="true" className="hero-orbit" />
        <div aria-hidden="true" className="hero-organic pointer-events-none absolute -right-16 top-[18%] size-[27rem] rounded-[54%_46%_62%_38%/43%_57%_43%_57%] bg-[color:var(--rose-dust)]/60 blur-[1px] md:right-[8%] md:top-[14%] md:size-[37rem]" />
        <div className="page-container relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,0.42fr)] lg:gap-16">
          <div className="relative z-10" data-reveal>
            <p className="eyebrow">Marketing · Branding · Publicidad</p>
            <h1 className="display-type mt-7 max-w-4xl text-[clamp(3.7rem,10vw,8.8rem)]">Gissell Geraldine<br /><span className="ml-[0.25em] italic text-[color:var(--terra)]">Mariscal</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[color:var(--muted-foreground)] md:text-xl">Diseño campañas que se miden y construyo marcas que se recuerdan.</p>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-[color:var(--muted-foreground)] md:text-sm">Estudiante de Mercadotecnia · 5to semestre · CUCEA, Universidad de Guadalajara</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[color:var(--terra)] px-6 text-sm font-semibold text-[color:var(--ink-night)] transition-transform hover:-translate-y-0.5" href="#campanas">Ver mi trabajo <ArrowUpRight aria-hidden="true" size={16} /></a>
              <a className="inline-flex min-h-12 items-center rounded-full border border-[color:var(--border)] px-6 text-sm font-semibold transition-colors hover:border-[color:var(--deep-teal)] hover:text-[color:var(--deep-teal)]" href="#contacto">Hablemos</a>
            </div>
            <a className="mt-9 inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[color:var(--muted-foreground)]" href="#cifras">Explorar portafolio <ArrowDown aria-hidden="true" size={13} /></a>
          </div>
          <aside className="relative rounded-[2rem] border border-[color:var(--terra)]/35 bg-[color:var(--cream)] p-7 shadow-[0_24px_70px_rgb(91_52_51_/_0.08)] md:p-9" data-reveal>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.13em] text-[color:var(--deep-teal)]">Mi enfoque</p>
            <p className="display-type mt-5 text-3xl leading-tight">Estrategia, creatividad y producción en un mismo proceso.</p>
            <div className="mt-7 space-y-4 border-t border-[color:var(--border)] pt-5">
              <div><p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[color:var(--muted-foreground)]">Formación actual</p><p className="mt-1 text-sm">Mercadotecnia · CUCEA</p></div>
              <div><p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[color:var(--muted-foreground)]">Práctica actual</p><p className="mt-1 text-sm">Producción multimedia · UMI / CTA</p></div>
            </div>
            <a className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--deep-teal)] transition-colors hover:text-[color:var(--terra-ink)]" href="https://portafolio-gissell-mariscal.imaginesites.app/documentos/curriculum-gissell.pdf" rel="noreferrer" target="_blank">Consultar currículum <ArrowUpRight aria-hidden="true" size={15} /></a>
          </aside>
        </div>
      </section>

      <div id="cifras"><PortfolioStats /></div>

      <section className="bg-[color:var(--paper)] py-16 md:py-20" id="sobre-mi">
        <div className="page-container">
          <div className="mb-8 grid gap-6 md:grid-cols-[0.7fr_1.3fr] md:items-end" data-reveal>
            <div><p className="eyebrow">05 · Sobre mí</p><p className="mt-3 font-mono text-xs text-[color:var(--muted-foreground)]">Formación · creatividad · producción</p></div>
            <h2 className="display-type max-w-3xl text-4xl md:text-6xl">Estrategia de marca con experiencia práctica en producción multimedia.</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div data-reveal>
              <p className="eyebrow">Marcadóloga en formación</p>
              <p className="display-type mt-4 max-w-3xl text-2xl leading-tight md:text-3xl">Soy Gissell Geraldine Mariscal, estudiante de quinto semestre de Mercadotecnia en CUCEA, Universidad de Guadalajara. Combino la estrategia de marca con mi formación técnica en contabilidad y la producción de contenido multimedia.</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[color:var(--muted-foreground)]">Actualmente realizo mi servicio social en la Unidad de Multimedia Instruccional (UMI), en la Coordinación de Tecnologías del Aprendizaje (CTA) de CUCEA. Participo en fotografía, video y sonido, transmisiones, podcasts, comerciales, sesiones fotográficas y operación de switch para conferencias.</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:var(--muted-foreground)]">Fuera de proyectos disfruto el senderismo, caminar, correr y decorar.</p>
              <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--deep-teal)] transition-colors hover:text-[color:var(--terra-ink)]" href="https://portafolio-gissell-mariscal.imaginesites.app/documentos/curriculum-gissell.pdf" rel="noreferrer" target="_blank">Abrir currículum completo <ArrowUpRight aria-hidden="true" size={15} /></a>
            </div>
            <div className="grid gap-7 sm:grid-cols-2" data-reveal>
              <div>
                <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[color:var(--terra)]">Formación y cursos</h3>
                <div className="mt-3 space-y-3 border-l border-[color:var(--border)] pl-4">
                  <div><p className="text-sm font-semibold">Mercadotecnia · 5to semestre</p><p className="mt-1 text-xs text-[color:var(--muted-foreground)]">CUCEA · Universidad de Guadalajara · 2024–actualidad</p></div>
                  <div><p className="text-sm font-semibold">Técnico en Contabilidad</p><p className="mt-1 text-xs text-[color:var(--muted-foreground)]">CETis No. 14 · 2017–2020</p></div>
                </div>
                <h4 className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[color:var(--terra)]">Talleres y certificaciones</h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[color:var(--muted-foreground)]">
                  <li>Emprendimiento Juvenil con Identidad Cultural · HSBC · 2019</li>
                  <li>Innovación y Alto Impacto · FOJAL · 2024</li>
                  <li>Meta Ads nivel intermedio · Sociedad de Estudiantes CUCEA · 2026</li>
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[color:var(--terra)]">Producción multimedia</h3>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted-foreground)]">Práctica de servicio social con equipo y espacios de producción en CUCEA.</p>
                <div className="mt-3 flex flex-wrap gap-2">{skillList.map((skill) => <span className="rounded-full border border-[color:var(--border)] bg-[color:var(--cream)] px-2.5 py-1 text-[0.62rem] text-[color:var(--muted-foreground)]" key={skill}>{skill}</span>)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-container py-16 md:py-20" id="servicios">
        <div className="mb-8 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end" data-reveal>
          <div><p className="eyebrow">01 · Lo que puedo aportar</p><p className="mt-3 font-mono text-xs text-[color:var(--muted-foreground)]">Marketing · Branding · Contenido</p></div>
          <div><h2 className="display-type max-w-3xl text-4xl md:text-6xl">Ideas con una ruta para ponerse a prueba.</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--muted-foreground)]">Trabajo desde la investigación y el proceso. Cada entregable busca responder una necesidad concreta y dejar claro qué sigue.</p></div>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return <article className="group rounded-2xl border border-[color:var(--border)] bg-[color:var(--cream)] p-5 transition-transform hover:-translate-y-1 md:p-6" data-reveal key={service.number}>
              <div className="flex items-start justify-between"><span className="font-mono text-xs text-[color:var(--deep-teal)]">{service.number}</span><Icon aria-hidden="true" className="text-[color:var(--deep-teal)]" size={21} strokeWidth={1.5} /></div>
              <h3 className="display-type mt-5 max-w-xs text-2xl leading-tight">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">{service.description}</p>
              <ul className="mt-4 space-y-1.5 border-t border-[color:var(--border)] pt-3">{service.deliverables.map((item) => <li className="text-xs leading-snug text-[color:var(--muted-foreground)]" key={item}>— {item}</li>)}</ul>
            </article>;
          })}
        </div>
      </section>

      <section className="bg-[color:var(--paper)] py-16 md:py-20" id="campanas">
        <div className="page-container">
          <div className="mb-8 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end" data-reveal>
            <div><p className="eyebrow">03 · Campañas y mejoras</p><p className="mt-3 font-mono text-xs text-[color:var(--muted-foreground)]">Gestión · activaciones · comunicación</p></div>
            <div><h2 className="display-type max-w-3xl text-4xl md:text-6xl">Trabajo de marca con evidencia a la vista.</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:var(--muted-foreground)]">Los resultados de Neta Creativa se distinguen de los materiales de BELAM y de la estrategia documentada para Pastelerías Petit.</p></div>
          </div>
          <CampaignGallery />
        </div>
      </section>

      <section className="page-container py-16 md:py-20" id="identidad-de-marca">
        <div className="mb-8 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end" data-reveal>
          <div><p className="eyebrow">04 · Identidad e imagen</p><p className="mt-3 font-mono text-xs text-[color:var(--muted-foreground)]">Caso académico · manual corporativo</p></div>
          <div><h2 className="display-type max-w-3xl text-4xl md:text-6xl">ASTRALISIS, de la estrategia a sus reglas de identidad.</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--muted-foreground)]">Una propuesta académica de imagen corporativa para una marca de bisutería experimental. Aquí puedes consultar el manual y los documentos de desarrollo.</p></div>
        </div>
        <BrandIdentityGallery />
      </section>

      <section className="bg-[color:var(--paper)] py-16 md:py-20" id="propuestas">
        <div className="page-container">
          <div className="mb-8 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end" data-reveal>
            <div><p className="eyebrow">Propuestas de campañas y mejoras</p><p className="mt-3 font-mono text-xs text-[color:var(--muted-foreground)]">Estrategia · promoción · comunicación</p></div>
            <div><h2 className="display-type max-w-3xl text-4xl md:text-6xl">Ideas documentadas para resolver retos concretos.</h2></div>
          </div>
          <ProposalGallery />
        </div>
      </section>

      <section className="bg-[color:var(--paper)] py-16 md:py-20" id="investigacion">
        <div className="page-container">
          <div className="mb-8 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end" data-reveal>
            <div><p className="eyebrow">02 · Investigación mercadológica</p><p className="mt-3 font-mono text-xs text-[color:var(--muted-foreground)]">Preguntas · métodos · decisiones</p></div>
            <div><h2 className="display-type max-w-3xl text-4xl md:text-6xl">Entender a las personas antes de proponer.</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:var(--muted-foreground)]">Investigaciones sobre confianza, experiencias de consumo y comunidades digitales. Cada ficha distingue el método y el alcance documentados.</p></div>
          </div>
          <MarketResearchGallery />
        </div>
      </section>

      <MetricsDashboard />

      <section className="page-container py-16 md:py-20" id="proceso">
        <div className="mb-8 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end" data-reveal><div><p className="eyebrow">Mi proceso</p><p className="mt-3 font-mono text-xs text-[color:var(--muted-foreground)]">De la pregunta al aprendizaje</p></div><div><h2 className="display-type max-w-3xl text-4xl md:text-6xl">Investigar, proponer y aprender con evidencia.</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-[color:var(--muted-foreground)]">Un proceso sencillo, con entregables visibles y espacio para ajustar a partir de lo que muestran los datos.</p></div></div>
        <ol className="grid gap-7 border-t border-[color:var(--border)] pt-5 sm:grid-cols-2 lg:grid-cols-4">{processSteps.map((step) => <li className="relative pt-4" data-reveal key={step.number}><span className="absolute -top-[1.4rem] left-0 size-2 rounded-full bg-[color:var(--terra)] ring-4 ring-[color:var(--cream)]" /><span className="font-mono text-xs text-[color:var(--deep-teal)]">{step.number}</span><h3 className="display-type mt-2 text-2xl">{step.title}</h3><p className="mt-2 max-w-xs text-sm leading-relaxed text-[color:var(--muted-foreground)]">{step.copy}</p></li>)}</ol>
      </section>

      <section className="bg-[color:var(--ink-night)] py-16 md:py-20" id="contacto"><div className="page-container"><ContactForm /></div></section>

      <footer className="bg-[color:var(--ink-night)] text-[color:var(--cream)]">
        <div className="page-container flex flex-col gap-5 border-t border-white/15 py-6 sm:flex-row sm:items-center sm:justify-between">
          <a className="display-type text-lg" href="#inicio">GM <span className="font-sans text-xs text-white/60">Gissell Geraldine Mariscal</span></a>
          <p className="text-xs text-white/50">© 2026 Gissell Geraldine Mariscal · Mercadotecnia & Producción Multimedia</p>
        </div>
      </footer>
    </main>
  );
}
