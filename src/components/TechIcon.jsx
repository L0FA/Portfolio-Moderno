// El SVG de Simple Icons se usa como máscara: toma el color del texto en los dos temas (y el acento en hover).
export const TechIcon = ({ slug, className = "size-4" }) => (
  <span
    aria-hidden="true"
    className={`${className} shrink-0 bg-current`}
    style={{ mask: `url(https://cdn.simpleicons.org/${slug}) center / contain no-repeat` }}
  />
);
