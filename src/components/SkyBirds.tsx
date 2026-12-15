interface BirdSpec {
  id: number;
  top: string;
  delay: string;
  duration: string;
  scale: number;
  opacity: number;
}

const DEFAULT_BIRDS: BirdSpec[] = [
  { id: 1, top: '12%', delay: '0s', duration: '18s', scale: 1, opacity: 0.78 },
  { id: 2, top: '17%', delay: '-4.5s', duration: '21s', scale: 0.78, opacity: 0.65 },
  { id: 3, top: '9%', delay: '-9s', duration: '24s', scale: 0.62, opacity: 0.55 },
  { id: 4, top: '21%', delay: '-13s', duration: '19.5s', scale: 0.85, opacity: 0.7 },
  { id: 5, top: '14%', delay: '-16.5s', duration: '22.5s', scale: 0.55, opacity: 0.5 },
];

export default function SkyBirds({ className = 'hero-birds' }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      {DEFAULT_BIRDS.map((bird, idx) => (
        <div
          key={bird.id}
          className="hero-bird"
          style={{
            top: bird.top,
            animationDuration: bird.duration,
            animationDelay: bird.delay,
            opacity: bird.opacity,
            ['--bird-scale' as string]: bird.scale,
          }}
        >
          <svg
            className="hero-bird-svg"
            viewBox="0 0 40 20"
            style={{ animationDelay: `${idx * -0.18}s` }}
          >
            <path
              className="bird-wing bird-wing-left"
              d="M20 12 Q12 2 2 8 Q11 8 19 13 Z"
              fill="#8a4b1f"
            />
            <path
              className="bird-wing bird-wing-right"
              d="M20 12 Q28 2 38 8 Q29 8 21 13 Z"
              fill="#8a4b1f"
            />
            <ellipse cx="20" cy="12.5" rx="2.4" ry="1.1" fill="#6f3812" />
          </svg>
        </div>
      ))}
    </div>
  );
}
