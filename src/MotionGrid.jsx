// A 45deg line pattern only tiles without seams when the tile is spacing * √2
const SPACING = 20;
const TILE = SPACING * Math.SQRT2;

const css = `
.motion-grid {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.motion-grid__lines {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-size: ${TILE}px ${TILE}px;
  animation: motion-grid-move var(--speed) linear infinite;
}
@keyframes motion-grid-move {
  to { background-position: ${TILE}px ${TILE}px; }
}
@media (prefers-reduced-motion: reduce) {
  .motion-grid__lines { animation: none; }
}
`;

function MotionGrid({
  speed = "7s",
  purple = "124, 106, 247",
  teal = "20, 184, 166",
  opacity = 0.15,
  backgroundColor = "#09090f",
}) {
  const stripes = (angle, color) =>
    `repeating-linear-gradient(${angle}deg, rgba(${color}, ${opacity}) 0 1px, transparent 1px ${SPACING}px)`;

  return (
    <div
      className="motion-grid"
      aria-hidden="true"
      style={{
        backgroundColor,
        backgroundImage: `
          radial-gradient(90% 90% at 0% 100%, rgba(${purple}, 0.2), transparent 70%),
          radial-gradient(90% 90% at 100% 0%, rgba(${teal}, 0.18), transparent 70%)
        `,
      }}
    >
      <style>{css}</style>
      <div
        className="motion-grid__lines"
        style={{
          "--speed": speed,
          backgroundImage: `${stripes(45, purple)}, ${stripes(-45, teal)}`,
        }}
      />
    </div>
  );
}

export default MotionGrid;