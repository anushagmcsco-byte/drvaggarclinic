import React from 'react';
import { useRouter } from '../../context/RouterContext';
import { HOSPITAL_INFO, SERVICES } from '../../data/siteData';
import { HospitalLogo } from '../common/HospitalLogo';
import {
  Heart,
  Activity,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  ShieldCheck,
  Calendar,
  MessageSquare
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate, openAppointmentModal } = useRouter();

  return (
    <footer id="site-footer" className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          {/* Col 1: About Hospital */}
          <div className="space-y-4">
            <div
              onClick={() => navigate('/')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <HospitalLogo className="w-12 h-12 shrink-0 group-hover:scale-105 transition-transform" />
              <div>
                <span className="text-lg font-black text-white tracking-tight">DR. VAGGAR </span>
                <span className="text-lg font-black text-red-500 tracking-tight">HOSPITAL</span>
              </div>
            </div>

            <p className="text-xs font-semibold text-teal-400 uppercase tracking-wider">
              Heart & Kidney Care Centre • Vijayapura
            </p>

            <p className="text-sm text-slate-400 leading-relaxed">
              A specialized cardiac and renal healthcare center in Vijayapura, Karnataka. Dedicated to providing ethical, advanced, and compassionate care under senior specialists Dr. Goutam S. Vaggar and Dr. Monica R. Nayaka.
            </p>

            <div className="pt-2">
              <button
                id="footer-book-btn"
                onClick={() => openAppointmentModal()}
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Doctor Appointment</span>
              </button>
            </div>
          </div>

          {/* Col 2: Quick Links & Departments */}
          <div>
            <h3 className="text-white text-base font-bold tracking-tight mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-500"></span>
              Specialized Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => navigate('/services/cardiology-services')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors text-left group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Cardiology Services & Angioplasty</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/services/nephrology-services')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors text-left group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Nephrology & Kidney Care (CKD)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/services/diagnostic-tests')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors text-left group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>2D Echo & Color Doppler Test</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/services/diagnostic-tests')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors text-left group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>TMT (Treadmill Stress Test)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/services/diagnostic-tests')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors text-left group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>24-Hour Holter & ABPM Monitors</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/services')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors text-left group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>View All Services</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation Links */}
          <div>
            <h3 className="text-white text-base font-bold tracking-tight mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-500"></span>
              Hospital Information
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/about-us')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>About Dr. Vaggar Hospital</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/doctors')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Our Specialists (Cardiologist & Nephrologist)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blog')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Health Blog & Articles</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/contact-us')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Contact Us & Directions</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/book-appointment')}
                  className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group"
                >
                  <ChevronRight className="w-4 h-4 text-teal-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Book Appointment Online</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info & Emergency */}
          <div className="space-y-3.5">
            <h3 className="text-white text-base font-bold tracking-tight mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Get in Touch
            </h3>

            <div className="flex items-start gap-3 text-sm text-slate-400">
              <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
              <span>
                Near Bus-stand, Meenaxi Chowk, Godbole Mala, Vijayapura, Karnataka 586101
              </span>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Phone className="w-4 h-4 text-teal-400 shrink-0" />
              <a href={`tel:${HOSPITAL_INFO.phone}`} className="hover:text-teal-400 font-semibold text-white">
                {HOSPITAL_INFO.phoneFormatted}
              </a>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Mail className="w-4 h-4 text-teal-400 shrink-0" />
              <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-teal-400">
                {HOSPITAL_INFO.email}
              </a>
            </div>

            <div className="flex items-start gap-3 text-xs text-slate-400 pt-2 border-t border-slate-800">
              <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-300">OPD Timings:</p>
                <p>Mon - Sat: 9:00 AM – 8:00 PM</p>
                <p>Sunday: 10:00 AM – 2:00 PM</p>
                <p className="text-rose-400 font-semibold mt-1">24/7 Emergency Assistance</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={HOSPITAL_INFO.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold py-2 px-3 rounded-lg transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat with Reception on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>
            © {new Date().getFullYear()} Dr. Vaggar Hospital (Dr. Vaggar's Heart & Kidney Care Centre). All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <span className="text-slate-400">Vijayapura, Karnataka, India</span>
            <span className="text-slate-400">•</span>
            <button onClick={() => navigate('/admin')} className="hover:text-teal-400 font-medium transition-colors text-teal-400/80">
              Staff & Doctor Portal
            </button>
            <span className="text-slate-400">•</span>
            <button onClick={() => navigate('/contact-us')} className="hover:text-teal-400 transition-colors">
              Privacy Policy
            </button>
            <span className="text-slate-400">•</span>
            <button onClick={() => navigate('/contact-us')} className="hover:text-teal-400 transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
