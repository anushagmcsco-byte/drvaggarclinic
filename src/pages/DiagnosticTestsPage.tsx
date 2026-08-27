import React from 'react';
import { useRouter } from '../context/RouterContext';
import { DIAGNOSTIC_TESTS, SERVICES, HOSPITAL_INFO } from '../data/siteData';
import {
  Stethoscope,
  Heart,
  Activity,
  CheckCircle,
  Calendar,
  PhoneCall,
  ChevronRight,
  ShieldCheck,
  Zap,
  Clock,
  FileText,
  AlertCircle
} from 'lucide-react';

export const DiagnosticTestsPage: React.FC = () => {
  const { navigate, openAppointmentModal } = useRouter();
  const service = SERVICES.find(s => s.id === 'diagnostic-tests')!;

  return (
    <div id="diagnostic-tests-page" className="min-h-screen bg-slate-50">
      {/* Page Hero */}
      <section className="bg-slate-900 text-white py-14 lg:py-18 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-3">
            <button onClick={() => navigate('/')} className="hover:underline text-slate-400">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button onClick={() => navigate('/services')} className="hover:underline text-slate-400">Services</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Diagnostic Tests</span>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 text-sky-400 flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-sky-300 uppercase tracking-wider">
              Diagnostic & Imaging Centre • Vijayapura
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Diagnostic Tests & Specialized Lab
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            State-of-the-art non-invasive cardiac and renal diagnostics: 2D Echo, Color Doppler, TMT, 24-hr Holter, 24-hr ABPM, and Digital ECG with same-day reports.
          </p>
        </div>
      </section>

      {/* Main Diagnostic Tests Catalog */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Intro Box */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              Precision Diagnostics for Timely Clinical Intervention
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">
              Accurate diagnostics are the foundation of successful medical care. At Dr. Vaggar Hospital, our diagnostic facility is equipped with computerized, calibrated medical technologies to provide definitive assessments of cardiac rhythm, valve mechanics, coronary perfusion, and kidney filtration efficiency.
            </p>
          </div>

          {/* Test Cards List */}
          <div className="space-y-8">
            {DIAGNOSTIC_TESTS.map((test) => (
              <div
                key={test.id}
                id={`test-detail-${test.id}`}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-teal-400 transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-md border border-teal-100">
                        {test.shortName}
                      </span>
                      <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500" /> Duration: {test.duration}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900">
                      {test.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {test.description}
                    </p>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2 text-xs">
                      <div>
                        <strong className="text-slate-800">Clinical Purpose:</strong>{' '}
                        <span className="text-slate-600">{test.purpose}</span>
                      </div>
                      <div>
                        <strong className="text-slate-800">Patient Preparation:</strong>{' '}
                        <span className="text-slate-600">{test.preparation}</span>
                      </div>
                      <div>
                        <strong className="text-slate-800">Report Availability:</strong>{' '}
                        <span className="text-slate-600">{test.reportDelivery}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-slate-50/80 p-5 rounded-xl border border-slate-100 space-y-4 flex flex-col justify-between h-full">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Key Benefits & Features
                      </h4>
                      <ul className="space-y-2 text-xs text-slate-600">
                        {test.keyBenefits.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => openAppointmentModal('Diagnostic Lab', test.name)}
                      className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition-colors shadow-2xs flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book This Test</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Test Preparation Advice Banner */}
          <div className="bg-teal-50 border border-teal-200 rounded-2xl p-6 sm:p-8 flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
            <div className="space-y-2 text-xs sm:text-sm">
              <h4 className="font-bold text-teal-950">
                General Diagnostic Guidelines for Patients
              </h4>
              <p className="text-teal-800 leading-relaxed">
                Please bring any past medical records, previous ECGs, and current medication lists to your appointment. For fasting blood tests or specific stress test preparations, feel free to verify instructions with our reception desk by calling <strong className="text-teal-950">{HOSPITAL_INFO.phoneFormatted}</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
