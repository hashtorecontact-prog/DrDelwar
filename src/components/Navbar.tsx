import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, MessageSquare, PhoneCall } from "lucide-react";
import { doctorData } from "../data/doctor";
import { getWhatsAppBookingUrl } from "../utils/whatsapp";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when location changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Experience", path: "/experience" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" }
  ];

  const whatsAppBookingUrl = getWhatsAppBookingUrl();

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#075B96]/10 py-3"
            : "bg-[#F8FBFD]/85 backdrop-blur-sm border-b border-transparent py-4 md:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8">
            {/* Zone 1: Brand Wordmark */}
            <Link
              to="/"
              className="flex items-center gap-3 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B96] rounded-md"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#075B96] to-[#008C9A] p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
                <img
                  src={doctorData.portraits.logo}
                  alt="Medical Logo"
                  className="w-full h-full object-contain p-1 rounded-lg bg-white"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base sm:text-lg text-[#123B5D] tracking-tight group-hover:text-[#075B96] transition-colors leading-tight">
                  Prof. Dr. M. H. M. Delwar
                </span>
                <span className="text-[11px] font-medium text-[#718096] tracking-wide">
                  Anesthesiologist & Critical Care
                </span>
              </div>
            </Link>

            {/* Zone 2: Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#243746]">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `whitespace-nowrap shrink-0 transition-colors py-1 relative hover:text-[#075B96] ${
                      isActive
                        ? "text-[#075B96] font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#075B96] after:rounded-full"
                        : "text-[#243746]/85"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Zone 3: Primary Action - WhatsApp Booking Only */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <a
                href={`tel:${doctorData.chambers[0].phone}`}
                className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-[#075B96] hover:text-[#075B96]/80 px-2.5 py-1.5 rounded-lg border border-[#075B96]/20 hover:bg-[#EAF5F8]/40 transition-colors"
                title="Chamber Phone"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>+880 9610-010615</span>
              </a>

              <a
                href={whatsAppBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#07866B] to-[#008C9A] hover:from-[#066f58] hover:to-[#007480] shadow-sm hover:shadow transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#07866B] focus-visible:ring-offset-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden gap-2">
              <a
                href={whatsAppBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden p-2 rounded-lg text-white bg-[#07866B] text-xs font-medium focus-visible:outline-none"
                aria-label="Book on WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#123B5D] hover:bg-[#EAF5F8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B96]"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#075B96]/10 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 shadow-xl transition-all">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#EAF5F8] text-[#075B96] font-semibold"
                        : "text-[#243746] hover:bg-slate-50"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                href={whatsAppBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#07866B] to-[#008C9A] shadow-md text-center"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Book Appointment on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Spacer to offset fixed navbar */}
      <div className="h-16 md:h-20" aria-hidden="true" />
    </>
  );
}
