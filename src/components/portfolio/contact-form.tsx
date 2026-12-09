import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

const contactOptions = [
  { label: "Escribir por correo", value: "gissell.mariscal8061@alumnos.udg.mx", href: "mailto:gissell.mariscal8061@alumnos.udg.mx", icon: Mail },
  { label: "WhatsApp", value: "33 2622 3719", href: "https://wa.me/523326223719", icon: MessageCircle },
];

export default function ContactForm() {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <p className="eyebrow !text-[color:var(--clay)]">Contacto</p>
        <h2 className="display-type mt-5 max-w-xl text-5xl text-white md:text-6xl">¿Trabajamos tu próxima campaña?</h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">Estoy abierta a prácticas profesionales, proyectos y colaboraciones en mercadotecnia, estrategia de marca y producción multimedia.</p>
      </div>
      <div className="grid content-center gap-3 sm:grid-cols-2">
        {contactOptions.map((option) => {
          const Icon = option.icon;
          return <a className="group flex min-h-32 flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.055] p-5 transition-colors hover:border-[color:var(--clay)] hover:bg-white/[0.09]" href={option.href} key={option.label}>
            <div className="flex items-center justify-between text-[color:var(--clay)]"><Icon aria-hidden="true" size={19} strokeWidth={1.5} /><ArrowUpRight aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={15} /></div>
            <div className="min-w-0"><p className="text-xs text-white/60">{option.label}</p><p className="mt-1 break-words text-sm font-semibold text-white">{option.value}</p></div>
          </a>;
        })}
      </div>
    </div>
  );
}
