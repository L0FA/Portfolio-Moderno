// Lista final de proyectos: lo que trae GitHub (github.json, lo genera scripts/sync-github.mjs)
// con lo escrito a mano en portfolio.js encima. Una entrada manual con `gh` pisa los campos de ese repo;
// sin `gh` es un proyecto que no está en GitHub y se muestra tal cual.
import repos from "./github.json";
import { proyectos as manuales } from "./portfolio";

// Las capturas viven en src/assets/projects: Vite les pone una huella del contenido en el nombre, así una
// captura nueva nunca queda tapada por la caché del navegador (el hosting las guarda 7 días).
// En portfolio.js se siguen escribiendo como "/projects/<nombre>.webp".
const capturas = import.meta.glob("../assets/projects/*.webp", { eager: true, query: "?url", import: "default" });
const resolverImagen = (img) => (img?.startsWith("/projects/") ? capturas[`../assets/projects/${img.slice(10)}`] ?? img : img);

// "aprende-programando" → "Aprende Programando"; las siglas ("TPM") quedan igual.
const titulo = (nombre) => nombre.split(/[-_]/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

const desdeGithub = repos.map((r) => {
  const m = manuales.find((p) => p.gh === r.gh) ?? {};
  return {
    title: titulo(r.gh),
    highlights: [],
    // shortcut: los topics de GitHub hacen de tags (máx. 6); para elegirlos bien, poné `tags` en portfolio.js.
    tags: r.topics.length ? r.topics.slice(0, 6) : r.lenguaje ? [r.lenguaje] : [],
    status: r.privado ? "Repo privado" : undefined,
    ...r,
    ...m,
    oculto: Boolean(m.oculto ?? r.oculto),
  };
});

const soloManuales = manuales.filter((p) => !p.gh);

// El más actualizado primero (último push en GitHub); sin esa fecha, la de creación. Fechas "AAAA-MM-DD".
export const proyectos = [...desdeGithub, ...soloManuales]
  .filter((p) => !p.oculto)
  .map((p) => ({ ...p, image: resolverImagen(p.image) }))
  .sort((a, b) => (b.actualizado ?? b.fecha).localeCompare(a.actualizado ?? a.fecha));
