import { ArrowUpRight, FileText } from "lucide-react";

interface PortfolioDocumentLink { label: string; href: string; }
interface DocumentLinksProps { documents: PortfolioDocumentLink[]; heading?: string; }

export default function DocumentLinks({ documents, heading = "Documentos para consultar" }: DocumentLinksProps) {
  return (
    <div className="border-t border-[color:var(--border)] pt-4">
      <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[color:var(--deep-teal)]">{heading}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {documents.map((document) => {
          const isReady = document.href.toLowerCase().endsWith(".pdf") || document.href.startsWith("http");
          const content = (
            <>
              <FileText aria-hidden="true" size={14} strokeWidth={1.5} />
              {document.label}
              {isReady ? <ArrowUpRight aria-hidden="true" size={13} /> : <span className="font-mono text-[0.55rem] uppercase tracking-[0.08em]">PDF pendiente</span>}
            </>
          );
          if (!isReady) {
            return <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-dashed border-[color:var(--border)] bg-[color:var(--paper)] px-3.5 py-2 text-xs font-medium text-[color:var(--muted-foreground)]" key={document.href}>{content}</span>;
          }
          return <a className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--cream)] px-3.5 py-2 text-xs font-medium text-[color:var(--foreground)] transition-colors hover:border-[color:var(--terra)] hover:text-[color:var(--terra-ink)]" href={document.href} key={document.href} rel="noreferrer" target="_blank">{content}</a>;
        })}
      </div>
    </div>
  );
}
