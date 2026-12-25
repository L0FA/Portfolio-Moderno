// Basado en "Orbiting Skills" de Sera UI (https://21st.dev/@olovajs/components/orbiting-skills),
// reescrito con CSS (sin re-render por frame), tokens del sitio y tamaños relativos para mobile.
// Cada nodo es un botón: al tocarlo, el nombre y el área aparecen en grande a la derecha del sistema.
import { Code } from "lucide-react";
import { useState } from "react";
import { Decode } from "@/components/Decode";
import { TechIcon } from "@/components/TechIcon";
import { stack } from "@/data/portfolio";

// Un nodo por ícono; las tecnologías que comparten logo (React / React Native) se muestran juntas.
const porIcono = new Map();
for (const s of stack)
  for (const i of s.items.filter((x) => x.icono)) {
    const n = porIcono.get(i.icono);
    if (n) n.nombres.push(i.nombre);
    else porIcono.set(i.icono, { icono: i.icono, nombres: [i.nombre], area: s.area });
  }
const nodos = [...porIcono.values()];
const anillos = [
  { size: 44, dur: 50, nodos: nodos.slice(0, 5) },
  { size: 72, dur: 70, nodos: nodos.slice(5, 13), reverse: true },
  { size: 100, dur: 90, nodos: nodos.slice(13) },
];

export const OrbitingStack = () => {
  const [sel, setSel] = useState(null);
  return (
    <div className="flex flex-col items-center gap-8 sm:flex-row sm:gap-10">
      {/* El ancho deja margen para la mitad de nodo que sobresale del anillo exterior */}
      <div className="orbit-wrap relative aspect-square w-[calc(100%-2.5rem)] max-w-[22rem] shrink-0">
        {/* Centro: halo en el acento */}
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-14 -translate-1/2 items-center justify-center rounded-full border border-primary/40 bg-surface">
          <span className="absolute inset-0 rounded-full bg-primary/25 blur-xl" />
          <Code size={24} className="relative text-primary" />
        </div>

        {anillos.map((a) => (
          <div
            key={a.size}
            // pointer-events-none: cada anillo cubre todo su círculo y el exterior taparía los nodos de adentro
            className={`orbit pointer-events-none absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-border ${a.reverse ? "orbit-rev" : ""}`}
            style={{
              width: `${a.size}%`,
              height: `${a.size}%`,
              "--dur": `${a.dur}s`,
              background: "radial-gradient(circle, transparent 62%, color-mix(in srgb, var(--color-primary) 7%, transparent))",
            }}
          >
            {a.nodos.map((n, i) => {
              const ang = (i / a.nodos.length) * 2 * Math.PI;
              const activo = sel?.icono === n.icono;
              return (
                // El nodo contragira para quedar derecho.
                <button
                  key={n.icono}
                  type="button"
                  aria-label={n.nombres.join(" / ")}
                  aria-pressed={activo}
                  onClick={() => setSel(n)}
                  className={`orbit-item pointer-events-auto absolute flex size-9 -translate-1/2 items-center justify-center rounded-full border bg-surface transition-[scale,color,border-color] duration-300 hover:scale-125 hover:border-primary/50 hover:text-primary ${
                    activo ? "scale-125 border-primary text-primary" : "border-border text-muted-foreground"
                  }`}
                  style={{ left: `${50 + 50 * Math.cos(ang)}%`, top: `${50 + 50 * Math.sin(ang)}%` }}
                >
                  <TechIcon slug={n.icono} />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Ficha del nodo elegido; aria-live para que el lector de pantalla la anuncie */}
      <div aria-live="polite" className="min-h-28 w-full text-center sm:w-48 sm:text-left">
        {sel ? (
          <div key={sel.icono} className="animate-rise">
            <TechIcon slug={sel.icono} className="mx-auto mb-4 block size-10 text-primary sm:mx-0" />
            <p className="text-3xl leading-tight font-semibold tracking-tight text-balance">{sel.nombres.join(" / ")}</p>
            <Decode as="p" text={sel.area} className="mt-3 font-mono text-xs uppercase tracking-widest text-primary" />
          </div>
        ) : (
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Tocá un nodo para ver qué es</p>
        )}
      </div>
    </div>
  );
};
