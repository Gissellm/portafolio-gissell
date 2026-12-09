import DocumentLinks from "@/components/portfolio/document-links";

interface PortfolioProposal {
  title: string;
  category: string;
  context: string;
  actions: string[];
  documents: { label: string; href: string }[];
}

const campaignProposals: PortfolioProposal[] = [
  {
    title: "Pinta el Gol · turismo cultural en Jalisco",
    category: "Campaña y diseño de servicio",
    context: "Propuesta para convertir el interés por el Mundial 2026 en una experiencia turística conectada con el arte y la cultura de Jalisco.",
    actions: ["Murales interactivos con concepto de fútbol y cultura mexicana.", "Acceso móvil desde una página web, con rutas temáticas y mapa de lugares por descubrir.", "Pasaporte digital, eventos y retos sociales para compartir la experiencia."],
    documents: [
      { label: "Plan de mercadotecnia turística", href: "https://drive.google.com/file/d/1cM-ZEXW_RVl4Bk2j9FTAXDixrlR4yGAR/view?usp=drive_link" },
      { label: "Propuesta de servicios turísticos", href: "https://drive.google.com/file/d/1SDgGykrRstYcOcjfOBsMdXRUrQAyoqdQ/view?usp=drive_link" },
    ],
  },
  {
    title: "Agua Viva · facilitar la primera prueba",
    category: "Planeación estratégica",
    context: "Paquete de propuestas para ampliar la conversación de la marca de skincare y reducir barreras para probar sus productos.",
    actions: ["Colaboraciones con barberías, muestras y códigos QR para identificar el canal de origen.", "Kit Agua Viva 2GO como opción de viaje y descubrimiento.", "Pop-ups, contenido práctico y un incentivo acotado para la primera compra."],
    documents: [{ label: "Propuestas de planeación estratégica", href: "https://drive.google.com/file/d/184cECX_B9PFEHWCAIG-PUj4WgiZXLfKE/view?usp=drive_link" }],
  },
  {
    title: "LOMONT · Inspirados por su amor",
    category: "Promoción y publicidad",
    context: "Plataforma creativa para dar visibilidad a la sucursal de Guadalajara, conectar con tutores de mascotas y fortalecer su relación con clientes.",
    actions: ["Concepto rector: “Cuidamos a quienes amas”.", "Promoción de adopción responsable y Semana del Bienestar Animal.", "Reto social #InspiradosPorSuAmor y comunicación estacional."],
    documents: [{ label: "Campañas de promoción y publicidad", href: "https://drive.google.com/file/d/1rs4EKjaVd61_mD9d2P5Dqrj--kizWivL/view?usp=drive_link" }],
  },
  {
    title: "Liquid Vibes · coctelería para eventos",
    category: "Estudio de mercado",
    context: "Brief de entrada al mercado para un servicio de coctelería en eventos de Guadalajara.",
    actions: ["Bebidas clásicas, sin alcohol y creaciones de autor.", "Menús, decoración y presentación adaptados a cada evento.", "Segmentación de clientes y análisis del mercado."],
    documents: [{ label: "Brief de estudio de mercado", href: "https://drive.google.com/file/d/1vEtK3Y3x6edmB0EQzMWcaUg6tjzNQdDq/view?usp=drive_link" }],
  },
  {
    title: "SweetCrepés · estructura de empresa",
    category: "Emprendimiento",
    context: "Proyecto de planeación organizacional y administrativa para SweetCrepés.",
    actions: ["Estructura de puestos y funciones.", "Planeación administrativa y forma legal.", "Misión, visión y valores de la empresa."],
    documents: [
      { label: "Estructura de la empresa", href: "https://drive.google.com/file/d/1sVEUPTmyrwzgQPbAK1qSk_QQESwzEQL6/view?usp=drive_link" },
      { label: "Resumen administrativo", href: "https://drive.google.com/file/d/1rGkCR5wrl2anRK_1BjugCDHfEPrkD1OZ/view?usp=drive_link" },
    ],
  },
];

const improvementProposals: PortfolioProposal[] = [
  {
    title: "RIU 360 · ordenar la experiencia del balcón",
    category: "Mejora de servicio",
    context: "Diagnóstico de fricciones relacionadas con filas, organización de acceso, tiempo para fotografías y diferencias entre tipos de visitantes.",
    actions: ["Tratar el balcón panorámico como una experiencia con acceso y horarios propios.", "Probar reservaciones por turno y acceso preferencial tipo Flash Pass para clientes del restaurante y rooftop.", "Comunicar reglas, horarios y beneficios antes de la visita."],
    documents: [{ label: "Mejoras operativas · Riu Balcón 360", href: "https://drive.google.com/file/d/1XBW6ROKmUYplpXPpCisWG6uDfxdlpt_P/view?usp=drive_link" }],
  },
  {
    title: "LOMONT · mejorar el acomodo en tienda",
    category: "Merchandising y experiencia",
    context: "Propuesta para facilitar la búsqueda de productos y mantener una experiencia de compra coherente con una marca veterinaria cercana y confiable.",
    actions: ["Organizar productos por especie y después por categoría.", "Clasificar los collares isabelinos por talla, con soportes y etiquetas visibles cerca de los productos posoperatorios.", "Unificar señalética, exhibición, iluminación y zonas de circulación."],
    documents: [{ label: "Propuesta de acomodo veterinaria", href: "https://drive.google.com/file/d/1-AY1f4m6oJA_zYmZtJlFRh9Cprrr2jDX/view?usp=drive_link" }],
  },
];

function ProposalCard({ proposal }: { proposal: PortfolioProposal }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--cream)] p-5 md:p-6" data-reveal>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-dashed border-[color:var(--muted-foreground)] px-3 py-1 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-[color:var(--muted-foreground)]">Propuesta académica</span>
        <span className="font-mono text-[0.56rem] uppercase tracking-[0.08em] text-[color:var(--deep-teal)]">{proposal.category}</span>
      </div>
      <h4 className="display-type mt-5 text-2xl leading-tight">{proposal.title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">{proposal.context}</p>
      <ul className="mt-4 space-y-2 border-t border-[color:var(--border)] pt-4">
        {proposal.actions.map((action) => <li className="flex gap-3 text-xs leading-relaxed text-[color:var(--foreground)]" key={action}><span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[color:var(--terra)]" />{action}</li>)}
      </ul>
      <div className="mt-auto pt-4"><DocumentLinks documents={proposal.documents} heading="Documento de consulta" /></div>
    </article>
  );
}

export default function ProposalGallery() {
  return (
    <div className="space-y-10">
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4"><div><p className="font-mono text-[0.6rem] uppercase tracking-[0.13em] text-[color:var(--deep-teal)]">Estrategia · promoción · comunicación</p><h3 className="display-type mt-2 text-3xl md:text-4xl">Propuestas de campañas y proyectos</h3></div></div>
        <div className="grid gap-4 lg:grid-cols-3">{campaignProposals.map((proposal) => <ProposalCard key={proposal.title} proposal={proposal} />)}</div>
      </div>
      <div>
        <div className="mb-5"><p className="font-mono text-[0.6rem] uppercase tracking-[0.13em] text-[color:var(--deep-teal)]">Servicio · punto de venta</p><h3 className="display-type mt-2 text-3xl md:text-4xl">Propuestas de mejora</h3></div>
        <div className="grid gap-4 lg:grid-cols-2">{improvementProposals.map((proposal) => <ProposalCard key={proposal.title} proposal={proposal} />)}</div>
      </div>
    </div>
  );
}
