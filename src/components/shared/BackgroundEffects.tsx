/**
 * Ambient background — static soft glows plus a handful of drifting
 * particles. Pure CSS (no JS animation loop, no animated blur filters),
 * so it costs almost nothing on the GPU/main thread.
 */
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: (i % 3) + 1,
  duration: 18 + (i % 5) * 3,
  delay: -(i % 7) * 2,
}));

export function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(600px circle at 10% 20%, rgba(255,255,255,0.05), transparent 70%), radial-gradient(700px circle at 90% 90%, rgba(255,255,255,0.035), transparent 70%)",
        }}
      />
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="bg-particle absolute rounded-full bg-white"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
