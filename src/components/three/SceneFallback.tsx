export default function SceneFallback() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-[min(72vw,420px)] w-[min(72vw,420px)]">
        <div className="absolute inset-0 rounded-full bg-[#C5F36B]/10 blur-3xl" />
        <div className="absolute inset-[12%] rounded-[42%] border border-[#C5F36B]/35 rotate-12" />
        <div className="absolute inset-[23%] rounded-[38%] border border-[#F4EDE0]/20 -rotate-12" />
        <div className="absolute inset-[31%] rounded-[42%] border border-[#C5F36B]/45 rotate-45" />
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5F36B] shadow-[0_0_55px_18px_rgba(197,243,107,.3)]" />
        {Array.from({length:24},(_,i)=><span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-[#C5F36B]/90" style={{left:(50+Math.cos(i*2.4)*(22+(i%4)*5))+'%',top:(50+Math.sin(i*2.4)*(22+(i%4)*5))+'%'}} />)}
      </div>
    </div>
  );
}
