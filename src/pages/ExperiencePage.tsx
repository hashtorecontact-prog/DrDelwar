import {
  Award,
  Globe,
  GraduationCap,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  MessageSquare
} from "lucide-react";
import Meta from "../components/Meta";
import { careerTimeline, ExperienceItem } from "../data/experience";
import { doctorData } from "../data/doctor";
import { getWhatsAppBookingUrl } from "../utils/whatsapp";

export default function ExperiencePage() {
  const getIcon = (type: ExperienceItem["iconType"]) => {
    switch (type) {
      case "military":
        return <ShieldCheck className="w-5 h-5 text-[#075B96]" />;
      case "international":
        return <Globe className="w-5 h-5 text-[#008C9A]" />;
      case "academic":
        return <GraduationCap className="w-5 h-5 text-[#075B96]" />;
      case "hospital":
        return <Building2 className="w-5 h-5 text-[#07866B]" />;
      case "milestone":
        return <Award className="w-5 h-5 text-[#008C9A]" />;
      default:
        return <Award className="w-5 h-5 text-[#075B96]" />;
    }
  };

  const experienceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain",
      jobTitle: "Senior Anesthesiologist & Critical Care Specialist",
      hasOccupation: careerTimeline.map((item) => ({
        "@type": "Role",
        roleName: item.role,
        startDate: item.period.split("–")[0]?.trim(),
        description: item.description
      }))
    }
  };

  return (
    <div className="space-y-16 lg:space-y-24 py-8">
      {/* DYNAMIC SEO META */}
      <Meta
        title="Career Timeline & Milestones | Prof. Dr. M. H. M. Delwar Hossain"
        description="Explore 28+ years of medical excellence: Combined Military Hospital (CMH) Professor, UN Missions in Haiti & Mozambique, and Chief Consultant ICU at Universal Medical College."
        canonicalPath="/experience"
        keywords={[
          "CMH Professor Dr Delwar",
          "Anesthesiologist career timeline",
          "UN peacekeeping doctor bangladesh",
          "Brigadier General doctor dhaka",
          "ICU Chief Consultant experience"
        ]}
        schema={experienceSchema}
      />

      {/* 1. HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#075B96] uppercase tracking-wider bg-[#EAF5F8] px-3 py-1.5 rounded-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Distinguished Medical Service</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#123B5D] tracking-tight">
          Work Experience & Career Timeline
        </h1>

        <p className="text-base sm:text-lg text-[#718096] max-w-2xl mx-auto">
          A Journey of 28+ Years in Anesthesiology, Critical Care Leadership, and Humanitarian Medical Service.
        </p>

        {/* Credentials Bar */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          {doctorData.qualifications.map((q) => (
            <div
              key={q}
              className="px-4 py-2 bg-white rounded-xl border border-[#075B96]/20 shadow-xs font-bold text-sm text-[#075B96]"
            >
              {q} Qualified
            </div>
          ))}
        </div>
      </section>

      {/* 2. CHRONOLOGICAL TIMELINE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Vertical central spine line on desktop, left line on mobile */}
          <div
            className="absolute top-4 bottom-4 left-6 md:left-1/2 w-0.5 bg-gradient-to-b from-[#075B96] via-[#008C9A] to-[#07866B]/30 -translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-12">
            {careerTimeline.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  } gap-6 md:gap-12 pl-12 md:pl-0`}
                >
                  {/* Central Node Badge */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-[#075B96] shadow-md flex items-center justify-center z-10 shrink-0">
                    {getIcon(item.iconType)}
                  </div>

                  {/* Content Card */}
                  <div className="w-full md:w-[calc(50%-2rem)] bg-white rounded-2xl p-6 sm:p-7 border border-[#075B96]/15 shadow-xs hover:shadow-md transition-shadow space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-extrabold text-sm text-[#075B96] bg-[#EAF5F8] px-3 py-1 rounded-md tabular-nums">
                        {item.period}
                      </span>
                      <span className="text-[11px] font-semibold text-[#008C9A] uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-[#123B5D] leading-snug">
                      {item.role}
                    </h2>

                    <p className="text-xs font-semibold text-[#008C9A]">
                      {item.institution}
                    </p>

                    <p className="text-xs sm:text-sm text-[#718096] leading-relaxed">
                      {item.description}
                    </p>

                    {item.highlights && item.highlights.length > 0 && (
                      <div className="pt-3 border-t border-slate-100 space-y-1.5">
                        {item.highlights.map((h, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-xs text-[#243746]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#07866B] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Empty counterpart spacer for desktop alignment */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROFESSIONAL LEADERSHIP HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#075B96]/15 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF5F8] text-[#075B96] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#123B5D]">
              Military Health Leadership
            </h3>
            <p className="text-xs text-[#718096] leading-relaxed">
              Three decades of distinguished service at Combined Military Hospital (CMH) and Joint Military Hospital (JMH), culminating in Brigadier General rank.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#075B96]/15 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF5F8] text-[#008C9A] flex items-center justify-center">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#123B5D]">
              United Nations Missions
            </h3>
            <p className="text-xs text-[#718096] leading-relaxed">
              Served as Anesthesiologist and Leader of Medical Team in Haiti and Mozambique, delivering life-saving trauma care in international humanitarian zones.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#075B96]/15 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF5F8] text-[#07866B] flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#123B5D]">
              Chief Consultant (ICU)
            </h3>
            <p className="text-xs text-[#718096] leading-relaxed">
              Serving as Chief Consultant (ICU) at Universal Medical College Hospital Ltd. from 2012 to the present, leading advanced critical care and resuscitation.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHATSAPP APPOINTMENT CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-[#123B5D] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Consult with Prof. Dr. Delwar
            </h3>
            <p className="text-xs sm:text-sm text-[#EAF5F8]/80 max-w-xl">
              Appointments are available at Dhanmondi, Mohakhali, and Mirpur DOHS chambers directly via WhatsApp.
            </p>
          </div>

          <a
            href={getWhatsAppBookingUrl({ notes: "Appointment request from Career Timeline page" })}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#07866B] hover:bg-[#066f58] transition-colors shadow-md whitespace-nowrap flex items-center gap-2 shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Book on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
