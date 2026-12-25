import { ArrowUpRight } from "lucide-react";
import { Decode } from "@/components/Decode";
import { Section } from "@/components/Section";
import { Tag } from "@/components/Tag";
import { certificaciones, experiencia } from "@/data/experiencia";
import { useScrollRail } from "@/hooks/useScrollRail";

export const Experiencia = () => {
  const { track, fill } = useScrollRail();
  return (
    <Section id="experiencia" eyebrow="Experiencia" title="Trayectoria">
      <ol ref={track} className="relative">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-border" />
        <span ref={fill} aria-hidden="true" className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-primary" />
        {experiencia.map((e) => (
          <li key={`${e.company}-${e.role}`} className="group relative grid gap-4 py-8 pl-8 md:grid-cols-[12rem_1fr] md:gap-8 md:pl-12">
            <span
              aria-hidden="true"
              data-rail-marker
              className="rail-dot absolute top-10 left-0 size-2 -translate-x-1/2 rounded-full border"
            />
            <Decode
              as="p"
              text={e.period}
              className="font-mono text-sm text-muted-foreground transition-colors duration-300 group-hover:text-primary"
            />
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{e.role}</h3>
              <p className="mt-1 text-base text-primary">{e.company}</p>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-base leading-7 text-muted-foreground">{e.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologías">
                {e.technologies.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      {certificaciones.length > 0 && (
        <div className="mt-16">
          <Decode as="h3" text="Certificaciones" className="font-mono text-xs uppercase tracking-widest text-muted-foreground" />
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {certificaciones.map((c) => (
              <li key={`${c.emisor}-${c.nombre}`} className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-6">
                <p className="text-base font-semibold tracking-tight">{c.nombre}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {c.emisor}
                  {c.fecha && ` · ${c.fecha.slice(0, 4)}`}
                </p>
                {c.codigo && (
                  <p className="font-mono text-xs text-muted-foreground">
                    ID de credencial: <span className="select-all text-foreground">{c.codigo}</span>
                  </p>
                )}
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary hover:text-primary-hover"
                  >
                    <span className="link-draw">Verificar credencial</span>
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
};
