import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Shield,
  Download,
  Mail,
  Heart,
  ChevronRight,
  Send,
  Building2,
  Sparkles,
  MessageSquare
} from "lucide-react";
import Meta from "../components/Meta";
import { doctorData } from "../data/doctor";
import { getWhatsAppBookingUrl } from "../utils/whatsapp";

export default function AboutPage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) return;
    setNewsletterSubscribed(true);
  };

  const handleDownloadCV = () => {
    const resumeText = `BRIG. GEN. (RETD.) PROF. DR. M. H. M. DELWAR HOSSAIN
Anesthesiologist, Critical Care & Pain Management Specialist
Qualifications: MBBS, DA, MCPS, FCPS
Experience: 28+ Years

CURRENT APPOINTMENT:
- Chief Consultant (ICU), Universal Medical College & Hospital Ltd. (2012–Present)

FORMER APPOINTMENTS:
- Professor, Combined Military Hospital (CMH): 1981–2011
- General Duty Medical Officer, Mymensingh Medical College: 2015–2018
- Joint Military Hospital (JMH)
- United Nations Medical Delegation Lead (Haiti & Mozambique 1992–1993)
- Became Anesthetist: 1st January, 1985

CORE CLINICAL SPECIALTIES:
- Cardiac Anesthesia
- Neuro Anesthesia
- Pediatric Anesthesia
- General Anesthesia
- Trauma & Emergency Anesthesia
- Advanced Interventional Pain Management (Maxillary Nerve Block, Spinal Injections, Arthritis)
- Intensive Care Unit (ICU) Leadership & Multi-Organ Resuscitation

CHAMBERS:
1. Ibn Sina Diagnostic Center, House #48, Road #9/A, Dhanmondi, Dhaka. Tel: +8809610010615
2. Universal Medical College Hospital Ltd., 74G/75 Peacock Square, Dhaka. Tel: 10667
3. Mahmuda Medical & Dental Center, Mirpur DOHS, Dhaka. Tel: +8801680274801

CONTACT:
WhatsApp: +880 1718-146276 | Email: contact@drmhmdelwar.com
`;

    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Prof_Dr_MHM_Delwar_Hossain_Profile.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 5000);
  };

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Physician",
      name: "Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain",
      honorificPrefix: "Brig. Gen. (Retd.) Prof. Dr.",
      jobTitle: "Senior Anesthesiologist, Critical Care & Pain Management Specialist",
      qualifications: "MBBS, DA, MCPS, FCPS",
      medicalSpecialty: [
        "Anesthesia",
        "PainMedicine",
        "CriticalCare"
      ],
      description: "Over 28 years of medical leadership in Combined Military Hospital (CMH), Joint Military Hospital (JMH), and Universal Medical College Hospital Ltd."
    }
  };

  return (
    <div className="space-y-20 lg:space-y-24 py-8">
      {/* DYNAMIC SEO META */}
      <Meta
        title="About Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain | Medical Biography"
        description="Learn about Prof. Dr. M. H. M. Delwar Hossain's 28+ years medical career: CMH Professor, United Nations medical lead, and Chief Consultant (ICU) at Universal Medical College."
        canonicalPath="/about"
        ogType="profile"
        keywords={[
          "Dr Delwar Hossain biography",
          "Brig Gen Retd Delwar Hossain CMH",
          "Anesthesiologist background Dhaka",
          "Universal Medical College ICU Chief",
          "Pain specialist qualifications Dhaka"
        ]}
        schema={aboutSchema}
      />

      {/* 1. HERO / HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-b from-[#EAF5F8]/70 via-[#F8FBFD] to-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#075B96]/15 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Portrait in Hospital Corridor */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-[4/5] bg-slate-100">
                <img
                  src={doctorData.portraits.hospitalCorridor}
                  alt="Prof. Dr. M. H. M. Delwar Hossain in hospital corridor"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123B5D]/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-bold text-sm">Brig. Gen. (Retd.) Prof. Dr.</p>
                  <p className="font-extrabold text-base">M. H. M. Delwar Hossain</p>
                  <p className="text-xs text-[#EAF5F8]/80 mt-0.5">
                    MBBS, DA, MCPS, FCPS
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Lead Biography */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#075B96] uppercase tracking-wider">
                <span>About Me</span>
                <span aria-hidden="true">·</span>
                <span>Distinguished Career</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#123B5D] tracking-tight leading-tight">
                Providing Compassionate Care With 28+ Years of Medical Excellence
              </h1>

              <p className="text-base sm:text-lg text-[#243746] leading-relaxed">
                I am <strong className="text-[#123B5D]">Brig. Gen. (Retd.) Prof. Dr. MHM Delwar Hossain</strong>, an Anesthesiologist with more than 28 years of experience. My mission has always been to ensure safe, effective, and comfortable treatment for every patient under my care.
              </p>

              <p className="text-sm sm:text-base text-[#243746]/85 leading-relaxed">
                Throughout my career, I have worked in key medical institutions, including the{" "}
                <strong className="text-[#123B5D]">Joint Military Hospital (JMH)</strong>,{" "}
                <strong className="text-[#123B5D]">Combined Military Hospital (CMH)</strong>, and{" "}
                <strong className="text-[#123B5D]">Universal Medical College & Hospital Ltd.</strong>
              </p>

              {/* Key Institutions Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white border border-[#075B96]/15 text-xs text-[#123B5D] font-semibold flex items-center gap-2 shadow-2xs">
                  <Building2 className="w-4 h-4 text-[#075B96] shrink-0" />
                  <span>Combined Military Hospital (CMH)</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#075B96]/15 text-xs text-[#123B5D] font-semibold flex items-center gap-2 shadow-2xs">
                  <Building2 className="w-4 h-4 text-[#075B96] shrink-0" />
                  <span>Joint Military Hospital (JMH)</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#075B96]/15 text-xs text-[#123B5D] font-semibold flex items-center gap-2 shadow-2xs">
                  <Building2 className="w-4 h-4 text-[#075B96] shrink-0" />
                  <span>Universal Medical College Hospital</span>
                </div>
              </div>

              {/* Action Buttons: CV Download & WhatsApp Booking */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadCV}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#123B5D] bg-white border border-[#075B96]/25 hover:bg-[#EAF5F8] transition-colors shadow-xs cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#075B96]" />
                  <span>Download Curriculum Vitae</span>
                </button>

                <a
                  href={getWhatsAppBookingUrl({ notes: "Consultation inquiry from About page" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#07866B] to-[#008C9A] hover:from-[#066f58] hover:to-[#007480] shadow-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              {downloadSuccess && (
                <p className="text-xs text-[#07866B] font-medium flex items-center gap-1.5 pt-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Doctor profile CV downloaded successfully.</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. DELIVERING TRUSTED ANESTHESIA & PAIN MANAGEMENT CARE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-semibold text-[#008C9A] uppercase tracking-wider">
              Clinical Excellence
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123B5D] tracking-tight">
              Delivering Trusted Anesthesia & Pain Management Care
            </h2>

            <p className="text-[#243746] text-base leading-relaxed">
              With decades of medical service, I provide comprehensive anesthesia support for surgical procedures, ensuring patient safety at every stage. My experience includes working with complex and high-risk cases in both military and civilian hospitals.
            </p>

            <p className="text-[#243746]/85 text-sm leading-relaxed">
              I regularly consult and treat patients at <strong className="text-[#123B5D]">Ibn Sina Diagnostic Center, Dhanmondi</strong>, <strong className="text-[#123B5D]">Universal Medical College Hospital</strong>, and <strong className="text-[#123B5D]">Mahmuda Medical & Dental Center, Mirpur DOHS</strong>. My approach combines clinical precision with compassion, ensuring every patient receives personalized care.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#07866B] shrink-0 mt-0.5" />
                <p className="text-sm text-[#243746]">
                  <strong>Advanced Pain Specialization:</strong> Targeted therapies for arthritis, nerve pain, spinal conditions, trigeminal/maxillary neuralgia, and post-surgical discomfort.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#07866B] shrink-0 mt-0.5" />
                <p className="text-sm text-[#243746]">
                  <strong>Safety First Ethos:</strong> Continuous state-of-the-art hemodynamic, respiratory, and depth-of-anesthesia monitoring throughout every operation.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#07866B] shrink-0 mt-0.5" />
                <p className="text-sm text-[#243746]">
                  <strong>Patient Comfort & Rapid Recovery:</strong> Minimal nausea, early ambulation, and multi-modal non-opioid pain strategies.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#075B96]/15 shadow-sm space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-[#EAF5F8] text-[#075B96] flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#123B5D] text-base">
                    Military & Civilian Credibility
                  </h3>
                  <p className="text-xs text-[#718096]">
                    Over Three Decades of Trust
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-[#243746]/90">
                <div className="p-3 rounded-xl bg-[#F8FBFD] border border-slate-100">
                  <span className="font-bold text-[#123B5D] block text-sm">
                    Combined Military Hospital (CMH)
                  </span>
                  <p className="text-[#718096] mt-0.5">
                    Professor of Anesthesiology (1981–2011), mentoring generations of postgraduate specialists.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#F8FBFD] border border-slate-100">
                  <span className="font-bold text-[#123B5D] block text-sm">
                    United Nations International Missions
                  </span>
                  <p className="text-[#718096] mt-0.5">
                    Led medical contingents as Anesthesiologist in Haiti and Mozambique (1992–1993).
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#F8FBFD] border border-slate-100">
                  <span className="font-bold text-[#123B5D] block text-sm">
                    Universal Medical College & Hospital Ltd.
                  </span>
                  <p className="text-[#718096] mt-0.5">
                    Chief Consultant (ICU) from 2012–Present, heading critical care and emergency resuscitation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AREAS OF EXPERTISE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold text-[#075B96] uppercase tracking-wider">
            Clinical Scope
          </span>
          <h2 className="text-3xl font-bold text-[#123B5D] tracking-tight">
            Expertise in Anesthesiology, Critical Care & Pain Management
          </h2>
          <p className="text-sm text-[#718096]">
            Structured clinical focus designed around complex surgical requirements and debilitating pain conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doctorData.areasOfExpertise.map((area) => (
            <div
              key={area.category}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#075B96]/15 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAF5F8] text-[#075B96] flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#123B5D] leading-snug">
                    {area.category}
                  </h3>
                  <p className="text-xs text-[#718096] mt-1 leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs text-[#243746] flex items-start gap-2"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#008C9A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <Link
                  to="/services"
                  className="text-xs font-semibold text-[#075B96] hover:text-[#064877] inline-flex items-center gap-1"
                >
                  <span>Explore service details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. MEDICAL PHILOSOPHY */}
      <section className="bg-gradient-to-b from-[#EAF5F8]/50 to-white py-16 border-y border-[#075B96]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold text-[#075B96] uppercase tracking-wider">
              Guiding Principles
            </span>
            <h2 className="text-3xl font-bold text-[#123B5D] tracking-tight">
              Medical Philosophy & Patient-Centered Approach
            </h2>
            <p className="text-sm text-[#718096]">
              Clinical rigor combined with human compassion defines every clinical interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {doctorData.medicalPhilosophy.map((philosophy, index) => {
              const [heading, ...rest] = philosophy.split(":");
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 border border-[#075B96]/15 shadow-xs space-y-2.5"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#075B96] uppercase tracking-wider">
                    <Heart className="w-4 h-4 text-[#07866B]" />
                    <span>Principle 0{index + 1}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#123B5D]">
                    {heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#243746]/85 leading-relaxed">
                    {rest.join(":")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. STAY IN TOUCH NEWSLETTER FORM */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#075B96]/15 shadow-sm text-center space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[#EAF5F8] text-[#075B96] flex items-center justify-center mx-auto">
            <Mail className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123B5D] tracking-tight">
              Stay In Touch
            </h2>
            <p className="text-sm text-[#718096] max-w-md mx-auto">
              Subscribe for getting medical awareness updates and health insights promptly from the doctor.
            </p>
          </div>

          {newsletterSubscribed ? (
            <div className="p-4 rounded-xl bg-emerald-50 text-[#07866B] text-sm font-medium flex items-center justify-center gap-2 max-w-md mx-auto">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Thank you! You are subscribed for patient health updates.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full sm:flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#075B96]"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#075B96] hover:bg-[#064877] transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Subscribe</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-[11px] text-[#718096]">
            We value your privacy. No spam. You may unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* 6. WHATSAPP APPOINTMENT CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#123B5D] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Schedule a Consultation via WhatsApp
            </h3>
            <p className="text-xs sm:text-sm text-[#EAF5F8]/80 max-w-xl">
              Chambers located at Ibn Sina Dhanmondi, Universal Medical College Hospital, and Mahmuda Medical Mirpur DOHS.
            </p>
          </div>

          <a
            href={getWhatsAppBookingUrl({ notes: "Consultation request from About page" })}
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
