import { ScrollMotion } from "@/component/motion";
import { CalendarClock, Users, Video } from "lucide-react";
import { doctorFeatures } from "./data";
import SectionHeading from "./SectionHeading";

const appointments = [
  { time: "10:00", patient: "Emily Carter", type: "Video consultation", live: true },
  { time: "11:30", patient: "Fatima Khan", type: "Follow-up chat", live: false },
  { time: "14:00", patient: "Ngozi Okafor", type: "Video consultation", live: false },
];

const ForDoctorsSection = () => (
  <section id="for-doctors" className="scroll-mt-24 py-16 md:py-24 bg-white overflow-hidden">
    <div className="container mx-auto px-4 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <div>
        <SectionHeading
          align="left"
          eyebrow="For doctors"
          title="Your practice,"
          highlight="in the same app."
          description="Verified specialists get their own workspace in Gyne—so care stays connected from the patient’s first question to the completed visit."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {doctorFeatures.map(({ icon: Icon, title, description }, index) => (
            <ScrollMotion key={title} animation="fadeInUp" duration={0.5} delay={index * 0.06}>
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-primary/5 rounded-lg text-primary shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-primary">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-500">{description}</p>
                </div>
              </div>
            </ScrollMotion>
          ))}
        </div>
      </div>

      {/* Doctor home preview */}
      <ScrollMotion animation="fadeInRight" duration={0.5} className="relative">
        <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative rounded-2xl bg-white shadow-2xl ring-1 ring-gray-100 overflow-hidden">
          <div className="bg-gradient-to-br from-primary-600 to-primary-500 p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-white/70">Good morning, Dr. Bennett</p>
            <h3 className="mt-2 text-2xl font-bold">Here’s your day at a glance</h3>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/15 p-4">
                <Users className="size-4 text-white/80" />
                <p className="mt-2 text-2xl font-bold">24</p>
                <p className="text-[11px] text-white/70">Assigned patients</p>
              </div>
              <div className="rounded-xl bg-white/15 p-4">
                <CalendarClock className="size-4 text-white/80" />
                <p className="mt-2 text-2xl font-bold">3</p>
                <p className="text-[11px] text-white/70">Today’s appointments</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <p className="text-sm font-bold text-gray-900">Today’s appointments</p>
            <div className="mt-4 space-y-3">
              {appointments.map((item) => (
                <div key={item.time} className="flex items-center gap-4 rounded-xl border border-gray-100 p-3.5">
                  <span className="w-12 text-sm font-bold text-primary">{item.time}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-gray-900">{item.patient}</p>
                    <p className="text-xs text-gray-500">{item.type}</p>
                  </div>
                  {item.live ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-[11px] font-bold text-white">
                      <Video className="size-3" /> Join
                    </span>
                  ) : (
                    <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] font-semibold text-gray-500">
                      Upcoming
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollMotion>
    </div>
  </section>
);

export default ForDoctorsSection;
