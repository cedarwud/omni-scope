// Decorative only. Generate one deterministic background instead of 180
// independently animated DOM elements; it does not wake the scene renderer.
function createStarBackground(count: number): string {
  let seed = 12345;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const stars = Array.from({ length: count }, () =>
    `<circle cx="${(random() * 1200).toFixed(1)}" cy="${(random() * 800).toFixed(1)}" r="${(0.5 + random() * 1.1).toFixed(1)}" opacity="${(0.3 + random() * 0.65).toFixed(2)}"/>`
  ).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" fill="white">${stars}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const STARS = createStarBackground(180);

export function Starfield() {
  return <div className="starfield" aria-hidden="true" style={{ backgroundImage: STARS }} />;
}
