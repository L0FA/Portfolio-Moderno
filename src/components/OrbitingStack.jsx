// Basado en "Orbiting Skills" de Sera UI (https://21st.dev/@olovajs/components/orbiting-skills),
// reescrito con CSS (sin re-render por frame), tokens del sitio y tamaños relativos para mobile.
import { Code } from "lucide-react";
import { TechIcon } from "@/components/TechIcon";
import { stack } from "@/data/portfolio";

// Un ícono por tecnología (React y React Native comparten logo), repartidos de adentro hacia afuera.
const items = [...new Map(stack.flatMap((s) => s.items).filter((i) => i.icono).map((i) => [i.icono, i])).values()];
const anillos = [
  { size: 44, dur: 50, items: items.slice(0, 5) },
  { size: 72, dur: 70, items: items.slice(5, 13), reverse: true },
  { size: 100, dur: 90, items: items.slice(13) },
];

export const OrbitingStack = () => (
  <div aria-hidden="true" className="orbit-wrap relative mx-auto aspect-square w-full max-w-[26rem]">
    {/* Centro: halo en el acento */}
    <div className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full border border-primary/40 bg-surface">
      <span className="absolute inset-0 rounded-full bg-primary/25 blur-xl" />
      <Code size={28} className="relative text-primary" />
    </div>

    {anillos.map((a) => (
      <div
        key={a.size}
        className={`orbit absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-border ${a.reverse ? "orbit-rev" : ""}`}
        style={{
          width: `${a.size}%`,
          height: `${a.size}%`,
          "--dur": `${a.dur}s`,
          background: "radial-gradient(circle, transparent 62%, color-mix(in srgb, var(--color-primary) 7%, transparent))",
        }}
      >
        {a.items.map((it, i) => {
          const ang = (i / a.items.length) * 2 * Math.PI;
          return (
            // El ícono contragira para quedar derecho; la etiqueta aparece al pasar el mouse.
            <span
              key={it.icono}
              className="orbit-item group/chip absolute flex size-9 -translate-1/2 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-[scale,color,border-color] duration-300 hover:scale-125 hover:border-primary/50 hover:text-primary"
              style={{ left: `${50 + 50 * Math.cos(ang)}%`, top: `${50 + 50 * Math.sin(ang)}%` }}
            >
              <TechIcon slug={it.icono} />
              <span className="pointer-events-none absolute top-full mt-2 whitespace-nowrap rounded-lg border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground opacity-0 transition-opacity group-hover/chip:opacity-100">
                {it.nombre}
              </span>
            </span>
          );
        })}
      </div>
    ))}
  </div>
);
