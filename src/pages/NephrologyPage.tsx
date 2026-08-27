import React from 'react';
import { useRouter } from '../context/RouterContext';
import { SERVICES, DOCTORS, HOSPITAL_INFO } from '../data/siteData';
import {
  Activity,
  Heart,
  CheckCircle,
  Calendar,
  PhoneCall,
  ChevronRight,
  ShieldCheck,
  Zap,
  HelpCircle,
  Clock
} from 'lucide-react';

export const NephrologyPage: React.FC = () => {
  const { navigate, openAppointmentModal } = useRouter();
  const service = SERVICES.find(s => s.id === 'nephrology-services')!;
  const doctor = DOCTORS[1]; // Dr. Monica R. Nayaka

  return (
    <div id="nephrology-page" className="min-h-screen bg-slate-50">
      {/* Page Hero */}
      <section className="bg-slate-900 text-white py-14 lg:py-18 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-3">
            <button onClick={() => navigate('/')} className="hover:underline text-slate-400">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button onClick={() => navigate('/services')} className="hover:underline text-slate-400">Services</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Nephrology Services</span>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 text-teal-400 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
              Department of Nephrology & Kidney Care
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Nephrology & Kidney Care Services
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Led by Dr. Monica R. Nayaka (Consultant Nephrologist & Kidney Transplant Physician). Specialized management of CKD, diabetic kidney disease, dialysis, and hypertension in Vijayapura.
          </p>
        </div>
      </section>

      {/* Main Content & Sidebar Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-10">
              {/* Overview Box */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Comprehensive Renal Care in Vijayapura
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Kidneys are vital organs responsible for filtering blood, removing toxic metabolic wastes, balancing electrolytes, and regulating blood pressure. The Nephrology Department at Dr. Vaggar Hospital, under <strong>Dr. Monica R. Nayaka</strong>, is dedicated to diagnosing kidney ailments in their early stages to prevent or halt progression to renal failure.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We offer individualized treatment protocols for chronic kidney disease (CKD), acute kidney injury (AKI), diabetic nephropathy, resistant hypertension, glomerular disorders, and post-transplant care.
                </p>
              </div>

              {/* Conditions Treated */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Kidney Conditions Diagnosed & Treated
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.conditionsTreated.map((cond, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <CheckCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span className="font-medium">{cond}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical Procedures & Services */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Nephrology Procedures & Dialysis Care
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.procedures.map((proc, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <Zap className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span className="font-medium">{proc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              {service.faqs && (
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-teal-600" />
                    <span>Frequently Asked Questions</span>
                  </h3>
                  <div className="space-y-4">
                    {service.faqs.map((faq, idx) => (
                      <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
                        <h4 className="text-sm font-bold text-slate-900">{faq.question}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Doctor Card & Quick Action */}
            <div className="lg:col-span-4 space-y-6">
              {/* Doctor Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md inline-block">
                  Head of Nephrology
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={doctor.imageUrl}
                    alt={doctor.name}
                    className="w-20 h-20 rounded-xl object-cover object-top border border-slate-200"
                  />
                  <div>
                    <h4 className="text-base font-bold text-slate-900">{doctor.name}</h4>
                    <p className="text-xs text-teal-700 font-semibold">{doctor.qualifications}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{doctor.experienceYears}+ Years Experience</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-2">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-800">OPD Timings:</span>
                      <p>{doctor.opdTimings}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => openAppointmentModal(doctor.name, 'Nephrology')}
                  className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment with Dr. Monica</span>
                </button>
              </div>

              {/* Kidney Health Screening Callout */}
              <div className="bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-2xl p-6 border border-teal-700 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                  Renal Health Screening
                </span>
                <h4 className="text-base font-bold">Have Diabetes or High Blood Pressure?</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Regular urine microalbumin and serum creatinine tests can detect kidney damage years before symptoms appear.
                </p>
                <button
                  onClick={() => openAppointmentModal('Nephrology', 'Kidney Screening')}
                  className="w-full py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold rounded-xl transition-colors"
                >
                  Book Kidney Checkup
                </button>
              </div>

              {/* Related Services */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Other Specialized Departments
                </h4>
                <div className="space-y-2">
                  <button
                    onClick={() => navigate('/services/cardiology-services')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-teal-700 flex items-center justify-between border border-slate-100"
                  >
                    <span>Cardiology & Angioplasty</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigate('/services/diagnostic-tests')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-teal-700 flex items-center justify-between border border-slate-100"
                  >
                    <span>Diagnostic Tests (2D Echo, TMT, Lab)</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
