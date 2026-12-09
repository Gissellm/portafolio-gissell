import DocumentLinks from "@/components/portfolio/document-links";

export default function BrandIdentityGallery() {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-[color:var(--border)] bg-[color:var(--cream)]" data-reveal>
      <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
        <div className="flex min-h-64 flex-col justify-between bg-[color:var(--ink-night)] p-7 text-[color:var(--cream)] md:p-9">
          <div className="flex items-center justify-between gap-3"><span className="rounded-full border border-white/25 px-3 py-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/75">Propuesta académica</span><span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">Bisutería experimental</span></div>
          <div className="mt-10"><p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[color:var(--clay)]">Manual de identidad corporativa</p><h3 className="display-type mt-3 text-4xl tracking-[0.04em] md:text-5xl">ASTRALISIS</h3><p className="mt-2 max-w-sm text-sm leading-relaxed text-white/65">Sistema visual y verbal desarrollado para una propuesta de marca juvenil, auténtica y experimental.</p></div>
        </div>
        <div className="p-6 md:p-9">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[color:var(--deep-teal)]">Lo que documenta el manual</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Imagotipo, proporciones y área de seguridad.",
              "Tamaño mínimo y usos correctos de la marca.",
              "Paleta de tonos oscuros y malva.",
              "Tipografías Amoresa y Calibri.",
            ].map((item) => <li className="rounded-xl bg-[color:var(--paper)] p-4 text-sm leading-relaxed" key={item}>{item}</li>)}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-[color:var(--muted-foreground)]">El perfil corporativo y el plan de comunicación complementan este caso. Se identifica como trabajo académico, no como identidad comercial implementada.</p>
          <div className="mt-6">
            <DocumentLinks documents={[
              { label: "Manual de identidad corporativa", href: "https://drive.google.com/file/d/109_gB9DvYL5gelMGljRVYw5OJmBAalVW/view?usp=drive_link" },
              { label: "Perfil e identificación corporativa", href: "https://drive.google.com/file/d/1dGfFFvGVm6QvUMnzsDTaaX5aDftnXkmY/view?usp=drive_link" },
              { label: "Plan de comunicación", href: "https://drive.google.com/file/d/126Son076vFKfuWWr6CitQYqFP7_HHUyJ/view?usp=drive_link" },
            ]} heading="Consultar el caso ASTRALISIS" />
          </div>
        </div>
      </div>
    </article>
  );
}
