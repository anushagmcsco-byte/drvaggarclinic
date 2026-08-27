import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/siteData';
import { useRouter } from '../../context/RouterContext';

export const TopBar: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div id="site-topbar" className="bg-slate-900 text-slate-200 text-xs py-2 px-4 sm:px-8 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        {/* Left: Contact Info */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-slate-300">
          <a
            id="topbar-phone"
            href={`tel:${HOSPITAL_INFO.phone}`}
            className="flex items-center gap-1.5 hover:text-teal-400 transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-teal-400" />
            <span>{HOSPITAL_INFO.phoneFormatted}</span>
          </a>

          <a
            id="topbar-email"
            href={`mailto:${HOSPITAL_INFO.email}`}
            className="flex items-center gap-1.5 hover:text-teal-400 transition-colors hidden sm:flex"
          >
            <Mail className="w-3.5 h-3.5 text-teal-400" />
            <span>{HOSPITAL_INFO.email}</span>
          </a>

          <div className="flex items-center gap-1.5 text-slate-400 hidden lg:flex">
            <MapPin className="w-3.5 h-3.5 text-teal-400" />
            <span>Meenaxi Chowk, Vijayapura, Karnataka</span>
          </div>
        </div>

        {/* Right: Timings & Admin Entry */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-1.5 text-slate-300 hidden sm:flex">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Mon-Sat: 9:00 AM - 8:00 PM</span>
          </div>

          <a
            id="topbar-whatsapp"
            href={HOSPITAL_INFO.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 bg-emerald-700 hover:bg-emerald-600 text-white px-2.5 py-0.5 rounded-full font-medium transition-colors"
          >
            <MessageSquare className="w-3 h-3" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={() => navigate('/admin')}
            id="topbar-admin-link"
            className="inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-teal-300 hover:text-white px-2.5 py-0.5 rounded-full font-semibold border border-slate-700 hover:border-teal-500/40 transition-all cursor-pointer"
            title="Doctor & Staff Admin Portal"
          >
            <ShieldCheck className="w-3 h-3 text-teal-400" />
            <span>Doctor / Admin Login</span>
          </button>
        </div>
      </div>
    </div>
  );
};
