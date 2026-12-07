/* One restrained atmosphere for the entire portfolio: midnight navy and icy silver only. */
export default function Backdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundColor: '#07162E',
        backgroundImage: [
          'radial-gradient(ellipse at 50% 34%, rgba(232,238,247,.30), transparent 44%)',
          'radial-gradient(ellipse at 8% 78%, rgba(232,238,247,.13), transparent 36%)',
          'radial-gradient(ellipse at 92% 72%, rgba(232,238,247,.16), transparent 38%)',
          'repeating-linear-gradient(90deg, rgba(232,238,247,.11) 0px, rgba(232,238,247,.035) 2px, transparent 5px, transparent 11px)',
          'linear-gradient(180deg, #07162E 0%, #0B1D38 48%, #07162E 100%)',
        ].join(', '),
        backgroundBlendMode: 'screen, screen, screen, soft-light, normal',
      }}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(232,238,247,.16) 24%, transparent 48%, rgba(232,238,247,.12) 78%, transparent 100%)',
          filter: 'blur(42px)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(7,22,46,.04), transparent 35%, rgba(7,22,46,.28))',
        }}
      />
    </div>
  );
}
