export default function SceneFallback() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(91,155,255,0.34),rgba(22,184,166,0.14)_48%,transparent_72%)] blur-2xl" />
        <div className="absolute inset-[14%] rounded-full border border-accent-400/25" />
        <div className="absolute inset-[26%] rounded-full border border-teal-300/25" />
        <div className="absolute inset-[38%] rounded-full bg-[radial-gradient(circle_at_34%_28%,#EAF3FF,#5B9BFF_42%,#123B68_72%,#081B33_100%)] shadow-[0_0_90px_rgba(37,99,235,0.4)]" />
      </div>
    </div>
  );
}
