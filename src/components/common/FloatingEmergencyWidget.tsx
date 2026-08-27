import React, { useState } from 'react';
import { Phone, MessageSquare, Calendar, X, AlertCircle } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/siteData';
import { useRouter } from '../../context/RouterContext';

export const FloatingEmergencyWidget: React.FC = () => {
  const { openAppointmentModal } = useRouter();
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <aside aria-label="Quick contact and emergency assistance" className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Tooltip / Notice */}
      {showTooltip && (
        <div className="bg-slate-900 text-white text-xs p-3 rounded-xl shadow-2xl border border-slate-700 max-w-xs mb-1 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <span className="font-bold text-teal-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> Emergency Support 24/7
            </span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Need urgent cardiac or kidney assistance in Vijayapura? Call our emergency helpline directly:
          </p>
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
            className="mt-2 block bg-rose-600 hover:bg-rose-500 text-white font-bold text-center py-1.5 rounded-lg text-xs"
          >
            Call {HOSPITAL_INFO.phoneFormatted}
          </a>
        </div>
      )}

      {/* WhatsApp Quick Chat */}
      <a
        id="floating-whatsapp-btn"
        href={HOSPITAL_INFO.social.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dr. Vaggar Hospital on WhatsApp"
        className="w-12 h-12 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white shadow-lg hover:shadow-emerald-700/50 flex items-center justify-center transition-all duration-200 hover:scale-110 group relative"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute right-14 bg-slate-900 text-white text-xs px-2.5 py-1 rounded-md shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>

      {/* Book Appointment floating button */}
      <button
        id="floating-book-appointment-btn"
        onClick={() => openAppointmentModal()}
        className="h-12 px-4 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white shadow-lg hover:shadow-teal-600/40 flex items-center gap-2 transition-all duration-200 hover:scale-105 group font-semibold text-xs sm:text-sm"
      >
        <Calendar className="w-5 h-5 text-teal-200" />
        <span className="hidden sm:inline">Book Appointment</span>
        <span className="sm:hidden">Book</span>
      </button>

      {/* Direct Call Button */}
      <a
        id="floating-call-btn"
        href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
        onMouseEnter={() => setShowTooltip(true)}
        aria-label="Call Dr. Vaggar Hospital Emergency Helpline"
        className="w-12 h-12 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-lg hover:shadow-rose-600/50 flex items-center justify-center transition-all duration-200 hover:scale-110 animate-pulse group relative"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-14 bg-slate-900 text-white text-xs px-2.5 py-1 rounded-md shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Emergency Call: {HOSPITAL_INFO.phoneFormatted}
        </span>
      </a>
    </aside>
  );
};
