/* Fixed page atmosphere for the light sections: soft arctic-blue atmosphere, an
   engineering grid, a cursor-reactive spotlight and a whisper of grain.
   Dark sections paint over it with their own backgrounds. */
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-cloud">
      {/* soft arctic-blue washes */}
      <div className="aurora-a absolute -left-[16%] -top-[24%] h-[760px] w-[760px] rounded-full bg-[radial-gradient(circle,rgba(52,120,229,0.13),transparent_66%)] blur-[70px]" />
      <div className="aurora-b absolute -right-[12%] top-[8%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(168,201,255,0.12),transparent_66%)] blur-[80px]" />
      <div className="absolute bottom-[-18%] left-[26%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(52,120,229,0.08),transparent_68%)] blur-[80px]" />

      {/* engineering grid */}
      <div
        className="absolute inset-0 blue-grid opacity-70"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.5) 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, rgba(0,0,0,0.5) 55%, transparent 100%)',
        }}
      />

      {/* cursor spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(560px circle at var(--cursor-x, 50%) var(--cursor-y, 24%), rgba(52,120,229,0.08), rgba(125,137,150,0.045) 46%, transparent 72%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(37,54,77,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(37,54,77,0.10) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(300px circle at var(--cursor-x, 50%) var(--cursor-y, 24%), rgba(0,0,0,0.85), rgba(0,0,0,0.3) 55%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(300px circle at var(--cursor-x, 50%) var(--cursor-y, 24%), rgba(0,0,0,0.85), rgba(0,0,0,0.3) 55%, transparent 100%)',
        }}
      />

      {/* grain */}
      <div className="grain absolute inset-0 opacity-[0.09]" />
    </div>
  );
}
