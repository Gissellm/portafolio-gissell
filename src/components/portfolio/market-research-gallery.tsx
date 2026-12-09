import DocumentLinks from "@/components/portfolio/document-links";

const researchCases = [
  {
    number: "01", label: "Mercadotecnia verde", title: "Mercadotecnia verde incierta",
    question: "¿Cómo influye la percepción del greenwashing en la confianza hacia una marca y en la intención de compra?",
    audience: "Estudiantes universitarios de 18 a 25 años del Área Metropolitana de Guadalajara; verano de 2026.",
    method: "Investigación documental e instrumento de medición. El informe incluye un anexo con respuestas de 10 participantes.",
    finding: "El estudio pone el foco en la distancia entre una promesa ambiental y la evidencia que la respalda.",
    documents: [{ label: "Consultar investigación", href: "https://drive.google.com/file/d/1XJdDGVzeTD0k5LmPVCwTsgE2t2bAASDv/view?usp=drive_link" }],
  },
  {
    number: "02", label: "Investigación cualitativa", title: "Rufus: propuesta de turno nocturno",
    question: "¿Hay oportunidad para diversificar un restaurante de desayunos con un concepto nocturno de bar y snacks?",
    audience: "Personas de 24 a 37 años que frecuentan zonas de vida nocturna.",
    method: "Estudio exploratorio con 20 entrevistas a profundidad semiestructuradas.",
    finding: "Las entrevistas reportan interés por espacios cómodos y tranquilos, y por validar visualmente el lugar antes de visitarlo.",
    documents: [{ label: "Consultar investigación", href: "https://drive.google.com/file/d/1dS16p0kwvlKsntE2By_3rbUBaPxkXE1T/view?usp=drive_link" }],
  },
  {
    number: "03", label: "Comportamiento del consumidor", title: "La viralización de la Fórmula 1",
    question: "¿Qué factores sociales, culturales y digitales acercan a jóvenes nuevos a la Fórmula 1?",
    audience: "Jóvenes interesados en contenido deportivo y comunidades de fans.",
    method: "Enfoque cualitativo con entrevistas exhaustivas a seguidores de la F1.",
    finding: "El análisis destaca el contenido viral, las historias de pilotos, los creadores y los grupos de referencia como puertas de entrada al deporte.",
    documents: [
      { label: "Estudio sobre viralización", href: "https://drive.google.com/file/d/1lobPMy_60sjs-QouEZZYEi3MvCiaHF6P/view?usp=drive_link" },
      { label: "Análisis complementario", href: "https://drive.google.com/file/d/1lx5wLf16tXkKcXfrTtHwk1Kz4u7IYydY/view?usp=drive_link" },
    ],
  },
];

export default function MarketResearchGallery() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {researchCases.map((researchCase) => (
        <article className="group flex h-full flex-col rounded-2xl border border-[color:var(--border)] bg-[color:var(--cream)] p-5 transition-transform hover:-translate-y-1 md:p-6" data-reveal key={researchCase.number}>
          <div className="flex items-start justify-between gap-4 border-b border-[color:var(--border)] pb-3">
            <span className="font-mono text-xs text-[color:var(--deep-teal)]">{researchCase.number} / 03</span>
            <span className="max-w-[65%] text-right font-mono text-[0.56rem] uppercase tracking-[0.1em] text-[color:var(--terra-ink)]">{researchCase.label}</span>
          </div>
          <h3 className="display-type mt-5 text-2xl leading-tight md:text-3xl">{researchCase.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted-foreground)]">{researchCase.question}</p>
          <dl className="mt-5 space-y-3 border-t border-[color:var(--border)] pt-4">
            <div><dt className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[color:var(--terra-ink)]">Público y alcance</dt><dd className="mt-1 text-xs leading-relaxed text-[color:var(--muted-foreground)]">{researchCase.audience}</dd></div>
            <div><dt className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[color:var(--terra-ink)]">Método</dt><dd className="mt-1 text-xs leading-relaxed text-[color:var(--muted-foreground)]">{researchCase.method}</dd></div>
          </dl>
          <div className="mt-4 rounded-xl bg-[color:var(--paper)] p-4">
            <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[color:var(--deep-teal)]">Lectura mercadológica</p>
            <p className="mt-2 text-xs leading-relaxed text-[color:var(--foreground)]">{researchCase.finding}</p>
          </div>
          <div className="mt-auto pt-5"><DocumentLinks documents={researchCase.documents} heading="Texto de consulta" /></div>
        </article>
      ))}
    </div>
  );
}
