import React from 'react';
import { useRouter } from '../context/RouterContext';
import { DOCTORS, HOSPITAL_INFO } from '../data/siteData';
import {
  Heart,
  Activity,
  Award,
  CheckCircle,
  Calendar,
  PhoneCall,
  Mail,
  Clock,
  MapPin,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export const DoctorsPage: React.FC = () => {
  const { navigate, openAppointmentModal } = useRouter();

  return (
    <div id="doctors-page" className="min-h-screen bg-slate-50">
      {/* Page Hero */}
      <section className="bg-slate-900 text-white py-14 lg:py-18 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-3">
            <button onClick={() => navigate('/')} className="hover:underline text-slate-400">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Doctors</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Our Specialist Medical Team
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Meet the experienced doctors leading cardiac and kidney care at Dr. Vaggar Hospital, Vijayapura.
          </p>
        </div>
      </section>

      {/* Doctor Detailed Profiles */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              id={`doctor-full-profile-${doc.id}`}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Doctor Avatar & Quick Contact */}
                <div className="lg:col-span-4 space-y-5">
                  <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-200">
                    <img
                      src={doc.imageUrl}
                      alt={doc.name}
                      className="w-full h-80 object-cover object-top"
                    />
                    <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded-lg">
                      {doc.experienceYears}+ Years Clinical Experience
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2.5 text-xs">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-900">OPD Timings:</span>
                        <p className="text-slate-600">{doc.opdTimings}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-slate-700 pt-1 border-t border-slate-200">
                      <PhoneCall className="w-4 h-4 text-teal-600 shrink-0" />
                      <a href={`tel:${doc.contactNumber}`} className="font-semibold hover:text-teal-700">
                        {HOSPITAL_INFO.phoneFormatted}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => openAppointmentModal(doc.name, doc.specialty)}
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow transition-colors flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment with {doc.name}</span>
                  </button>
                </div>

                {/* Doctor Bio & Clinical Focus */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-md border border-teal-100 uppercase tracking-wider inline-block mb-2">
                      {doc.specialty} Department
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {doc.name}
                    </h2>
                    <p className="text-sm font-semibold text-teal-800 mt-1">
                      {doc.qualifications}
                    </p>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {doc.designation}
                    </p>
                  </div>

                  <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3">
                    <p>{doc.bio}</p>
                    <p>
                      Dr. {doc.name.split(' ')[1]} is committed to delivering patient-centric medical advice, transparent diagnostic reviews, and holistic care for patients across Vijayapura, Bagalkot, Belagavi, Kalaburagi, and Solapur.
                    </p>
                  </div>

                  {/* Specializations */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-2">
                      Key Clinical Focus Areas
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {doc.specializations.map((spec, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Memberships & Affiliations */}
                  {doc.memberships && (
                    <div className="space-y-2 pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Professional Memberships & Accreditations
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {doc.memberships.map((m, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
