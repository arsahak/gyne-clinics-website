import { ScrollMotion } from "@/component/motion";
import { ArrowRight, Clock3, Star, Stethoscope, Video } from "lucide-react";
import Link from "next/link";
import { consultationSteps } from "./data";
import SectionHeading from "./SectionHeading";

const ConsultationSection = () => (
  <section className="py-16 md:py-24 bg-gray-50 overflow-hidden">
    <div className="container mx-auto px-4 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <div>
        <SectionHeading
          align="left"
          eyebrow="Connected to real care"
          title="From search to consultation,"
          highlight="without the runaround."
          description="Compare verified specialists by rating, experience, availability and consultation type. Choose your doctor, pay securely, then continue by chat or video call."
        />
        <ScrollMotion animation="fadeInUp" duration={0.5} delay={0.1}>
          <Link
            href="/book-appointment"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-bold text-white shadow-lg transition-all hover:shadow-xl hover:bg-primary-600"
          >
            Find a specialist
            <ArrowRight className="size-4" />
          </Link>
        </ScrollMotion>
      </div>

      <ScrollMotion animation="fadeInRight" duration={0.5}>
        <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <div className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-xl bg-primary-50 text-primary">
                <Stethoscope className="size-6" />
              </span>
              <div>
                <p className="font-bold text-gray-900">Dr. Olivia Bennett</p>
                <p className="mt-1 text-sm text-gray-500">Consultant Gynaecologist · 15 years</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              4.9
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-accent-50 p-4">
              <Clock3 className="size-4 text-accent-600" />
              <p className="mt-3 text-[11px] text-gray-500">Next available</p>
              <p className="mt-1 text-sm font-bold text-gray-900">Today · 6:30 pm</p>
            </div>
            <div className="rounded-xl bg-primary-50 p-4">
              <Video className="size-4 text-primary-600" />
              <p className="mt-3 text-[11px] text-gray-500">Consultation</p>
              <p className="mt-1 text-sm font-bold text-gray-900">Online · Chat & video</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {consultationSteps.map(({ icon: Icon, label, done }, index) => (
              <div key={label} className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full ${
                    done ? "bg-primary text-white" : "bg-secondary-100 text-secondary"
                  }`}
                >
                  <Icon className="size-4" />
                </span>
                <span className="flex-1 text-sm font-medium text-gray-700">{label}</span>
                <span className="text-[11px] font-bold text-gray-400">0{index + 1}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-4 py-3.5 text-white">
            <div>
              <p className="text-[11px] text-white/70">Consultation fee</p>
              <p className="mt-0.5 text-sm font-bold">Shown before you pay</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold">
              Continue <ArrowRight className="size-3.5" />
            </span>
          </div>
        </div>
      </ScrollMotion>
    </div>
  </section>
);

export default ConsultationSection;
