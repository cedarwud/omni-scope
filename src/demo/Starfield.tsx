import { useMemo, type CSSProperties } from 'react';

interface StarfieldProps {
  starCount?: number;
}

interface Star {
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

interface StarStyle extends CSSProperties {
  '--star-opacity': number;
}

function createStars(count: number): Star[] {
  return Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.7 + 0.3,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 5,
  }));
}

export function Starfield({ starCount = 180 }: StarfieldProps) {
  const stars = useMemo(() => createStars(starCount), [starCount]);

  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((star, index) => (
        <span
          className="starfield__star"
          key={index}
          style={
            {
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--star-opacity': star.opacity,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            } as StarStyle
          }
        />
      ))}
    </div>
  );
}
