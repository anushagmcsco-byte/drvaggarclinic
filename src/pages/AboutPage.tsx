import React from 'react';
import { useRouter } from '../context/RouterContext';
import { HOSPITAL_INFO, DOCTORS } from '../data/siteData';
import { HospitalLogo } from '../components/common/HospitalLogo';
import {
  Heart,
  Activity,
  ShieldCheck,
  Award,
  Users,
  Target,
  Eye,
  CheckCircle,
  Calendar,
  PhoneCall,
  MapPin,
  ChevronRight
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigate, openAppointmentModal } = useRouter();

  return (
    <div id="about-page" className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="bg-slate-900 text-white py-14 lg:py-18 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-3">
            <button onClick={() => navigate('/')} className="hover:underline text-slate-400">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>About Us</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                About Dr. Vaggar Hospital
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
                Specialized Heart and Kidney Hospital (Dr. Vaggar Clinic) delivering precision clinical care and diagnostic excellence in Vijayapura, Karnataka.
              </p>
            </div>
            <div className="shrink-0 bg-white/10 p-3 rounded-2xl border border-white/20 backdrop-blur-sm self-start md:self-auto">
              <HospitalLogo className="w-20 h-20 drop-shadow-md" />
            </div>
          </div>
        </div>
      </section>

      {/* Hospital Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-bold text-teal-700 uppercase tracking-wider bg-teal-50 px-2.5 py-1 rounded-md">
                Our Story & Purpose
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Pioneering Integrated Cardiovascular and Renal Medicine
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed">
                Founded by <strong className="text-slate-900">Dr. Goutam S. Vaggar</strong> (Consultant Interventional Cardiologist) and <strong className="text-slate-900">Dr. Monica R. Nayaka</strong> (Consultant Nephrologist), Dr. Vaggar Hospital was established to fulfill an urgent healthcare need in Vijayapura (Bijapur) and North Karnataka: access to superspeciality cardiac and kidney care without having to travel long distances to metro cities.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                Our hospital combines advanced digital diagnostic facilities—including 2D Echocardiography, Color Doppler, Treadmill Stress Testing (TMT), 24-Hour Holter ECG, and 24-Hour Ambulatory Blood Pressure Monitoring (ABPM)—with personalized medical treatment protocols for acute and chronic ailments.
              </p>

              <div className="p-4 bg-slate-50 border-l-4 border-teal-600 rounded-r-xl space-y-1">
                <h4 className="text-xs font-bold text-slate-900">The Cardio-Renal Connection:</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The heart and kidneys work in close coordination. Hypertension and diabetes frequently cause combined heart-kidney disease (Cardiorenal Syndrome). Having both specialists collaborating under one roof ensures harmonious treatment and maximum organ protection.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80"
                  alt="Medical diagnostic care"
                  className="rounded-2xl shadow-md h-52 w-full object-cover"
                />
                <div className="bg-teal-700 text-white p-5 rounded-2xl">
                  <div className="text-2xl font-bold font-mono">15+</div>
                  <div className="text-xs text-teal-100 font-medium">Years of Medical Leadership</div>
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="bg-slate-900 text-white p-5 rounded-2xl">
                  <div className="text-2xl font-bold font-mono text-teal-300">25,000+</div>
                  <div className="text-xs text-slate-300 font-medium">Patients Benefited</div>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80"
                  alt="Specialist doctor consultation"
                  className="rounded-2xl shadow-md h-52 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To deliver world-class, ethical, and evidence-based cardiac and renal healthcare to every patient, offering rapid diagnostic accuracy, preventive guidance, and compassionate therapeutic care at transparent and affordable costs.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To be the most trusted center of excellence for heart and kidney care in North Karnataka, recognized for clinical innovation, early disease prevention, patient education, and outstanding patient outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Doctors Overview */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold text-teal-700 uppercase tracking-wider bg-teal-50 px-2.5 py-1 rounded-md">
              Specialist Doctors
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Meet Our Chief Consultants
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row gap-6 items-start"
              >
                <img
                  src={doc.imageUrl}
                  alt={doc.name}
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl object-cover object-top shrink-0 border border-slate-300"
                />
                <div className="space-y-2 flex-1">
                  <span className="text-[11px] font-bold text-teal-700 bg-teal-100/60 px-2 py-0.5 rounded">
                    {doc.specialty}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                  <p className="text-xs text-slate-600 font-medium">{doc.qualifications}</p>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{doc.bio}</p>
                  <div className="pt-2">
                    <button
                      onClick={() => openAppointmentModal(doc.name)}
                      className="text-xs font-bold text-teal-700 hover:underline"
                    >
                      Book Consultation with {doc.name} →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & Infrastructure */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold text-teal-700 uppercase tracking-wider bg-teal-50 px-2.5 py-1 rounded-md">
              Hospital Infrastructure
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Modern Facilities for Patient Comfort & Safety
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                01
              </div>
              <h4 className="text-base font-bold text-slate-900">Digital Cardiology Diagnostic Lab</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Computerized 2D Echocardiogram with Color Doppler, Digital 12-Lead ECG, and computer-controlled Treadmill Stress Test (TMT).
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                02
              </div>
              <h4 className="text-base font-bold text-slate-900">24-Hour Ambulatory Monitoring Unit</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Continuous 24-hr Holter ECG monitors for arrhythmia detection and 24-hr ABPM devices for nocturnal blood pressure profiling.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                03
              </div>
              <h4 className="text-base font-bold text-slate-900">Renal & Dialysis Consultation Suites</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Specialized clinics for Chronic Kidney Disease (CKD) staging, pre-dialysis preparation, AV fistula care, and transplant guidance.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                04
              </div>
              <h4 className="text-base font-bold text-slate-900">Emergency Care & Rapid Triage</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Round-the-clock emergency support for acute chest pain, hypertensive crisis, acute breathlessness, and renal failure.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                05
              </div>
              <h4 className="text-base font-bold text-slate-900">Preventive Health & Renal Dietetics</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Custom dietary planning for low sodium, low potassium, diabetic kidney disease, and post-angioplasty rehabilitation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                06
              </div>
              <h4 className="text-base font-bold text-slate-900">Central Location in Vijayapura</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Conveniently located near the main bus stand at Meenaxi Chowk, Godbole Mala, with easy accessibility for patients across districts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-14 bg-gradient-to-r from-teal-800 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Ready to Schedule Your Appointment?
          </h2>
          <p className="text-sm text-teal-100 max-w-xl mx-auto">
            Book an in-person consultation with Dr. Goutam S. Vaggar or Dr. Monica R. Nayaka today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => openAppointmentModal()}
              className="bg-white text-teal-900 hover:bg-teal-50 font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow transition-colors"
            >
              Book Doctor Appointment
            </button>
            <a
              href={`tel:${HOSPITAL_INFO.phone}`}
              className="bg-teal-700 hover:bg-teal-600 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl border border-teal-500 transition-colors"
            >
              Call: {HOSPITAL_INFO.phoneFormatted}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
