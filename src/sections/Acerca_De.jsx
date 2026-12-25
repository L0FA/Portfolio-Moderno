import { Decode } from "@/components/Decode";
import { OrbitingStack } from "@/components/OrbitingStack";
import { Section } from "@/components/Section";
import { TechIcon } from "@/components/TechIcon";
import { perfil, stack } from "@/data/portfolio";

export const Acerca_De = () => (
  <Section id="sobre-mi" eyebrow="Sobre mí" title="Pensamiento lógico, foco en resultados concretos">
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
      <div className="space-y-4 text-base leading-7 text-muted-foreground">
        {perfil.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <OrbitingStack />
    </div>

    {/* La órbita es decorativa; el detalle por área es el contenido real (y lo que leen los lectores de pantalla). */}
    <dl className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {stack.map((s) => (
        <div key={s.area}>
          <Decode as="dt" text={s.area} className="font-mono text-xs uppercase tracking-widest text-muted-foreground" />
          <dd className="mt-4">
            <ul className="space-y-2 text-base">
              {s.items.map((i) => (
                <li key={i.nombre} className="flex items-center gap-3 transition-colors hover:text-primary">
                  {i.icono ? <TechIcon slug={i.icono} /> : <span aria-hidden="true" className="size-4 shrink-0" />}
                  {i.nombre}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);
