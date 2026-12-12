// A drawn dashboard layout, not a product screenshot, so no company data is shown.
const Line = ({ className }: { className: string }) => (
  <span className={`block h-1.5 rounded-full ${className}`} />
);

const curves = [
  "M0 80 C40 70 60 30 100 40 S170 75 210 45 S270 10 300 20",
  "M0 60 C40 85 80 70 120 50 S180 20 220 35 S270 55 300 30",
  "M0 85 C50 80 70 60 110 65 S180 30 220 40 S280 20 300 10",
];

const DashboardPreview = ({ variant }: { variant: number }) => {
  const curve = curves[variant % curves.length];
  return (
    <div aria-hidden className="flex overflow-hidden rounded-2xl border border-white/10 bg-ink">
      <div className="hidden w-14 shrink-0 space-y-4 border-r border-white/10 p-4 sm:block">
        <span className="block h-6 w-6 rounded-lg bg-lime" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Line key={i} className={i === variant % 5 ? "bg-white/70" : "bg-white/15"} />
        ))}
      </div>
      <div className="flex-1 space-y-3 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <Line className="w-24 bg-white/60" />
          <span className="h-6 w-6 rounded-full bg-iris" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {["bg-lime", "bg-iris", "bg-sky-400"].map((dot, i) => (
            <div key={dot} className="space-y-2 rounded-xl bg-panel p-3">
              <span className={`block h-2 w-2 rounded-full ${dot}`} />
              <Line className={(i + variant) % 2 ? "w-3/4 bg-white/50" : "w-1/2 bg-white/50"} />
              <Line className="w-full bg-white/10" />
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-panel p-3">
          <svg viewBox="0 0 300 100" className="h-28 w-full" preserveAspectRatio="none">
            <path d={`${curve} V100 H0 Z`} className="fill-iris/15" />
            <path d={curve} fill="none" className="stroke-iris" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="space-y-2.5 rounded-xl bg-panel p-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="h-4 w-4 rounded-full bg-white/15" />
              <Line className="flex-1 bg-white/10" />
              <span className={`h-3 w-9 rounded-full ${(i + variant) % 3 ? "bg-lime/40" : "bg-amber-400/40"}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;
