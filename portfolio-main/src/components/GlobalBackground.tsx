import ParticleField from "./ParticleField";

const noiseTexture =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJibGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjY1IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbHRlcj0idXJsKCNuKSIgb3BhY2l0eT0iMC4xMiIvPjwvc3ZnPg==";

const GlobalBackground = () => {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Consistent dark charcoal base – same for full page */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#0d0d0d',
          backgroundImage: `
            linear-gradient(hsla(220, 40%, 50%, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, hsla(220, 40%, 50%, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: 'min(5vw, 72px) min(5vw, 72px)',
        }}
      />

      {/* Very subtle overlay – keeps background consistent */}
      <div className="absolute inset-0 bg-white/[0.02]" />

      {/* Floating particles */}
      <ParticleField count={30} />

      {/* Noise texture – very subtle for consistent dark feel */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `url(${noiseTexture})`,
          backgroundRepeat: "repeat",
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
};

export default GlobalBackground;
