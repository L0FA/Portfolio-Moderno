# Portfolio — Santiago López Fabbri

Portfolio personal de desarrollador Full Stack. En producción en [portfolioslf.com](https://portfolioslf.com).

**Stack:** React 19, Vite, Tailwind CSS 4, EmailJS, lucide-react.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist
npm run lint
```

El formulario de contacto necesita un `.env` con:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

La plantilla de EmailJS usa las variables `{{Nombre}}`, `{{Email}}` y `{{Mensaje}}`.

## Proyectos (sincronizados con GitHub)

La grilla se arma sola desde GitHub: `scripts/sync-github.mjs` corre antes de cada `dev`/`build` y escribe `src/data/github.json` (no se versiona). En CI corre además una vez por día, así un repo nuevo o actualizado aparece sin tocar este repo.

- Repos públicos: aparecen todos (sin forks ni el repo de perfil).
- Repos privados: solo si tienen *homepage* (sitio publicado). El código privado nunca se linkea.
- Ocultar uno hasta que esté pulido: topic `oculto` en el repo de GitHub, o `oculto: true` en su entrada de `src/data/portfolio.js`.
- Mejorar la tarjeta: en `proyectos` de `portfolio.js`, una entrada con `gh: "<nombre-del-repo>"` pisa lo que trae GitHub (`title`, `summary`, `highlights`, `tags`, `image`, `fecha`, `status`). La captura va en `src/assets/projects/<nombre>.webp` (16:9); sin ella se usa la vista previa del repo.

Token: en local se usa el de `gh auth login`; en CI, el secret `GH_PORTFOLIO_TOKEN` (fine-grained, solo lectura, permiso *Metadata* sobre todos tus repos). Sin él, el deploy falla en vez de publicar un portfolio vacío.

## Experiencia y certificaciones (desde LinkedIn)

LinkedIn no ofrece API para leer el propio perfil, así que se importa el export oficial:

1. LinkedIn → Configuración → Privacidad de datos → Obtener una copia de tus datos.
2. Descomprimí el archivo y corré `npm run linkedin -- <carpeta>`.
3. Revisá el diff de `src/data/linkedin.json` y commiteá.

Las entradas de `experiencia` en `portfolio.js` pisan a la de LinkedIn de la misma empresa (tu texto y tecnologías ganan); lo nuevo aparece con el texto de LinkedIn. Las certificaciones se muestran al final de Experiencia.

## Bio y stack

La bio (`perfil.bio`) y el stack (`stack`) están en `portfolio.js`. Para sumar una tecnología: `{ nombre, icono }`, con `icono` = slug de [simpleicons.org](https://simpleicons.org). Aparece en la lista y en la órbita de "Sobre mí".

## Estructura

```
src/
  data/portfolio.js   contenido del sitio
  components/         Button, Section, Tag
  layout/             Navbar, Footer
  sections/           Hero, Proyectos, Experiencia, Acerca_De, Testimonios, Contacto
  index.css           tokens de diseño (colores, fuentes)
public/               CV, foto, capturas, favicon, imagen Open Graph
```

## Sistema de diseño

- Espaciado en escala de 4 px (unidades de Tailwind).
- Un único radio (`rounded-lg`) para tarjetas, botones, inputs y etiquetas.
- Un acento (`--color-primary`); sin sombras ni gradientes.
- Tipografía: Geist para texto, Geist Mono para etiquetas y metadatos.
