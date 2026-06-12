interface DashboardHeaderProps {
  isRunning: boolean;
  currentTime: string;
}

export function DashboardHeader({
  isRunning,
  currentTime,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950 text-white shadow-sm">
      <div className="mx-auto max-w-[1760px] px-5 py-4 text-right sm:px-8 lg:px-10">
        <p className="text-sm text-emerald-100">التوأم الرقمي الذكي</p>
        <h1 className="text-2xl font-black leading-tight">لوحة التحكم</h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          <span className="inline-flex items-center gap-2 font-bold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.9)]" />
            {isRunning ? "محاكاة نشطة" : "النظام يعمل"}
          </span>
          <span className="font-bold text-slate-200">
            الوقت الحالي: {currentTime || "جاري التحديث"}
          </span>
        </div>
      </div>
    </header>
  );
}
