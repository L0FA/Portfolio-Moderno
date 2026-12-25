import { ArrowUpRight, Github, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { Decode } from "@/components/Decode";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { Tag } from "@/components/Tag";
import { redes } from "@/data/portfolio";
import { proyectos } from "@/data/proyectos";

// Guarda la posición del cursor en variables CSS: el borde iluminado (.spotlight) la sigue y,
// con mouse, la tarjeta se inclina hasta 4° hacia el cursor (.tilt). En táctil no se inclina.
const track = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  if (e.pointerType !== "mouse") return;
  el.style.setProperty("--ry", `${(x / r.width - 0.5) * 8}deg`);
  el.style.setProperty("--rx", `${(0.5 - y / r.height) * 8}deg`);
};
const untilt = (e) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

const ext = { target: "_blank", rel: "noopener noreferrer" };

// "AAAA-MM-DD" se interpreta en UTC, por eso el formato también usa UTC.
const mesAnio = new Intl.DateTimeFormat("es-AR", { month: "short", year: "numeric", timeZone: "UTC" });

// Globito chico sobre el link: el contenedor centra, el hijo anima (rise usa transform y pisaría el centrado).
const YaEstasAhi = () => (
  <span role="status" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2">
    <span className="animate-rise block whitespace-nowrap rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs font-normal text-foreground [animation-duration:300ms]">
      <Decode text="Ya estás ahí" />
    </span>
  </span>
);

const ProjectCard = ({ p, delay }) => {
  const [loaded, setLoaded] = useState(!p.image); // sin imagen no hay nada que esperar
  const [open, setOpen] = useState(false); // en pantallas táctiles el overlay se abre tocando la imagen
  const [aviso, setAviso] = useState(null); // { en: "overlay" | "link", n } para el proyecto que es este sitio
  const hasLinks = Boolean(p.demo || p.repo);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 2500);
    return () => clearTimeout(t);
  }, [aviso]);

  // Si el proyecto es este mismo sitio, "Ver sitio" no navega: muestra el aviso donde se hizo clic.
  const demoProps = (en) =>
    p.esteSitio
      ? {
          href: p.demo,
          onClick: (e) => {
            e.preventDefault();
            e.stopPropagation(); // que no cierre el overlay en mobile
            setAviso({ en, n: Date.now() });
          },
        }
      : { href: p.demo, ...ext };

  return (
    <Reveal
      as="article"
      delay={delay}
      onPointerMove={track}
      onPointerLeave={untilt}
      className="spotlight tilt group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface focus-within:border-primary/40"
    >
      {/* El fondo hace de skeleton hasta que carga la imagen */}
      <div
        className={`group/img relative aspect-video overflow-hidden border-b border-border bg-surface-2 ${
          loaded ? "" : "animate-pulse"
        } ${hasLinks ? "cursor-pointer" : ""}`}
        onClick={hasLinks ? () => setOpen((v) => !v) : undefined}
      >
        {/* Sin captura ni vista previa de GitHub (repos privados): el nombre sobre el fondo hace de portada */}
        {!p.image && (
          <span aria-hidden="true" className="cover-placeholder absolute inset-0 flex items-center justify-center p-6 text-center font-mono text-2xl text-foreground transition-transform duration-700 group-hover:scale-[1.02]">
            {p.title}
          </span>
        )}
        <img
          hidden={!p.image}
          src={p.image}
          alt={`Captura de ${p.title}`}
          loading="lazy"
          width="1280"
          height="720"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`h-full w-full object-cover object-top transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.02] ${
            loaded ? "opacity-100" : "opacity-0"
          } ${open ? "blur-[2px]" : "group-hover/img:blur-[2px]"}`}
        />

        {hasLinks && (
          <div
            className={`absolute inset-0 flex items-center justify-center gap-4 bg-background/70 transition-opacity duration-300 group-hover/img:pointer-events-auto group-hover/img:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100 ${
              open ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            {p.demo && (
              <Button
                {...demoProps("overlay")}
                className="group/btn relative translate-y-1 transition-[transform,background-color] duration-300 group-hover/img:translate-y-0"
              >
                {aviso?.en === "overlay" && <YaEstasAhi key={aviso.n} />}
                Ver sitio
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Button>
            )}
            {p.repo && (
              <Button
                href={p.repo}
                {...ext}
                variant="secondary"
                className="translate-y-1 bg-surface transition-[transform,background-color,border-color] delay-75 duration-300 group-hover/img:translate-y-0"
              >
                <Github size={16} /> Código
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-2">
          <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground">
            <Decode text={mesAnio.format(new Date(p.fecha))} />
            {p.actualizado && p.actualizado.slice(0, 7) !== p.fecha.slice(0, 7) && (
              <>
                <span aria-hidden="true">·</span>
                <Decode text={`actualizado ${mesAnio.format(new Date(p.actualizado))}`} />
              </>
            )}
            {p.status && (
              <>
                <span aria-hidden="true">·</span>
                <Lock size={12} aria-hidden="true" />
                <Decode text={p.status} />
              </>
            )}
          </p>
          <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
        </div>
        <p className="text-base leading-7 text-muted-foreground">{p.summary}</p>
        <ul className="space-y-2 text-sm leading-6">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span
                className="mt-2.5 h-px w-3 shrink-0 bg-primary transition-[width] duration-500 group-hover:w-4"
                aria-hidden="true"
              />
              {h}
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
          {p.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>

        {hasLinks && (
          <div className="mt-auto flex gap-6 pt-2 text-sm font-medium">
            {p.demo && (
              <a {...demoProps("link")} className="group/link relative inline-flex items-center gap-1 text-primary hover:text-primary-hover">
                {aviso?.en === "link" && <YaEstasAhi key={aviso.n} />}
                <span className="link-draw">Ver sitio</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            )}
            {p.repo && (
              <a href={p.repo} {...ext} className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                <Github size={16} /> <span className="link-draw">Código</span>
              </a>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
};

export const Proyectos = () => {
  const github = redes.find((r) => r.label === "GitHub").href;
  return (
    <Section
      id="proyectos"
      eyebrow="Proyectos"
      title="Trabajo reciente"
      intro="Aplicaciones que diseñé y desarrollé de punta a punta: arquitectura, backend, interfaz y deploy."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {proyectos.map((p, i) => (
          <ProjectCard key={p.gh ?? p.title} p={p} delay={(i % 2) * 100} />
        ))}
      </div>
      <a
        href={github}
        {...ext}
        className="group mt-12 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="link-draw">Más proyectos en GitHub</span>
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </Section>
  );
};
