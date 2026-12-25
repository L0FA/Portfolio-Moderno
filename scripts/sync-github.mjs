// Trae los repos de GitHub y escribe src/data/github.json, que src/data/proyectos.js combina con portfolio.js.
// Reglas: públicos todos; privados solo si tienen homepage (sitio publicado); sin forks ni el repo de perfil.
// Ocultar uno: topic "oculto" en GitHub, o `oculto: true` en su entrada de portfolio.js.
// Token: GH_PORTFOLIO_TOKEN (en CI, fine-grained de solo lectura con Metadata) o, en local, el de `gh auth token`.
import { execSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";

const OUT = new URL("../src/data/github.json", import.meta.url);
const CI = Boolean(process.env.CI);

const token = () => {
  if (process.env.GH_PORTFOLIO_TOKEN) return process.env.GH_PORTFOLIO_TOKEN;
  if (CI) return null; // en CI no se usa el gh local
  try {
    return execSync("gh auth token", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return null;
  }
};

const query = `{
  viewer {
    login
    repositories(first: 100, ownerAffiliations: OWNER, orderBy: { field: PUSHED_AT, direction: DESC }) {
      nodes {
        name description homepageUrl url isPrivate isFork createdAt pushedAt
        usesCustomOpenGraphImage openGraphImageUrl
        primaryLanguage { name }
        repositoryTopics(first: 20) { nodes { topic { name } } }
      }
    }
  }
}`;

const incluir =(r, login) =>
  !r.isFork && r.name.toLowerCase() !== login.toLowerCase() && (!r.isPrivate || Boolean(r.homepageUrl));

const mapear = (r) => {
  const topics = r.repositoryTopics.nodes.map((n) => n.topic.name);
  return {
    gh: r.name,
    summary: r.description ?? "",
    demo: r.homepageUrl || undefined,
    repo: r.isPrivate ? undefined : r.url, // el código privado no se linkea
    privado: r.isPrivate,
    fecha: r.createdAt.slice(0, 10),
    actualizado: r.pushedAt.slice(0, 10),
    topics: topics.filter((t) => t !== "oculto"),
    lenguaje: r.primaryLanguage?.name,
    oculto: topics.includes("oculto"),
    // shortcut: las imágenes de repos privados no son públicas; esos usan `image` en portfolio.js o el placeholder.
    image: r.isPrivate ? undefined : r.openGraphImageUrl,
    imagenPropia: r.usesCustomOpenGraphImage,
  };
};

const main = async () => {
  const t = token();
  if (!t) {
    if (CI) throw new Error("Falta GH_PORTFOLIO_TOKEN: no despliego un portfolio sin proyectos.");
    if (!existsSync(OUT)) writeFileSync(OUT, "[]\n");
    console.warn("sync-github: sin token (ni GH_PORTFOLIO_TOKEN ni `gh auth login`); uso el github.json que haya.");
    return;
  }
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json", "User-Agent": "portfolio-sync" },
    body: JSON.stringify({ query }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`GitHub respondió ${res.status}: ${JSON.stringify(json.errors ?? json)}`);
  const { login, repositories } = json.data.viewer;
  const repos = repositories.nodes.filter((r) => incluir(r, login)).map(mapear);
  writeFileSync(OUT, JSON.stringify(repos, null, 2) + "\n");
  console.log(`sync-github: ${repos.length} repos → src/data/github.json`);
};

main().catch((e) => {
  // En local un fallo de red no frena el dev server si ya hay datos; en CI sí frena el deploy.
  if (!CI && existsSync(OUT)) return console.warn(`sync-github: ${e.message}; sigo con el github.json existente.`);
  console.error(`sync-github: ${e.message}`);
  process.exit(1);
});
