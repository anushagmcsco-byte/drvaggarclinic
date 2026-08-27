import React from 'react';
import { useRouter } from '../context/RouterContext';
import { useHospitalData } from '../context/BlogContext';
import { HOSPITAL_INFO, DOCTORS, SERVICES, DIAGNOSTIC_TESTS, BLOG_POSTS, TESTIMONIALS, drGoutamExactPortrait } from '../data/siteData';
import { HospitalLogo } from '../components/common/HospitalLogo';
import {
  Heart,
  Activity,
  Stethoscope,
  Calendar,
  PhoneCall,
  Clock,
  MapPin,
  CheckCircle,
  ShieldCheck,
  Award,
  Users,
  ChevronRight,
  Star,
  ArrowRight,
  Sparkles,
  Zap,
  FileText
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { navigate, openAppointmentModal } = useRouter();
  const { blogs } = useHospitalData();

  const previewBlogs = blogs && blogs.length > 0 ? blogs.slice(0, 3) : BLOG_POSTS.slice(0, 3);

  return (
    <div id="home-page" className="min-h-screen bg-slate-50">
      {/* 1. HERO BANNER SECTION */}
      <section id="hero-section" className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white overflow-hidden py-16 lg:py-24">
        {/* Background decorative grid & glow */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-rose-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col: Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-900/60 border border-teal-500/30 text-teal-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                <span>Premier Heart & Kidney Care Centre in Vijayapura</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Advanced Cardiology & <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-400">
                  Nephrology Care
                </span>{' '}
                Under One Roof
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Led by <span className="text-white font-semibold">Dr. Goutam S. Vaggar</span> (Consultant Interventional Cardiologist) and <span className="text-white font-semibold">Dr. Monica R. Nayaka</span> (Consultant Nephrologist). Comprehensive cardiac interventions, dialysis guidance, and precision 2D Echo diagnostics.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  id="hero-book-btn"
                  onClick={() => openAppointmentModal()}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-teal-500/30 transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  <Calendar className="w-5 h-5 text-teal-100" />
                  <span>Book Doctor Appointment</span>
                </button>

                <a
                  id="hero-call-btn"
                  href={`tel:${HOSPITAL_INFO.phone}`}
                  className="inline-flex items-center gap-2 bg-slate-800/80 hover:bg-slate-700 text-slate-100 border border-slate-700 font-semibold px-5 py-3.5 rounded-xl transition-all duration-200"
                >
                  <PhoneCall className="w-5 h-5 text-teal-400" />
                  <span>Call: {HOSPITAL_INFO.phoneFormatted}</span>
                </a>
              </div>

              {/* Key Trust Badges */}
              <div className="pt-6 border-t border-slate-700/60 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Senior Specialists</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Same-Day 2D Echo & Lab</span>
                </div>
                <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                  <CheckCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>24/7 Emergency Support</span>
                </div>
              </div>
            </div>

            {/* Right Col: Hero Doctor Banner Photo Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 border-2 border-teal-500/30 shadow-2xl shadow-teal-950/50 group">
                {/* Main Doctor Banner Image */}
                <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden bg-slate-950">
                  <img
                    src={drGoutamExactPortrait}
                    alt="Dr. Goutam S. Vaggar - Consultant Cardiologist at Dr. Vaggar Hospital"
                    className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-500"
                  />
                  {/* Subtle Gradient Overlays for Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/30 via-transparent to-transparent"></div>

                  {/* Top Floating Badge: Chief Cardiologist */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/85 border border-teal-500/40 text-white text-xs font-semibold backdrop-blur-md shadow-lg">
                      <HospitalLogo className="w-5 h-5 shrink-0" showMotto={false} />
                      <span className="text-teal-300">Chief Clinical Director</span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600/90 text-white text-xs font-bold shadow-lg backdrop-blur-md">
                      <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      <span>16+ Yrs Exp</span>
                    </div>
                  </div>

                  {/* Bottom Doctor Details Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-red-600 text-white text-[11px] font-black uppercase tracking-wider">
                        Cardiologist
                      </span>
                      <span className="text-xs text-teal-300 font-medium">MBBS, MD, DM (Cardiology), FESC</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        Dr. Goutam S. Vaggar
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 font-medium mt-0.5">
                        Consultant Adult & Pediatric Interventional Cardiologist
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-700/80">
                      <div className="flex items-center gap-1.5 text-xs text-slate-300">
                        <Clock className="w-3.5 h-3.5 text-teal-400" />
                        <span>Daily OPD: 9:30 AM – 8:00 PM</span>
                      </div>
                      <button
                        onClick={() => openAppointmentModal('dr-goutam-s-vaggar')}
                        className="text-xs bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shrink-0"
                      >
                        <span>Consult</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Secondary Specialist Strip (Dr. Monica R. Nayaka) */}
                <div
                  onClick={() => navigate('/doctors')}
                  className="bg-slate-900/95 border-t border-slate-800 p-3.5 flex items-center justify-between hover:bg-slate-850 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-teal-500/30 shrink-0">
                      <img
                        src={DOCTORS[1].imageUrl}
                        alt={DOCTORS[1].name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-bold text-white">{DOCTORS[1].name}</h4>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-sky-950 text-sky-300 border border-sky-800">Nephrology</span>
                      </div>
                      <p className="text-[11px] text-slate-400">Chief Consultant Nephrologist & Kidney Specialist</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK HIGHLIGHTS / PILLARS BAR */}
      <section id="highlights-bar" className="bg-white border-b border-slate-200 py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Cardiology Expertise</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Angioplasty, 2D Echo, BP and heart failure management.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Nephrology & Dialysis</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  CKD stages 1-5, kidney stones, and transplant evaluation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Advanced Diagnostics</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  TMT stress test, 24-hr Holter, ABPM and renal lab.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">24/7 Emergency Support</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Round-the-clock cardiac and renal emergency response.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT HOSPITAL & STATS */}
      <section id="about-overview-section" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image & Stats Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80"
                  alt="Dr. Vaggar Hospital Facility"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck className="w-5 h-5 text-teal-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                      Excellence in Healthcare
                    </span>
                  </div>
                  <h3 className="text-lg font-bold">Dr. Vaggar's Heart & Kidney Care Centre</h3>
                  <p className="text-xs text-slate-300 mt-1">Meenaxi Chowk, Vijayapura (Bijapur), Karnataka</p>
                </div>
              </div>

              {/* Floating Stat Badge */}
              <div className="absolute -bottom-6 -right-4 bg-white rounded-xl p-4 shadow-xl border border-slate-200 hidden sm:flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xl">
                  15+
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase">Years Combined</div>
                  <div className="text-xs text-slate-500">Clinical Excellence</div>
                </div>
              </div>
            </div>

            {/* Right: Hospital Overview */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-wider">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-600"></span>
                About Dr. Vaggar Hospital
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Dedicated Cardiac and Renal Healthcare for Vijayapura & North Karnataka
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Established with the vision to deliver high-standard cardiovascular and nephrological medical care, Dr. Vaggar Hospital brings together clinical mastery, modern diagnostic equipment, and patient empathy.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Because the heart and kidneys share a deeply interconnected vascular relationship (Cardiorenal Syndrome), having senior specialists in both disciplines under one roof guarantees integrated, synchronized treatment for high blood pressure, diabetes, heart failure, and renal complications.
              </p>

              {/* Bullet Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                  <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Advanced 2D Echo & Color Doppler</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                  <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Chronic Kidney Disease (CKD) Care</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                  <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>24-Hour Holter & ABPM Monitoring</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                  <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Transparent & Ethical Medical Practice</span>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  id="about-learn-more-btn"
                  onClick={() => navigate('/about-us')}
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors"
                >
                  <span>Learn More About Our Hospital</span>
                  <ArrowRight className="w-4 h-4 text-teal-400" />
                </button>

                <button
                  onClick={() => openAppointmentModal()}
                  className="inline-flex items-center gap-2 text-teal-700 hover:text-teal-800 text-xs font-bold underline"
                >
                  <span>Schedule an OPD Visit →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE SPECIALTY SERVICES */}
      <section id="services-section" className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-teal-600"></span>
              Specialized Departments
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Comprehensive Heart & Kidney Services
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              From preventative wellness screenings and outpatient clinics to emergency interventions and chronic disease management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((srv) => (
              <div
                key={srv.id}
                id={`service-card-${srv.id}`}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-teal-400/80 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white text-teal-700 shadow-sm border border-slate-200 flex items-center justify-center mb-5 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    {srv.id.includes('cardio') && <Heart className="w-6 h-6" />}
                    {srv.id.includes('nephro') && <Activity className="w-6 h-6" />}
                    {srv.id.includes('diag') && <Stethoscope className="w-6 h-6" />}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {srv.shortDescription}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-200/80">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Key Highlights:
                    </div>
                    {srv.conditionsTreated.slice(0, 4).map((cond, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                        <span className="line-clamp-1">{cond}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-200 flex items-center justify-between">
                  <button
                    onClick={() => navigate(`/services/${srv.slug}`)}
                    className="text-xs font-bold text-teal-700 group-hover:text-teal-800 flex items-center gap-1"
                  >
                    <span>Explore Department</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => openAppointmentModal(srv.doctorInCharge, srv.id)}
                    className="text-[11px] font-semibold bg-white hover:bg-teal-50 text-slate-800 border border-slate-300 px-2.5 py-1 rounded-lg shadow-2xs"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET OUR EXPERT DOCTORS */}
      <section id="doctors-section" className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-teal-600"></span>
              Our Medical Team
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Experienced Specialists You Can Trust
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Consult with board-certified cardiology and nephrology doctors dedicated to clinical excellence and personalized patient care in Vijayapura.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {DOCTORS.map((doc) => (
              <div
                key={doc.id}
                id={`doctor-card-${doc.id}`}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col sm:flex-row"
              >
                {/* Doctor Photo */}
                <div className="sm:w-2/5 relative bg-slate-100">
                  <img
                    src={doc.imageUrl}
                    alt={doc.name}
                    className="w-full h-64 sm:h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-1 rounded-md">
                    {doc.experienceYears}+ Years Exp.
                  </div>
                </div>

                {/* Doctor Info */}
                <div className="sm:w-3/5 p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="inline-block text-[11px] font-bold text-teal-700 uppercase tracking-wider mb-1 bg-teal-50 px-2 py-0.5 rounded">
                      {doc.specialty === 'Cardiology' ? 'Cardiology Specialist' : 'Nephrology Specialist'}
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5">
                      {doc.qualifications}
                    </p>
                    <p className="text-xs text-teal-700 font-medium mt-1">
                      {doc.designation}
                    </p>

                    <p className="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                      {doc.bio}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="text-[11px] font-medium">{doc.opdTimings}</span>
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        onClick={() => openAppointmentModal(doc.name)}
                        className="flex-1 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-2 px-3 rounded-lg text-center transition-colors shadow-2xs"
                      >
                        Book Appointment
                      </button>

                      <button
                        onClick={() => navigate('/doctors')}
                        className="text-xs font-semibold text-slate-700 hover:text-teal-700 py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                      >
                        Full Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5B. FEATURED CLINIC & DOCTOR BANNER */}
      <section id="doctor-clinic-banner-section" className="py-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950 rounded-3xl border border-slate-700/80 p-6 sm:p-8 lg:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Doctor Banner Photo */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-teal-500/40 group max-w-md mx-auto">
                  <img
                    src={drGoutamExactPortrait}
                    alt="Dr. Goutam S. Vaggar - Consultant Adult & Pediatric Cardiologist"
                    className="w-full h-auto max-h-[460px] object-cover object-top group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                  
                  {/* Doctor badge overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-teal-500/30 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Dr. Goutam S. Vaggar</h4>
                        <p className="text-xs text-teal-300">Consultant Adult & Pediatric Cardiologist</p>
                      </div>
                      <div className="w-9 h-9 rounded-lg bg-teal-600/30 flex items-center justify-center border border-teal-500/40">
                        <HospitalLogo className="w-7 h-7" showMotto={false} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Banner Information & CTA */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/80 border border-teal-500/30 text-teal-300 text-xs font-semibold">
                  <HospitalLogo className="w-4 h-4" showMotto={false} />
                  <span>VAGGAR'S HEART CLINIC • VIJAYAPURA</span>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-red-400 block mb-1">
                    Compassion • Care • Commitment
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    Your Heart Is in Safe Hands with Senior Specialists
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                    Consult with Dr. Goutam S. Vaggar for precision diagnostics, pediatric and adult echocardiography, coronary evaluation, and personalized preventive cardiac care in Vijayapura.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-slate-200">
                  <div className="flex items-center gap-2.5 bg-slate-850/80 p-3 rounded-xl border border-slate-700/60">
                    <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>Adult & Pediatric 2D Echo</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-850/80 p-3 rounded-xl border border-slate-700/60">
                    <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>Angiography & Angioplasty Care</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-850/80 p-3 rounded-xl border border-slate-700/60">
                    <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>Computerized TMT Stress Testing</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-850/80 p-3 rounded-xl border border-slate-700/60">
                    <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>24-Hour Holter & ABPM Analysis</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => openAppointmentModal('dr-goutam-s-vaggar')}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-teal-500/30 transition-all text-xs sm:text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book OPD Consultation</span>
                  </button>

                  <a
                    href={`tel:${HOSPITAL_INFO.phone}`}
                    className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-5 py-3.5 rounded-xl border border-slate-700 transition-colors text-xs sm:text-sm"
                  >
                    <PhoneCall className="w-4 h-4 text-teal-400" />
                    <span>{HOSPITAL_INFO.phoneFormatted}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ADVANCED DIAGNOSTIC LAB SHOWCASE */}
      <section id="diagnostics-catalog-section" className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                In-House Diagnostic Lab
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Modern Heart & Kidney Diagnostics
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Equipped with high-precision digital equipment for rapid, accurate same-day reports.
              </p>
            </div>

            <button
              onClick={() => navigate('/services/diagnostic-tests')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-800"
            >
              <span>View All Diagnostic Tests</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIAGNOSTIC_TESTS.slice(0, 6).map((test) => (
              <div
                key={test.id}
                id={`diagnostic-${test.id}`}
                className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:border-teal-400 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-100">
                      {test.shortName}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" /> {test.duration}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mb-1.5">{test.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    {test.description}
                  </p>

                  <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100 mb-3">
                    <strong className="text-slate-800">Report Delivery:</strong> {test.reportDelivery}
                  </div>
                </div>

                <button
                  onClick={() => openAppointmentModal('Diagnostic Lab', test.name)}
                  className="w-full text-center py-2 bg-white hover:bg-teal-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-semibold transition-colors"
                >
                  Schedule This Test
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE DR. VAGGAR HOSPITAL */}
      <section id="why-choose-us-section" className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-teal-400 font-bold text-xs uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                Why Choose Us
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                An Integrated Heart & Kidney Care Center in Vijayapura
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Kidney failure significantly increases the risk of heart disease, and heart disease is the leading cause of death in kidney patients. Dr. Vaggar Hospital is purpose-built to break this cycle through synchronized cardiology-nephrology consultations.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Direct Cardio-Renal Collaboration</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Cardiologist and Nephrologist review complex cases together to optimize drug doses and protect organ reserve.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">State-of-the-Art Diagnostics</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Fully computerized 2D Echo, TMT, Holter, and ABPM machines for accurate detection without delay.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Ethical, Transparent & Affordable</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      No unnecessary tests or procedures. Clear medical guidance delivered in simple Kannada, Marathi, Hindi, and English.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Hospital Numbers */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {HOSPITAL_INFO.stats.map((st, idx) => (
                <div
                  key={idx}
                  className={`bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 text-center ${
                    idx === 0 ? 'col-span-2' : ''
                  }`}
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-teal-300 font-mono">
                    {st.value}
                  </div>
                  <div className="text-xs text-slate-300 font-medium mt-1">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PATIENT TESTIMONIALS */}
      <section id="testimonials-section" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-teal-600"></span>
              Patient Stories
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Trusted by Patients Across Vijayapura & North Karnataka
            </h2>
            <p className="text-sm text-slate-600">
              Read authentic feedback from patients treated at Dr. Vaggar's Heart & Kidney Care Centre.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">{t.date}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                    "{t.review}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900">{t.patientName}</h4>
                    <p className="text-[11px] text-slate-500">{t.location}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                    {t.treatment}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST BLOG POSTS */}
      <section id="blog-preview-section" className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-teal-700 font-bold text-xs uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                Health Articles & Insights
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Latest From Our Medical Blog
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Doctor-authored advice on blood pressure, kidney disease, heart wellness, and diagnostics.
              </p>
            </div>

            <button
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-800"
            >
              <span>View All Blog Articles</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewBlogs.map((post) => (
              <div
                key={post.id}
                id={`blog-card-${post.id}`}
                onClick={() => navigate(`/blog/${post.slug}`)}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-teal-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      {post.category}
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="text-[11px] text-slate-500 font-medium flex items-center gap-2">
                      <span>{post.publishDate}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-200/60 mt-2 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-600 font-medium">By {post.author}</span>
                  <span className="font-bold text-teal-700 group-hover:underline flex items-center gap-0.5">
                    Read Article <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. QUICK LOCATION & CONTACT BANNER */}
      <section id="location-banner-section" className="py-12 bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-teal-900/60 to-slate-800/80 rounded-2xl p-8 border border-teal-500/20 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                Visit Us at Meenaxi Chowk, Vijayapura
              </span>
              <h3 className="text-xl sm:text-2xl font-bold">
                Need an immediate consultation or diagnostic test?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Near Bus-stand, Godbole Mala, Vijayapura, Karnataka 586101. Helpline: +91-86558-81949
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={() => openAppointmentModal()}
                className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow transition-colors"
              >
                Book Appointment Online
              </button>

              <button
                onClick={() => navigate('/contact-us')}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-slate-700 transition-colors"
              >
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
