import React, { useState, useEffect } from 'react';
import { useRouter } from '../../context/RouterContext';
import { HOSPITAL_INFO, SERVICES } from '../../data/siteData';
import { HospitalLogo } from '../common/HospitalLogo';
import {
  Heart,
  Activity,
  Menu,
  X,
  ChevronDown,
  Calendar,
  PhoneCall,
  Stethoscope,
  ShieldCheck
} from 'lucide-react';

export const Header: React.FC = () => {
  const { currentPath, navigate, openAppointmentModal } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesExpanded(false);
  };

  const isServicesActive = currentPath.startsWith('/services');

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 bg-white transition-shadow duration-200 ${
        isScrolled ? 'shadow-md border-b border-slate-200' : 'border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div
            id="brand-logo"
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <HospitalLogo className="w-12 h-12 sm:w-14 sm:h-14 group-hover:scale-105 transition-transform duration-200 drop-shadow-sm" />

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 leading-tight">
                  DR. VAGGAR
                </span>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-red-700 leading-tight">
                  HOSPITAL
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-bold text-slate-600 tracking-wide uppercase">
                Heart & Kidney Care Centre • Vijayapura
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1">
            <button
              id="nav-link-home"
              onClick={() => handleNavClick('/')}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                currentPath === '/'
                  ? 'text-teal-700 bg-teal-50/80 font-bold'
                  : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            <button
              id="nav-link-about"
              onClick={() => handleNavClick('/about-us')}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                currentPath === '/about-us'
                  ? 'text-teal-700 bg-teal-50/80 font-bold'
                  : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
              }`}
            >
              About Us
            </button>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                id="nav-link-services"
                onClick={() => handleNavClick('/services')}
                className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
                  isServicesActive
                    ? 'text-teal-700 bg-teal-50/80 font-bold'
                    : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180 text-teal-600' : 'text-slate-400'
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {servicesDropdownOpen && (
                <div className="absolute left-0 mt-0.5 w-72 rounded-xl bg-white shadow-xl border border-slate-200/80 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 border-b border-slate-100">
                    Specialized Departments
                  </div>

                  <button
                    id="dropdown-cardiology"
                    onClick={() => handleNavClick('/services/cardiology-services')}
                    className="w-full text-left px-4 py-2.5 hover:bg-teal-50/70 transition-colors flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 group-hover:bg-rose-100 transition-colors mt-0.5">
                      <Heart className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-teal-700">
                        Cardiology Services
                      </div>
                      <div className="text-xs text-slate-600">
                        Angioplasty, Echo, BP & Heart Care
                      </div>
                    </div>
                  </button>

                  <button
                    id="dropdown-nephrology"
                    onClick={() => handleNavClick('/services/nephrology-services')}
                    className="w-full text-left px-4 py-2.5 hover:bg-teal-50/70 transition-colors flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 group-hover:bg-teal-100 transition-colors mt-0.5">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-teal-700">
                        Nephrology Services
                      </div>
                      <div className="text-xs text-slate-600">
                        CKD, Dialysis, Stones & Renal Care
                      </div>
                    </div>
                  </button>

                  <button
                    id="dropdown-diagnostics"
                    onClick={() => handleNavClick('/services/diagnostic-tests')}
                    className="w-full text-left px-4 py-2.5 hover:bg-teal-50/70 transition-colors flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 group-hover:bg-sky-100 transition-colors mt-0.5">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-teal-700">
                        Diagnostic Tests
                      </div>
                      <div className="text-xs text-slate-600">
                        2D Echo, TMT, Holter, ABPM & Lab
                      </div>
                    </div>
                  </button>

                  <div className="border-t border-slate-100 mt-1 pt-1 px-3">
                    <button
                      onClick={() => handleNavClick('/services')}
                      className="w-full text-center py-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 hover:underline"
                    >
                      View All Services & Procedures →
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              id="nav-link-doctors"
              onClick={() => handleNavClick('/doctors')}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                currentPath === '/doctors'
                  ? 'text-teal-700 bg-teal-50/80 font-bold'
                  : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
              }`}
            >
              Doctors
            </button>

            <button
              id="nav-link-blog"
              onClick={() => handleNavClick('/blog')}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                currentPath.startsWith('/blog')
                  ? 'text-teal-700 bg-teal-50/80 font-bold'
                  : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
              }`}
            >
              Blog
            </button>

            <button
              id="nav-link-contact"
              onClick={() => handleNavClick('/contact-us')}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                currentPath === '/contact-us'
                  ? 'text-teal-700 bg-teal-50/80 font-bold'
                  : 'text-slate-700 hover:text-teal-600 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Header Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="header-call-btn"
              href={`tel:${HOSPITAL_INFO.phone}`}
              className="hidden xl:inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-teal-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-teal-600" />
              <span>Call: {HOSPITAL_INFO.phoneFormatted}</span>
            </a>

            <button
              id="header-appointment-btn"
              onClick={() => openAppointmentModal()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-150 transform active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="header-mobile-appointment-btn"
              onClick={() => openAppointmentModal()}
              className="inline-flex sm:hidden items-center gap-1 bg-teal-600 text-white text-xs font-semibold px-2.5 py-2 rounded-lg"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-slate-900" /> : <Menu className="w-6 h-6 text-slate-900" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-200 max-h-[80vh] overflow-y-auto">
          <button
            onClick={() => handleNavClick('/')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold ${
              currentPath === '/' ? 'bg-teal-50 text-teal-700 font-bold' : 'text-slate-800 hover:bg-slate-50'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleNavClick('/about-us')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold ${
              currentPath === '/about-us' ? 'bg-teal-50 text-teal-700 font-bold' : 'text-slate-800 hover:bg-slate-50'
            }`}
          >
            About Us
          </button>

          {/* Mobile Services Accordion */}
          <div>
            <div className="flex items-center justify-between w-full px-4 py-3 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-50">
              <span onClick={() => handleNavClick('/services')} className="flex-1 cursor-pointer">
                Services
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileServicesExpanded(!mobileServicesExpanded);
                }}
                className="p-1 rounded text-slate-500 hover:text-slate-800"
              >
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-200 ${
                    mobileServicesExpanded ? 'rotate-180 text-teal-600' : ''
                  }`}
                />
              </button>
            </div>

            {mobileServicesExpanded && (
              <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-lg border border-slate-100 mt-1">
                <button
                  onClick={() => handleNavClick('/services/cardiology-services')}
                  className="w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700 flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 text-rose-600" />
                  <span>Cardiology Services</span>
                </button>
                <button
                  onClick={() => handleNavClick('/services/nephrology-services')}
                  className="w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700 flex items-center gap-2"
                >
                  <Activity className="w-4 h-4 text-teal-600" />
                  <span>Nephrology Services</span>
                </button>
                <button
                  onClick={() => handleNavClick('/services/diagnostic-tests')}
                  className="w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700 flex items-center gap-2"
                >
                  <Stethoscope className="w-4 h-4 text-sky-600" />
                  <span>Diagnostic Tests (Echo, TMT, Holter)</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('/doctors')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold ${
              currentPath === '/doctors' ? 'bg-teal-50 text-teal-700 font-bold' : 'text-slate-800 hover:bg-slate-50'
            }`}
          >
            Doctors
          </button>

          <button
            onClick={() => handleNavClick('/blog')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold ${
              currentPath.startsWith('/blog') ? 'bg-teal-50 text-teal-700 font-bold' : 'text-slate-800 hover:bg-slate-50'
            }`}
          >
            Blog & Articles
          </button>

          <button
            onClick={() => handleNavClick('/contact-us')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold ${
              currentPath === '/contact-us' ? 'bg-teal-50 text-teal-700 font-bold' : 'text-slate-800 hover:bg-slate-50'
            }`}
          >
            Contact Us
          </button>

          {/* Quick actions inside drawer */}
          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openAppointmentModal();
              }}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 shadow"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Doctor Appointment</span>
            </button>

            <a
              href={`tel:${HOSPITAL_INFO.phone}`}
              className="w-full py-2.5 bg-slate-100 text-slate-800 hover:bg-slate-200 font-semibold rounded-lg flex items-center justify-center gap-2 text-sm"
            >
              <PhoneCall className="w-4 h-4 text-teal-600" />
              <span>Call: {HOSPITAL_INFO.phoneFormatted}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
