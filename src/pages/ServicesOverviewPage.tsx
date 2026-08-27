import React from 'react';
import { useRouter } from '../context/RouterContext';
import { SERVICES, DIAGNOSTIC_TESTS, HOSPITAL_INFO } from '../data/siteData';
import {
  Heart,
  Activity,
  Stethoscope,
  CheckCircle,
  ChevronRight,
  Calendar,
  Clock,
  ArrowRight
} from 'lucide-react';

export const ServicesOverviewPage: React.FC = () => {
  const { navigate, openAppointmentModal } = useRouter();

  return (
    <div id="services-overview-page" className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-slate-900 text-white py-14 lg:py-18 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-3">
            <button onClick={() => navigate('/')} className="hover:underline text-slate-400">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Services</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Specialized Medical Services
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Comprehensive Cardiology, Nephrology, and Advanced In-House Diagnostic testing at Dr. Vaggar Hospital, Vijayapura.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES.map((srv, index) => (
            <div
              key={srv.id}
              id={`service-detail-block-${srv.id}`}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center border border-teal-100 shadow-xs">
                    {srv.id.includes('cardio') && <Heart className="w-7 h-7 text-rose-600" />}
                    {srv.id.includes('nephro') && <Activity className="w-7 h-7 text-teal-600" />}
                    {srv.id.includes('diag') && <Stethoscope className="w-7 h-7 text-sky-600" />}
                  </div>

                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    {srv.title}
                  </h2>

                  {srv.doctorInCharge && (
                    <div className="text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-100">
                      Led by: {srv.doctorInCharge}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {srv.fullDescription}
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => navigate(`/services/${srv.slug}`)}
                      className="inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <span>Department Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => openAppointmentModal(srv.doctorInCharge, srv.id)}
                      className="inline-flex items-center justify-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors shadow-2xs"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book Consultation</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  {/* Conditions Treated */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-2">
                      Conditions Treated
                    </h3>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {srv.conditionsTreated.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Procedures & Highlights */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-2">
                      Procedures & Clinical Services
                    </h3>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {srv.procedures.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Diagnostic Tests Quick Strip */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">
              In-House Diagnostic Testing Facilities
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Get your cardiac and renal tests performed with same-day digital reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIAGNOSTIC_TESTS.map((test) => (
              <div
                key={test.id}
                className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-teal-700">{test.shortName}</span>
                    <span className="text-[11px] text-slate-500">{test.duration}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">{test.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{test.purpose}</p>
                </div>
                <button
                  onClick={() => openAppointmentModal('Diagnostic Lab', test.name)}
                  className="mt-4 w-full py-1.5 bg-white hover:bg-teal-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-semibold"
                >
                  Book Test
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
