import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, ArrowUp, ShieldCheck } from "lucide-react";
import { doctorData } from "../data/doctor";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-[#123B5D] text-white pt-16 pb-8 border-t border-[#075B96]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Doctor Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                <img
                  src={doctorData.portraits.logo}
                  alt="Medical Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="font-bold text-lg leading-tight text-white">
                  {doctorData.fullName}
                </h4>
                <p className="text-xs text-[#EAF5F8]/70">
                  {doctorData.qualifications.join(" · ")}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed">
              Anesthesiologist, Critical Care & Pain Management Specialist with over 28 years of clinical and academic excellence serving military and civilian institutions.
            </p>

            <div className="pt-2 flex flex-col gap-2 text-xs text-white/85">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#008C9A] shrink-0" />
                <span>Chief Consultant (ICU), Universal Medical College</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#008C9A] shrink-0" />
                <span>Former Professor, Combined Military Hospital (CMH)</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h5 className="text-base font-semibold text-white tracking-wide mb-4">
              Explore Website
            </h5>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-[#008C9A] transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#008C9A] transition-colors">
                  About Dr. Delwar & Philosophy
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#008C9A] transition-colors">
                  Specialized Anesthesia Services
                </Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-[#008C9A] transition-colors">
                  Professional Career Timeline
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#008C9A] transition-colors">
                  Medical Articles & Patient Guides
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#008C9A] transition-colors">
                  Chambers & Appointments
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Consultation Chambers */}
          <div className="space-y-3">
            <h5 className="text-base font-semibold text-white tracking-wide mb-4">
              Chambers & Visiting Hours
            </h5>
            {doctorData.chambers.map((chamber) => (
              <div
                key={chamber.id}
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80 space-y-1"
              >
                <p className="font-semibold text-white">{chamber.shortName}</p>
                <div className="flex items-center gap-1.5 text-white/70">
                  <Clock className="w-3.5 h-3.5 text-[#008C9A] shrink-0" />
                  <span>
                    {chamber.visitingHours} ({chamber.closedOn})
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-white/90">
                  <Phone className="w-3.5 h-3.5 text-[#008C9A] shrink-0" />
                  <a
                    href={`tel:${chamber.phone}`}
                    className="hover:underline hover:text-white"
                  >
                    {chamber.phoneDisplay}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Column 4: Contact & Appointments */}
          <div className="space-y-4">
            <h5 className="text-base font-semibold text-white tracking-wide mb-4">
              Direct Contact
            </h5>

            <div className="space-y-3 text-sm text-white/80">
              <a
                href={doctorData.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#07866B]/20 border border-[#07866B]/40 hover:bg-[#07866B]/30 transition-colors text-white"
              >
                <div className="w-8 h-8 rounded-lg bg-[#07866B] flex items-center justify-center text-white shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white/70">WhatsApp Consultation</p>
                  <p className="font-semibold text-sm">{doctorData.contact.whatsappFormatted}</p>
                </div>
              </a>

              <a
                href={`mailto:${doctorData.contact.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white"
              >
                <div className="w-8 h-8 rounded-lg bg-[#075B96] flex items-center justify-center text-white shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <p className="text-xs text-white/70">Drop an Email</p>
                  <p className="font-semibold text-sm truncate">{doctorData.contact.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-2.5 pt-1 text-xs text-white/70">
                <MapPin className="w-4 h-4 text-[#008C9A] shrink-0 mt-0.5" />
                <span>Dhaka, Bangladesh · Serving Dhanmondi, Mohakhali, and Mirpur DOHS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="py-6 border-b border-white/10 text-xs text-white/60 leading-relaxed">
          <p>
            <strong className="text-white/80">Medical Disclaimer:</strong> The information provided on this website, including blog articles and guides, is intended solely for educational purposes and patient awareness. It is not a substitute for formal clinical diagnosis, medical consultation, or emergency care. In the event of a medical emergency, please report immediately to your nearest hospital emergency department.
          </p>
        </div>

        {/* Bottom bar with copyright and back-to-top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>
            Copyright © 2026 Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-white transition-colors">
              Chamber Schedule
            </Link>
            <Link to="/blog" className="hover:text-white transition-colors">
              Health Articles
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Credit line */}
        <div className="pt-4 mt-4 border-t border-white/5 text-center text-[11px] text-white/50">
          Presented by Hashtore
        </div>
      </div>
    </footer>
  );
}
