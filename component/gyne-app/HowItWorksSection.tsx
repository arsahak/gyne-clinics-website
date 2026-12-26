import { ScrollMotion } from "@/component/motion";
import { Activity, Bell } from "lucide-react";
import { journey } from "./data";
import SectionHeading from "./SectionHeading";

const history = [
  { date: "20 Aug – 24 Aug", detail: "5 days", dot: "bg-accent-500" },
  { date: "23 Jul – 27 Jul", detail: "28-day cycle", dot: "bg-primary-400" },
];

const HowItWorksSection = () => (
  <section id="how-it-works" className="scroll-mt-24 py-16 md:py-24 bg-white overflow-hidden">
    <div className="container mx-auto px-4 grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
      {/* Insights preview */}
      <ScrollMotion animation="fadeInLeft" duration={0.5} className="relative order-2 lg:order-1">
        <div className="absolute -inset-8 rounded-full bg-secondary/10 blur-3xl" />
        <div className="relative mx-auto max-w-[500px] rounded-2xl bg-gradient-to-br from-secondary-600 to-secondary-800 p-5 shadow-2xl sm:p-7">
          <div className="rounded-xl bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-secondary">Cycle insights</p>
                <h3 className="mt-2 text-xl font-bold text-primary">Your pattern at a glance</h3>
              </div>
              <span className="grid size-11 place-items-center rounded-full bg-accent-50 text-accent-500">
                <Activity className="size-5" />
              </span>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-2.5">
              {[
                ["12", "Current day"],
                ["28", "Avg. cycle"],
                ["5", "Avg. period"],
              ].map(([value, label], index) => (
                <div
                  key={label}
                  className={`rounded-xl p-4 ${index === 0 ? "bg-accent-500 text-white" : "bg-gray-50 text-gray-900"}`}
                >
                  <p className="text-2xl font-bold">
                    {value}
                    <span className="ml-1 text-[10px] font-semibold opacity-60">days</span>
                  </p>
                  <p className="mt-1 text-[10px] font-medium opacity-60">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-gray-900">Recent tracking history</p>
                <span className="text-[11px] font-semibold text-secondary">View all</span>
              </div>
              <div className="mt-3 space-y-2">
                {history.map((item) => (
                  <div key={item.date} className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                    <span className={`size-2.5 shrink-0 rounded-full ${item.dot}`} />
                    <p className="flex-1 text-xs font-semibold text-gray-700">{item.date}</p>
                    <p className="text-[11px] text-gray-500">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-xl bg-primary-50 p-4">
              <span className="grid size-9 place-items-center rounded-lg bg-white text-primary">
                <Bell className="size-4" />
              </span>
              <div className="flex-1">
                <p className="text-xs font-bold text-gray-900">Cycle reminders</p>
                <p className="mt-0.5 text-[11px] text-gray-500">Next period in 5 days</p>
              </div>
              <span className="flex h-6 w-11 items-center justify-end rounded-full bg-primary p-1">
                <span className="size-4 rounded-full bg-white" />
              </span>
            </div>
          </div>
        </div>
      </ScrollMotion>

      {/* Steps */}
      <div className="order-1 lg:order-2">
        <SectionHeading
          align="left"
          eyebrow="From tracking to care"
          title="One clear journey."
          highlight="No scattered steps."
          description="Start with your cycle calendar, understand the pattern behind it, then connect with a specialist when you need support."
        />
        <div className="mt-10 space-y-6">
          {journey.map((step, index) => (
            <ScrollMotion key={step.number} animation="fadeInRight" duration={0.5} delay={index * 0.1}>
              <div className="grid grid-cols-[48px_1fr] gap-5">
                <span className="grid size-12 place-items-center rounded-full bg-secondary text-sm font-bold text-white shadow-lg">
                  {step.number}
                </span>
                <div className="border-b border-gray-100 pb-6">
                  <h3 className="text-xl font-bold text-primary">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-gray-500">{step.description}</p>
                </div>
              </div>
            </ScrollMotion>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
