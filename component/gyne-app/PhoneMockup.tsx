import { Activity, Bell, BookOpen, Droplets, Home, Pencil, Plus, Settings, Stethoscope } from "lucide-react";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const TODAY = 4;
const PREDICTED = [9, 10, 11, 12, 13];

const tabs = [
  { icon: Home, label: "Home", active: true },
  { icon: BookOpen, label: "Learn" },
  { icon: Stethoscope, label: "Help" },
  { icon: Activity, label: "Insights" },
  { icon: Settings, label: "Settings" },
];

// Illustrative recreation of the Gyne app home screen (cycle card, calendar, insights).
const PhoneMockup = () => (
  <div className="relative mx-auto w-[290px] sm:w-[320px] rounded-[3.25rem] border-[9px] border-gray-900 bg-gray-900 shadow-2xl">
    <div className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-gray-900" />
    <div className="overflow-hidden rounded-[2.65rem] bg-white">
      <div className="flex items-center justify-between px-6 pb-2 pt-4 text-[10px] font-semibold text-gray-700">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-3 rounded-sm border border-current" />
          <span className="h-2 w-2 rounded-full bg-current" />
        </span>
      </div>

      <div className="px-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-full bg-accent-500 text-xs font-bold text-white">
              EC
            </div>
            <div>
              <p className="text-[10px] text-gray-500">Good morning,</p>
              <p className="text-sm font-bold text-gray-900">Emily</p>
            </div>
          </div>
          <div className="grid size-9 place-items-center rounded-xl bg-accent-50 text-accent-500">
            <Bell className="size-4" />
          </div>
        </div>

        <div className="relative mt-3 overflow-hidden rounded-3xl bg-gradient-to-br from-accent-400 to-accent-500 p-4 text-white">
          <Droplets className="absolute -bottom-5 -right-3 size-24 -rotate-12 text-white/15" fill="currentColor" />
          <span className="relative inline-flex rounded-full bg-white/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest">
            Period starts in
          </span>
          <p className="relative mt-2 text-3xl font-bold tracking-tight">5 Days</p>
          <span className="relative mt-1 inline-flex rounded-full bg-accent-800/30 px-2.5 py-1 text-[9px]">
            9 Sep – 13 Sep · Predicted
          </span>
          <div className="relative mt-3 flex gap-2">
            <span className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-[9px] font-bold text-accent-500">
              <Plus className="size-3" /> Add entry
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl bg-white/20 px-3 py-1.5 text-[9px] font-bold">
              <Pencil className="size-3" /> Edit cycle
            </span>
          </div>
        </div>

        <div className="mt-3 rounded-3xl border border-gray-100 p-3">
          <p className="text-center text-xs font-bold text-gray-900">September 2026</p>
          <div className="mt-2 grid grid-cols-7 text-center text-[8px] font-semibold text-gray-400">
            {WEEKDAYS.map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))}
          </div>
          <div className="mt-1.5 grid grid-cols-7 gap-y-1 text-center text-[8px] text-gray-600">
            {Array.from({ length: 28 }, (_, index) => index + 1).map((day) => (
              <span
                key={day}
                className={`mx-auto grid size-5 place-items-center rounded-full ${
                  day === TODAY
                    ? "bg-accent-500 font-bold text-white"
                    : PREDICTED.includes(day)
                      ? "border border-dashed border-accent-400 bg-accent-50 font-bold text-accent-500"
                      : ""
                }`}
              >
                {day}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs font-bold text-gray-900">Cycle insights</p>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[
            ["Day 12", "Current"],
            ["28 days", "Avg. cycle"],
            ["5 days", "Avg. period"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-xl bg-primary-50 px-2 py-2 text-center">
              <p className="text-[10px] font-bold text-primary-700">{value}</p>
              <p className="mt-0.5 text-[7px] uppercase tracking-wider text-primary-600/70">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 border-t border-gray-100 px-1 pb-2.5 pt-2 text-center text-[7px] font-medium text-gray-400">
        {tabs.map(({ icon: Icon, label, active }) => (
          <div key={label} className={active ? "text-accent-500" : ""}>
            <Icon className="mx-auto size-3.5" />
            <span className="mt-1 block">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default PhoneMockup;
