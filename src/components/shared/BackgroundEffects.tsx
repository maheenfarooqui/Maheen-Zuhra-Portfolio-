"use client";

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-bg" />

      {/* Particles */}
      <div className="absolute inset-0">
        {/* Phase 2 */}
      </div>

      {/* Aurora */}
      <div className="absolute inset-0">
        {/* Phase 3 */}
      </div>

      {/* Noise */}
      <div className="absolute inset-0">
        {/* Phase 4 */}
      </div>

      {/* Shooting Star */}
      <div className="absolute inset-0">
        {/* Phase 5 */}
      </div>
    </div>
  );
}

