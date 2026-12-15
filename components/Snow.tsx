const flakes = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  size: 4 + ((i * 5) % 6),
  delay: `${-((i * 1.7) % 14)}s`,
  duration: `${12 + ((i * 3) % 9)}s`,
  opacity: 0.35 + ((i * 7) % 5) / 10,
}));

export default function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span key={i} style={{ left: f.left, width: f.size, height: f.size, animationDelay: f.delay, animationDuration: f.duration, opacity: f.opacity }} />
      ))}
    </div>
  );
}
