import { useState } from "react";
import {
  Activity,
  Brain,
  ShieldAlert,
  HeartPulse,
  Stethoscope,
  Users,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Info,
  MessageSquare
} from "lucide-react";
import Meta from "../components/Meta";
import { medicalServices, MedicalService } from "../data/services";
import { getWhatsAppBookingUrl } from "../utils/whatsapp";

export default function ServicesPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    "All",
    "Surgical Anesthesia",
    "Specialized Anesthesia",
    "Neuraxial & Regional",
    "Interventional Pain",
    "Intensive Care Unit (ICU)",
    "Obstetric & Women's Health"
  ];

  const serviceIcons: Record<string, React.ReactNode> = {
    Activity: <Activity className="w-7 h-7 text-[#075B96]" />,
    Brain: <Brain className="w-7 h-7 text-[#075B96]" />,
    ShieldAlert: <ShieldAlert className="w-7 h-7 text-[#075B96]" />,
    HeartPulse: <HeartPulse className="w-7 h-7 text-[#075B96]" />,
    Stethoscope: <Stethoscope className="w-7 h-7 text-[#075B96]" />,
    Users: <Users className="w-7 h-7 text-[#075B96]" />
  };

  const filteredServices =
    activeCategory === "All"
      ? medicalServices
      : medicalServices.filter((s) => s.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Specialized Anesthesia & Pain Management Services",
    description: "Clinical services by Prof. Dr. M. H. M. Delwar Hossain: General, Neuro, Pediatric, Regional/Spinal Anesthesia, Maxillary Nerve Block & Critical Care ICU in Dhaka.",
    mainEntity: {
      "@type": "MedicalBusiness",
      name: "Prof. Dr. M. H. M. Delwar Hossain Clinical Practice",
      availableService: medicalServices.map((s) => ({
        "@type": "MedicalProcedure",
        name: s.title,
        description: s.shortDescription,
        procedureType: "NonSurgicalProcedure"
      }))
    }
  };

  return (
    <div className="space-y-16 lg:space-y-24 py-8">
      {/* DYNAMIC SEO META */}
      <Meta
        title="Specialized Anesthesia & Pain Services | Prof. Dr. M. H. M. Delwar Hossain"
        description="Comprehensive clinical anesthesia services by Prof. Dr. M. H. M. Delwar Hossain: General, Neuro, Pediatric, Regional/Spinal Anesthesia, Maxillary Nerve Block & Critical Care."
        canonicalPath="/services"
        keywords={[
          "General Anesthesia Dhaka",
          "Neuro Pediatric Anesthesia",
          "Spinal Anesthesia Bangladesh",
          "Maxillary Nerve Block Specialist",
          "ICU Critical Care Consultant Dhaka",
          "Cesarean Anesthesia Dhaka"
        ]}
        schema={servicesSchema}
      />

      {/* 1. PAGE HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#075B96] uppercase tracking-wider bg-[#EAF5F8] px-3 py-1.5 rounded-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Comprehensive Clinical Portfolio</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#123B5D] tracking-tight">
          Specialized Medical Services
        </h1>

        <p className="text-base sm:text-lg text-[#718096] max-w-3xl mx-auto leading-relaxed">
          Providing world-class anesthetic care, advanced interventional pain management, and intensive critical support with 28+ years of proven clinical leadership.
        </p>

        {/* Category Tabs Filter */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-[#075B96] text-white shadow-xs"
                  : "bg-white text-[#243746] border border-slate-200 hover:border-[#075B96]/40 hover:bg-[#EAF5F8]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 2. SERVICES LISTING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredServices.map((service: MedicalService) => {
            const isExpanded = expandedId === service.id;

            return (
              <div
                key={service.id}
                id={service.slug}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-[#075B96]/15 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  {/* Top Bar with Icon & Category */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#EAF5F8] border border-[#075B96]/20 flex items-center justify-center shrink-0">
                      {serviceIcons[service.iconName] || (
                        <Activity className="w-7 h-7 text-[#075B96]" />
                      )}
                    </div>
                    <span className="text-xs font-semibold text-[#008C9A] bg-[#008C9A]/10 px-2.5 py-1 rounded-md">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#123B5D] leading-snug">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#718096] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Key Highlights bullet list */}
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-bold text-[#123B5D] uppercase tracking-wider">
                      Key Clinical Highlights:
                    </p>
                    <ul className="space-y-1.5">
                      {service.keyFeatures.map((feat, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-[#243746] flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#07866B] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expandable In-Depth Information */}
                  {isExpanded && (
                    <div className="pt-4 border-t border-slate-100 space-y-4 animate-fade-in text-xs text-[#243746]">
                      <div>
                        <p className="font-bold text-[#123B5D] uppercase tracking-wider mb-1">
                          Comprehensive Clinical Description:
                        </p>
                        <p className="text-[#718096] leading-relaxed">
                          {service.fullDescription}
                        </p>
                      </div>

                      <div>
                        <p className="font-bold text-[#123B5D] uppercase tracking-wider mb-1">
                          Indications & Surgical Focus:
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-[#718096]">
                          {service.clinicalFocus.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-bold text-[#123B5D] uppercase tracking-wider mb-1">
                          Expected Patient Benefits:
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-[#718096]">
                          {service.patientBenefits.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Controls: Toggle Details & Direct WhatsApp Booking */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#075B96] hover:text-[#064877] cursor-pointer"
                  >
                    <span>{isExpanded ? "Hide Details" : "Learn More"}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <a
                    href={getWhatsAppBookingUrl({ serviceTitle: service.title })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#07866B] hover:bg-[#066f58] transition-colors shadow-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Book on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. SAFETY ASSURANCE & PRE-ANESTHESIA PROTOCOL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EAF5F8]/60 rounded-3xl p-8 sm:p-10 border border-[#075B96]/20">
          <div className="max-w-3xl mx-auto space-y-4 text-center">
            <div className="w-10 h-10 rounded-full bg-white text-[#075B96] flex items-center justify-center mx-auto shadow-xs">
              <Info className="w-5 h-5" />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#123B5D]">
              Patient Safety & Pre-Operative Preparation
            </h3>

            <p className="text-sm text-[#243746]/85 leading-relaxed">
              Every procedure is preceded by comprehensive risk evaluation, vital organ assessment, and individualized anesthetic planning. Patients scheduled for major surgery or nerve blocks are advised to follow fasting orders (NPO) and bring all current medical prescriptions to their consultation.
            </p>

            <div className="pt-2 flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#075B96]">
              <span>Continuous Hemodynamic Monitoring</span>
              <span>·</span>
              <span>World-Standard Infection Control</span>
              <span>·</span>
              <span>Tailored Multimodal Pain Protocols</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM WHATSAPP APPOINTMENT CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-[#123B5D] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Need to Discuss a Specific Procedure or Pain Issue?
            </h3>
            <p className="text-xs sm:text-sm text-[#EAF5F8]/80 max-w-xl">
              Consult with Prof. Dr. Delwar directly on WhatsApp to coordinate your chamber appointment.
            </p>
          </div>

          <a
            href={getWhatsAppBookingUrl({ notes: "Consultation inquiry from Services page" })}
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
