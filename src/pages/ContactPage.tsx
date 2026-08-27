import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { HOSPITAL_INFO } from '../data/siteData';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { navigate, openAppointmentModal } = useRouter();

  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div id="contact-page" className="min-h-screen bg-slate-50">
      {/* Page Hero */}
      <section className="bg-slate-900 text-white py-14 lg:py-18 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-3">
            <button onClick={() => navigate('/')} className="hover:underline text-slate-400">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Contact Us</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Contact Dr. Vaggar Hospital
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            We are conveniently located at Meenaxi Chowk, Vijayapura. Get in touch for appointment bookings, diagnostic inquiries, and medical guidance.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Contact Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Address Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Hospital Location</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Near Bus-stand, Meenaxi Chowk, Godbole Mala, Vijayapura (Bijapur), Karnataka – 586101, India.
                  </p>
                </div>
              </div>

              {/* Phone & Emergency */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">Phone & Helpline</h3>
                  <p className="text-xs text-slate-500">OPD & Appointments:</p>
                  <a
                    href={`tel:${HOSPITAL_INFO.phone}`}
                    className="text-sm sm:text-base font-bold text-teal-700 hover:underline block"
                  >
                    {HOSPITAL_INFO.phoneFormatted}
                  </a>
                  <p className="text-xs text-rose-600 font-semibold mt-2">
                    Emergency Cardiac & Renal Line: 24/7 Available
                  </p>
                </div>
              </div>

              {/* Email & Timings */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <h3 className="text-base font-bold text-slate-900">OPD & Visiting Hours</h3>
                  <div>
                    <strong className="text-slate-800">Monday – Saturday:</strong> 9:00 AM – 8:00 PM
                  </div>
                  <div>
                    <strong className="text-slate-800">Sunday:</strong> 10:00 AM – 2:00 PM
                  </div>
                  <div className="pt-1 text-xs text-slate-500">
                    Email: <a href={`mailto:${HOSPITAL_INFO.email}`} className="text-teal-700 font-semibold">{HOSPITAL_INFO.email}</a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Chat */}
              <a
                href={HOSPITAL_INFO.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm py-3.5 px-6 rounded-2xl transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message Hospital on WhatsApp</span>
              </a>
            </div>

            {/* Right: Interactive Message / Inquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm">
              <div className="mb-6 space-y-1">
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wider bg-teal-50 px-2.5 py-1 rounded-md">
                  Send a Message
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Inquire or Request Consultation
                </h2>
                <p className="text-xs text-slate-500">
                  Have a question about our diagnostic tests, doctor availability, or treatment plans? Fill out the form below.
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Message Delivered Successfully!</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong className="text-slate-900">{formState.name}</strong>. Our hospital staff will review your inquiry and get back to you shortly at {formState.phone || formState.email}.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: '', phone: '', email: '', subject: '', message: '' });
                    }}
                    className="text-xs font-semibold text-teal-700 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Kulkarni"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Contact Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. anand@gmail.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Inquiry Topic *
                      </label>
                      <select
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        required
                      >
                        <option value="">Select Topic</option>
                        <option value="Cardiology Consultation">Cardiology Consultation (Dr. Goutam Vaggar)</option>
                        <option value="Nephrology Consultation">Nephrology Consultation (Dr. Monica Nayaka)</option>
                        <option value="Diagnostic Tests (Echo, TMT, Holter)">Diagnostic Tests (2D Echo, TMT, Holter, ABPM)</option>
                        <option value="Dialysis Inquiry">Dialysis & Kidney Care Inquiry</option>
                        <option value="Other Medical Questions">General Inquiries</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Message or Medical Query *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Please describe your health query or requirement..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full text-xs p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <p className="text-[11px] text-slate-500">
                      🔒 Your medical info is kept strictly confidential.
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-6 py-2.5 rounded-lg shadow transition-colors disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Map Section */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Hospital Map & Directions</h3>
                <p className="text-xs text-slate-600">
                  Meenaxi Chowk, Near Bus-stand, Godbole Mala, Vijayapura, Karnataka 586101
                </p>
              </div>

              <a
                href={`https://maps.google.com/?q=Dr+Vaggar+Hospital+Meenaxi+Chowk+Vijayapura`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs"
              >
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>Open in Google Maps</span>
              </a>
            </div>

            {/* Map Frame / Container */}
            <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200 relative bg-slate-200">
              <iframe
                title="Dr. Vaggar Hospital Location Map"
                src="https://maps.google.com/maps?q=Meenaxi%20Chowk,%20Vijayapura,%20Karnataka%20586101&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
