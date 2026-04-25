export default function HudRing() {
  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      <div
        className="absolute rounded-full hud-ring-spin"
        style={{
          width: '78vmin',
          height: '78vmin',
          border: '1px solid var(--neon-current)',
          opacity: 0.45,
          boxShadow:
            '0 0 80px var(--neon-current), inset 0 0 60px color-mix(in srgb, var(--neon-current) 12%, transparent)',
        }}
      />
      <div
        className="absolute rounded-full hud-ring-spin-rev"
        style={{
          width: '54vmin',
          height: '54vmin',
          border: '1px solid var(--neon-current)',
          opacity: 0.28,
        }}
      />
      <div
        className="absolute rounded-full hud-ring-spin"
        style={{
          width: '32vmin',
          height: '32vmin',
          border: '1px dashed var(--neon-current)',
          opacity: 0.18,
          animationDuration: '120s',
        }}
      />
    </div>
  )
}
