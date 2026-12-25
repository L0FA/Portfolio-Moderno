// Basado en "Border Beam" de Magic UI (registry de shadcn/ui, https://magicui.design/docs/components/border-beam):
// mismo recorrido con offset-path, animado con CSS en vez de motion. El padre necesita `relative` y su radio.
export const BorderBeam = ({ size = 80, duration = 8 }) => (
  <div aria-hidden="true" className="beam-mask pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] border-2 border-transparent">
    <div
      className="beam absolute aspect-square"
      style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)`, "--dur": `${duration}s` }}
    />
  </div>
);
