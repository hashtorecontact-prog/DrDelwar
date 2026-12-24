import { Link } from "react-router-dom";
import {
  Award,
  ArrowRight,
  ShieldCheck,
  Clock,
  Phone,
  MapPin,
  HeartPulse,
  Brain,
  Activity,
  Stethoscope,
  Users,
  Quote,
  CheckCircle,
  MessageSquare
} from "lucide-react";
import Meta from "../components/Meta";
import AnimatedCounter from "../components/AnimatedCounter";
import { doctorData } from "../data/doctor";
import { medicalServices } from "../data/services";
import { careerTimeline } from "../data/experience";
import { blogPosts } from "../data/blog";
import { getWhatsAppBookingUrl } from "../utils/whatsapp";

export default function HomePage() {
  const serviceIcons: Record<string, React.ReactNode> = {
    Activity: <Activity className="w-6 h-6 text-[#075B96]" />,
    Brain: <Brain className="w-6 h-6 text-[#075B96]" />,
    ShieldAlert: <ShieldCheck className="w-6 h-6 text-[#075B96]" />,
    HeartPulse: <HeartPulse className="w-6 h-6 text-[#075B96]" />,
    Stethoscope: <Stethoscope className="w-6 h-6 text-[#075B96]" />,
    Users: <Users className="w-6 h-6 text-[#075B96]" />
  };

  return (
    <div className="space-y-20 lg:space-y-28">
      {/* DYNAMIC SEO & STRUCTURED DATA */}
      <Meta
        title="Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain | Senior Anesthesiologist & Critical Care Specialist"
        description="Official medical portfolio of Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain: 28+ years experience in Anesthesiology, Critical Care (ICU) and Pain Management in Dhaka."
        canonicalPath="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-6 pb-16 lg:py-20 bg-gradient-to-b from-[#EAF5F8]/60 via-[#F8FBFD] to-white">
        <div
          className="absolute top-0 right-1/4 w-96 h-96 bg-[#075B96]/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-10 left-10 w-80 h-80 bg-[#008C9A]/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Doctor Identity & Intro */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#075B96] bg-white/90 border border-[#075B96]/20 px-3 py-1.5 rounded-md shadow-xs">
                <span>Welcome to the Official Website</span>
              </div>

              <div className="space-y-2">
                <p className="text-base sm:text-lg font-medium text-[#718096]">
                  {doctorData.prefix} {doctorData.honorific}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#123B5D] tracking-tight leading-tight">
                  M. H. M. Delwar Hossain
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-gradient pt-1">
                  {doctorData.specialization}
                </p>
              </div>

              {/* Verified Credentials */}
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#243746]">
                <span className="text-[#718096]">Qualifications:</span>
                {doctorData.qualifications.map((q) => (
                  <span
                    key={q}
                    className="px-2.5 py-1 bg-white border border-[#075B96]/15 rounded-md font-semibold text-[#075B96] shadow-2xs"
                  >
                    {q}
                  </span>
                ))}
              </div>

              <p className="text-base sm:text-lg text-[#243746]/85 leading-relaxed max-w-2xl">
                Providing distinguished clinical leadership in perioperative anesthesia, advanced interventional pain management, and tertiary critical care across Bangladesh and international humanitarian missions.
              </p>

              {/* 4 Feature Highlights */}
              <div className="grid grid-cols-2 gap-3 pt-2 max-w-xl">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#243746]">
                  <CheckCircle className="w-4 h-4 text-[#07866B] shrink-0" />
                  <span>28+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#243746]">
                  <CheckCircle className="w-4 h-4 text-[#07866B] shrink-0" />
                  <span>Advanced Anesthesia Care</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#243746]">
                  <CheckCircle className="w-4 h-4 text-[#07866B] shrink-0" />
                  <span>Critical Care Expertise</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#243746]">
                  <CheckCircle className="w-4 h-4 text-[#07866B] shrink-0" />
                  <span>Comprehensive Pain Management</span>
                </div>
              </div>

              {/* Primary CTAs: WhatsApp Booking Only */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={getWhatsAppBookingUrl({ serviceTitle: "Doctor Consultation" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-[#07866B] to-[#008C9A] hover:from-[#066f58] hover:to-[#007480] shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Book on WhatsApp</span>
                </a>

                <Link
                  to="/experience"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-[#123B5D] bg-white border border-[#123B5D]/20 hover:bg-[#EAF5F8]/50 hover:border-[#075B96] transition-all duration-200 shadow-xs"
                >
                  <span>Explore My Experience</span>
                  <ArrowRight className="w-4 h-4 text-[#075B96]" />
                </Link>
              </div>
            </div>

            {/* Right Column: Doctor Portrait & Glassmorphism Badges */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-b from-white to-[#EAF5F8] aspect-[4/5] sm:aspect-[3/4]">
                  <img
                    src={doctorData.portraits.mainStudio}
                    alt="Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain"
                    className="w-full h-full object-cover object-top filter contrast-[1.02]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#123B5D]/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Glass Badge 1: Experience */}
                <div className="absolute -top-4 -left-4 sm:-left-6 glass-panel rounded-2xl p-3 sm:p-4 shadow-lg flex items-center gap-3 max-w-[210px]">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#075B96] to-[#008C9A] text-white flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-black text-[#123B5D] leading-none">
                      28+
                    </p>
                    <p className="text-[11px] font-semibold text-[#718096] uppercase tracking-wider mt-1">
                      Years Clinical Leadership
                    </p>
                  </div>
                </div>

                {/* Floating Glass Badge 2: Current Chief ICU */}
                <div className="absolute -bottom-5 -right-3 sm:-right-6 glass-panel rounded-2xl p-3 sm:p-4 shadow-lg flex items-center gap-3 max-w-[240px]">
                  <div className="w-10 h-10 rounded-xl bg-[#07866B]/15 text-[#07866B] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#123B5D] leading-tight">
                      Chief Consultant (ICU)
                    </p>
                    <p className="text-[11px] text-[#718096] mt-0.5 leading-snug">
                      Universal Medical College Hospital
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MEDICAL STATISTICS STRIP WITH COUNTING ANIMATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {doctorData.keyStatistics.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 border border-[#075B96]/10 shadow-xs hover:shadow-md transition-shadow text-center flex flex-col justify-center items-center"
            >
              <AnimatedCounter
                target={stat.numericValue}
                suffix={stat.suffix}
                duration={1800}
                className="text-3xl sm:text-4xl font-extrabold text-[#075B96] tabular-nums"
              />
              <span className="text-sm font-bold text-[#123B5D] mt-1">
                {stat.label}
              </span>
              <span className="text-xs text-[#718096] mt-0.5">
                {stat.sublabel}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT ME / PROFESSIONAL INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#075B96]/10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Image at consultation desk */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[4/3]">
                <img
                  src={doctorData.portraits.consultationDesk}
                  alt="Prof. Dr. Delwar reviewing patient medical records"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-center text-[#718096] mt-2 italic">
                Clinical review & patient evaluation at medical consultation desk
              </p>
            </div>

            {/* Content text */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008C9A] uppercase tracking-wider">
                <span>About Me</span>
                <span aria-hidden="true">·</span>
                <span>Medical Philosophy</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#123B5D] tracking-tight">
                A Distinguished Anesthesiologist & Critical Care Specialist
              </h2>

              <p className="text-[#243746] leading-relaxed">
                {doctorData.bioShort}
              </p>

              <p className="text-[#243746]/85 text-sm leading-relaxed">
                My qualifications—<strong className="text-[#123B5D]">MBBS, DA, MCPS, and FCPS</strong>—reflect my lifelong commitment to medical excellence and advanced patient care. With a strong background in Anesthesiology & Pain Management, I have dedicated my career to delivering safe, effective, and compassionate care to patients of all ages.
              </p>

              <p className="text-[#243746]/85 text-sm leading-relaxed">
                Driven by dedication, integrity, and patient well-being, I continue to offer world-class anesthesia and pain management services across Dhaka's premier healthcare centers.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#075B96] hover:text-[#064877] transition-colors"
                >
                  <span>Read Full Medical Biography</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <span className="text-slate-300">|</span>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#008C9A] hover:text-[#007480] transition-colors"
                >
                  <span>View Chamber Locations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MEDICAL SERVICES OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#075B96] uppercase tracking-wider">
            <span>Clinical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#123B5D] tracking-tight">
            Services I Offer to My Patients
          </h2>
          <p className="text-base text-[#718096]">
            Advanced medical care designed for safe, comfortable treatment and rapid post-operative recovery.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {medicalServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-7 border border-[#075B96]/10 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#EAF5F8] border border-[#075B96]/15 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  {serviceIcons[service.iconName] || (
                    <Activity className="w-6 h-6 text-[#075B96]" />
                  )}
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#008C9A]">
                    {service.category}
                  </span>
                  <h3 className="text-lg font-bold text-[#123B5D] group-hover:text-[#075B96] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#718096] leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to={`/services#${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#075B96] hover:text-[#064877] transition-colors"
                >
                  <span>Learn Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={getWhatsAppBookingUrl({ serviceTitle: service.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#07866B] hover:text-[#066f58] transition-colors"
                >
                  <MessageSquare className="w-3 h-3" />
                  <span>Book via WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#123B5D] bg-white border border-slate-200 hover:border-[#075B96] hover:bg-[#EAF5F8]/40 transition-colors shadow-xs"
          >
            <span>View All Medical Procedures & Preparation Guidelines</span>
            <ArrowRight className="w-4 h-4 text-[#075B96]" />
          </Link>
        </div>
      </section>

      {/* 5. WORK EXPERIENCE TIMELINE PREVIEW */}
      <section className="bg-gradient-to-b from-white to-[#EAF5F8]/40 py-16 border-y border-[#075B96]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#075B96] uppercase tracking-wider">
                Career Milestones
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#123B5D] tracking-tight">
                Work Experience
              </h2>
              <p className="text-sm sm:text-base text-[#718096]">
                A journey of 28+ years in Anesthesiology, Critical Care, and Medical Leadership.
              </p>
            </div>

            <Link
              to="/experience"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075B96] hover:text-[#064877] shrink-0"
            >
              <span>Explore Full Career Timeline</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerTimeline.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-[#075B96]/10 shadow-xs hover:shadow-md transition-shadow space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#075B96] tabular-nums bg-[#EAF5F8] px-2.5 py-1 rounded-md">
                    {item.period}
                  </span>
                  <span className="text-[#718096]">{item.tag}</span>
                </div>

                <h3 className="text-base font-bold text-[#123B5D] leading-snug">
                  {item.role}
                </h3>
                <p className="text-xs font-medium text-[#008C9A]">
                  {item.institution}
                </p>
                <p className="text-xs text-[#718096] leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LATEST BLOG ARTICLES - NO PICTURES AS REQUESTED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[#075B96] uppercase tracking-wider">
              Health Awareness & Guides
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#123B5D] tracking-tight">
              My Blogs & Articles
            </h2>
            <p className="text-sm sm:text-base text-[#718096]">
              Stay informed with expert articles on anesthesia, patient safety, and pain care.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#075B96] hover:text-[#064877] shrink-0"
          >
            <span>View All 6 Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean editorial blog cards without pictures */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.slice(0, 3).map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-slate-200/90 p-7 shadow-xs hover:shadow-md hover:border-[#075B96]/30 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-[11px] font-bold text-[#075B96] bg-[#EAF5F8] px-2.5 py-1 rounded-md">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#718096]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#123B5D] group-hover:text-[#075B96] transition-colors leading-snug">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-xs text-[#718096] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[11px] text-[#718096]">
                  {post.publishedDate}
                </span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#075B96] hover:text-[#064877] transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. PATIENT TESTIMONIALS */}
      <section className="bg-white py-16 border-t border-[#075B96]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold text-[#075B96] uppercase tracking-wider">
              Patient Care & Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#123B5D] tracking-tight">
              What My Patients Say
            </h2>
            <p className="text-sm text-[#718096]">
              Real experiences shared by those I've treated across surgical and clinical departments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {doctorData.testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-[#F8FBFD] rounded-2xl p-7 border border-[#075B96]/10 shadow-xs flex flex-col justify-between space-y-6 relative"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-[#EAF5F8] text-[#075B96] flex items-center justify-center">
                    <Quote className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-[#243746]/90 leading-relaxed italic">
                    "{test.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80">
                  <p className="font-bold text-sm text-[#123B5D]">
                    {test.author}
                  </p>
                  <p className="text-xs text-[#718096]">
                    {test.role} · {test.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CHAMBER INFORMATION CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold text-[#075B96] uppercase tracking-wider">
            Consultation Locations
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#123B5D] tracking-tight">
            Chambers & Visiting Hours
          </h2>
          <p className="text-sm text-[#718096]">
            Consult Dr. Delwar across Dhanmondi, Mohakhali, and Mirpur DOHS.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {doctorData.chambers.map((chamber) => (
            <div
              key={chamber.id}
              className="bg-white rounded-2xl p-6 border border-[#075B96]/15 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div>
                  {chamber.position && (
                    <span className="text-[11px] font-semibold text-[#008C9A] uppercase tracking-wider block mb-1">
                      {chamber.position}
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-[#123B5D] leading-snug">
                    {chamber.name}
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs text-[#243746]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#075B96] shrink-0 mt-0.5" />
                    <span>{chamber.address}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#008C9A] shrink-0" />
                    <span className="font-semibold text-[#123B5D]">
                      {chamber.visitingHours} ({chamber.closedOn})
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#07866B] shrink-0" />
                    <span>
                      Serial / Desk:{" "}
                      <a
                        href={`tel:${chamber.phone}`}
                        className="font-bold text-[#075B96] hover:underline"
                      >
                        {chamber.phoneDisplay}
                      </a>
                    </span>
                  </div>
                </div>

                {chamber.notes && (
                  <p className="text-[11px] text-[#718096] bg-[#EAF5F8]/50 p-2.5 rounded-lg border border-[#075B96]/10">
                    {chamber.notes}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <a
                  href={getWhatsAppBookingUrl({ chamberName: chamber.name })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 text-xs font-semibold rounded-lg text-white bg-[#07866B] hover:bg-[#066f58] transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Book on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="w-full py-2.5 px-3 text-xs font-medium rounded-lg text-center text-[#123B5D] bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Map & Route
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. APPOINTMENT / CONTACT CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-gradient-to-r from-[#123B5D] via-[#075B96] to-[#008C9A] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008C9A] bg-white/10 px-3 py-1 rounded-md">
              Fast-Track Patient Care
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Need Pre-Anesthetic Clearance or Chronic Pain Relief?
            </h2>
            <p className="text-sm sm:text-base text-[#EAF5F8]/90 leading-relaxed">
              Consult with Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain at your preferred chamber. Bookings are handled directly via WhatsApp for timely scheduling.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={getWhatsAppBookingUrl({ notes: "Consultation Request" })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-[#123B5D] bg-white hover:bg-[#EAF5F8] shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#07866B]" />
                <span>Book Appointment via WhatsApp</span>
              </a>

              <a
                href={`tel:${doctorData.chambers[0].phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-white/15 hover:bg-white/20 border border-white/20 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Chamber Serial</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
