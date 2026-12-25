// Trayectoria final: lo importado de LinkedIn (linkedin.json, lo genera `npm run linkedin`) más `experiencia`
// de portfolio.js. Una entrada manual cuya empresa coincide con una de LinkedIn la reemplaza (tu texto gana);
// si no coincide sola, poné en la manual `linkedin: "<nombre exacto de la empresa en LinkedIn>"`.
// Lo nuevo de LinkedIn que no tenga entrada manual aparece con el texto de LinkedIn.
import linkedin from "./linkedin.json";
import { experiencia as manuales } from "./portfolio";

// "Administración Mabresama (por períodos)" y "Universidad Tecnológica Nacional — FRBA" → solo el nombre base.
const clave = (s = "") =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/\s+[—–-]\s|\(/)[0].trim();
const coincide = (m, l) => {
  const a = clave(m.linkedin ?? m.company), b = clave(l.company);
  return Boolean(a && b) && (a.startsWith(b) || b.startsWith(a));
};

const anio = (yyyymm) => yyyymm?.slice(0, 4);
const periodo = (l) => {
  const fin = l.fin ? anio(l.fin) : "Presente";
  return fin === anio(l.inicio) ? fin : `${anio(l.inicio) ?? "?"} — ${fin}`;
};

const usadas = new Set();
const importadas = [...linkedin.posiciones, ...linkedin.educacion].map((l) => {
  const m = manuales.find((x) => !usadas.has(x) && coincide(x, l));
  if (m) usadas.add(m);
  return { period: periodo(l), technologies: [], orden: l.inicio ?? "", ...l, ...m };
});

// Las manuales sin par en LinkedIn ordenan por el primer año de su `period`.
const resto = manuales.filter((m) => !usadas.has(m)).map((m) => ({ orden: m.period?.match(/\d{4}/)?.[0] ?? "", ...m }));

// Para esconder una entrada de LinkedIn sin borrarla: { company: "<empresa>", oculto: true } en `experiencia`.
// Más reciente primero por año; a igual año, la que sigue en curso arriba; después el mes (si LinkedIn lo trajo).
export const experiencia = [...importadas, ...resto].filter((e) => !e.oculto).sort(
  (a, b) =>
    b.orden.slice(0, 4).localeCompare(a.orden.slice(0, 4)) ||
    b.period.includes("Presente") - a.period.includes("Presente") ||
    b.orden.localeCompare(a.orden),
);

export const certificaciones = [...linkedin.certificaciones].sort((a, b) => (b.fecha ?? "").localeCompare(a.fecha ?? ""));
