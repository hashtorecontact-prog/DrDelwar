import { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Send,
  Sparkles,
  ExternalLink,
  MessageSquare,
  ShieldCheck
} from "lucide-react";
import Meta from "../components/Meta";
import { doctorData, ChamberInfo } from "../data/doctor";
import { getWhatsAppBookingUrl, openWhatsAppBooking } from "../utils/whatsapp";

export default function ContactPage() {
  const [activeChamberId, setActiveChamberId] = useState(
    doctorData.chambers[0].id
  );

  // Form states for WhatsApp message generator
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [chamberSelect, setChamberSelect] = useState(doctorData.chambers[0].name);
  const [preferredDate, setPreferredDate] = useState("");
  const [serviceCategory, setServiceCategory] = useState("Pre-Anesthesia Evaluation");
  const [message, setMessage] = useState("");

  const activeChamber =
    doctorData.chambers.find((c) => c.id === activeChamberId) ||
    doctorData.chambers[0];

  const handleLaunchWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsAppBooking({
      patientName: name,
      chamberName: chamberSelect,
      serviceTitle: serviceCategory,
      preferredDate: preferredDate,
      notes: message ? `${message} (Contact Phone: ${phone})` : (phone ? `Contact Phone: ${phone}` : "")
    });
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Chamber Locations & Appointments | Prof. Dr. M. H. M. Delwar Hossain",
    description: "Consultation chambers, visiting hours, and WhatsApp appointment booking for Prof. Dr. M. H. M. Delwar Hossain at Ibn Sina Dhanmondi, Universal Medical College, and Mahmuda Medical Mirpur DOHS.",
    mainEntity: {
      "@type": "Physician",
      name: "Brig. Gen. (Retd.) Prof. Dr. M. H. M. Delwar Hossain",
      telephone: "+8801718146276",
      email: "contact@drmhmdelwar.com"
    }
  };

  return (
    <div className="space-y-16 lg:space-y-24 py-8">
      {/* DYNAMIC SEO META */}
      <Meta
        title="Chamber Locations & WhatsApp Appointment | Prof. Dr. M. H. M. Delwar Hossain"
        description="Book consultation with Prof. Dr. M. H. M. Delwar Hossain via WhatsApp (+880 1718-146276). Chambers at Ibn Sina Dhanmondi, Universal Medical College Hospital, and Mahmuda Medical Mirpur DOHS."
        canonicalPath="/contact"
        keywords={[
          "Dr Delwar Hossain appointment",
          "Ibn Sina Dhanmondi chamber schedule",
          "Universal Medical College ICU consultant",
          "Mahmuda Medical Mirpur DOHS visit",
          "WhatsApp appointment doctor dhaka",
          "Anesthesiologist consultation Dhaka"
        ]}
        schema={contactSchema}
      />

      {/* 1. PAGE HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#07866B] uppercase tracking-wider bg-[#07866B]/10 px-3 py-1.5 rounded-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>WhatsApp Appointment & Chambers</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#123B5D] tracking-tight">
          Chamber Locations & WhatsApp Appointments
        </h1>

        <p className="text-base sm:text-lg text-[#718096] max-w-2xl mx-auto">
          All appointment bookings are handled directly via WhatsApp for fast scheduling and instant serial confirmation.
        </p>

        {/* Quick Contact Action Pills */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <a
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#07866B] hover:bg-[#066f58] transition-colors shadow-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Direct WhatsApp: +880 1718-146276</span>
          </a>

          <a
            href={`mailto:${doctorData.contact.email}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#123B5D] bg-white border border-[#075B96]/20 hover:bg-[#EAF5F8] transition-colors shadow-2xs"
          >
            <Mail className="w-4 h-4 text-[#075B96]" />
            <span>{doctorData.contact.email}</span>
          </a>
        </div>
      </section>

      {/* 2. CHAMBERS GRID WITH ACCURATE PDF DETAILS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <h2 className="text-2xl font-bold text-[#123B5D]">
            Official Consultation Chambers
          </h2>
          <p className="text-xs sm:text-sm text-[#718096]">
            Select a chamber below to view schedule, map directions, or book on WhatsApp.
          </p>
        </div>

        {/* Chamber Selection Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doctorData.chambers.map((chamber: ChamberInfo) => {
            const isSelected = activeChamberId === chamber.id;

            return (
              <div
                key={chamber.id}
                onClick={() => setActiveChamberId(chamber.id)}
                className={`p-6 rounded-3xl border text-left cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? "bg-white border-[#075B96] ring-2 ring-[#075B96]/20 shadow-md"
                    : "bg-white/80 border-slate-200 hover:border-[#075B96]/40 hover:bg-white shadow-xs"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${
                        isSelected
                          ? "bg-[#075B96] text-white"
                          : "bg-slate-100 text-[#718096]"
                      }`}
                    >
                      {chamber.locationArea}
                    </span>
                    {chamber.position && (
                      <span className="text-[10px] font-semibold text-[#008C9A]">
                        {chamber.position}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#123B5D]">
                      {chamber.name}
                    </h3>
                    <p className="text-xs text-[#718096] mt-1 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#075B96] shrink-0 mt-0.5" />
                      <span>{chamber.address}</span>
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#EAF5F8]/50 border border-[#075B96]/10 space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#008C9A] shrink-0" />
                      <span className="font-semibold text-[#123B5D]">
                        {chamber.visitingHours}
                      </span>
                      <span className="text-[#718096]">({chamber.closedOn})</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#07866B] shrink-0" />
                      <span className="font-bold text-[#075B96]">
                        {chamber.phoneDisplay}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={getWhatsAppBookingUrl({ chamberName: chamber.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#07866B] hover:bg-[#066f58] px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Book on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${chamber.phone}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#718096] hover:text-[#123B5D]"
                  >
                    <Phone className="w-3 h-3" />
                    <span>Call Desk</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Chamber Map & Directions */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#075B96]/15 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-[#008C9A] uppercase tracking-wider">
                Chamber Map & Directions
              </span>
              <h3 className="text-xl font-bold text-[#123B5D]">
                {activeChamber.name}
              </h3>
              <p className="text-xs text-[#718096] mt-0.5">
                {activeChamber.address} · Hours: {activeChamber.visitingHours} ({activeChamber.closedOn})
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={getWhatsAppBookingUrl({ chamberName: activeChamber.name })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#07866B] hover:bg-[#066f58] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Book This Chamber via WhatsApp</span>
              </a>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(activeChamber.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#075B96] bg-[#EAF5F8] hover:bg-[#EAF5F8]/80 transition-colors"
              >
                <span>Google Maps App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <iframe
              title={`Map of ${activeChamber.name}`}
              src={activeChamber.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 3. DIRECT WHATSAPP APPOINTMENT BUILDER */}
      <section id="appointment" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#075B96]/15 shadow-sm space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#07866B] bg-[#07866B]/10 px-3 py-1 rounded-md">
              Direct WhatsApp Booking
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123B5D]">
              Book Appointment via WhatsApp
            </h2>
            <p className="text-xs sm:text-sm text-[#718096] max-w-lg mx-auto">
              Select your preferred chamber and symptoms below. Clicking the button will launch WhatsApp with your pre-formatted appointment request directly to the doctor's clinic line.
            </p>
          </div>

          <form onSubmit={handleLaunchWhatsApp} className="space-y-5">
            {/* Chamber Picker */}
            <div>
              <label className="block text-xs font-bold text-[#123B5D] uppercase tracking-wider mb-2">
                1. Select Preferred Chamber *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {doctorData.chambers.map((c) => (
                  <label
                    key={c.id}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex flex-col justify-between ${
                      chamberSelect === c.name
                        ? "bg-[#EAF5F8] border-[#075B96] ring-1 ring-[#075B96]"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="chamberSelect"
                          value={c.name}
                          checked={chamberSelect === c.name}
                          onChange={() => setChamberSelect(c.name)}
                          className="text-[#075B96]"
                        />
                        <span className="font-bold text-[#123B5D]">
                          {c.shortName}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#718096] mt-1 pl-5">
                        {c.visitingHours}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#243746] mb-1">
                  Patient Full Name (Optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mohammad Aminul"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#07866B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#243746] mb-1">
                  Contact Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1XXXXXXXXX"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#07866B]"
                />
              </div>
            </div>

            {/* Service & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#243746] mb-1">
                  Consultation Department / Purpose
                </label>
                <select
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#07866B]"
                >
                  <option value="Pre-Anesthesia Evaluation">
                    Pre-Anesthesia Evaluation for Upcoming Surgery
                  </option>
                  <option value="Chronic Pain / Maxillary Nerve Block">
                    Chronic Pain Management (Maxillary Block / Facial Pain)
                  </option>
                  <option value="Spine & Joint Arthritis Therapy">
                    Spine, Sciatica & Joint Arthritis Injections
                  </option>
                  <option value="Critical Care / ICU Case Review">
                    Critical Care (ICU) Consultation & Inpatient Review
                  </option>
                  <option value="Post-Surgical Pain Consultation">
                    Post-Surgical Pain & Medication Management
                  </option>
                  <option value="General Health / Second Opinion">
                    Second Opinion / General Consultation
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#243746] mb-1">
                  Preferred Date (Optional)
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#07866B]"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-medium text-[#243746] mb-1">
                Medical Notes / Symptoms (Optional)
              </label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mention upcoming surgery name or how long you have had pain..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#07866B]"
              />
            </div>

            {/* Launch WhatsApp Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-[#07866B] to-[#008C9A] hover:from-[#066f58] hover:to-[#007480] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Open WhatsApp to Book Appointment (+880 1718-146276)</span>
              </button>
            </div>

            <p className="text-[11px] text-center text-[#718096] pt-1">
              You will be connected directly with the clinic assistant on WhatsApp for instant confirmation.
            </p>
          </form>
        </div>
      </section>

      {/* 4. CLINICAL SAFETY & PRIVACY NOTE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-2xl bg-white border border-[#075B96]/15 shadow-xs flex items-start gap-3.5 text-xs text-[#243746]">
          <ShieldCheck className="w-5 h-5 text-[#07866B] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-[#123B5D]">
              Direct Doctor Clinic Communication
            </p>
            <p className="text-[#718096] leading-relaxed">
              Appointment requests and surgical documentation can be shared confidentially via the verified WhatsApp channel (<strong>+880 1718-146276</strong>) or via official email (<strong>contact@drmhmdelwar.com</strong>).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
