import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { DOCTORS, HOSPITAL_INFO, DIAGNOSTIC_TESTS } from '../data/siteData';
import { AppointmentFormData } from '../types';
import { createAppointment } from '../services/dbService';
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Heart,
  Activity,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export const AppointmentPage: React.FC = () => {
  const { navigate } = useRouter();

  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    department: 'Cardiology',
    doctor: DOCTORS[0].name,
    preferredDate: '',
    preferredTime: '10:00 AM - 11:30 AM',
    reasonForVisit: '',
    isEmergency: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDepartmentChange = (dept: 'Cardiology' | 'Nephrology' | 'Diagnostics' | 'General Consultation') => {
    let doc = formData.doctor;
    if (dept === 'Cardiology') doc = DOCTORS[0].name;
    else if (dept === 'Nephrology') doc = DOCTORS[1].name;
    else if (dept === 'Diagnostics') doc = 'Cardio-Renal Diagnostic Unit';

    setFormData({
      ...formData,
      department: dept,
      doctor: doc
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const refCode = `DVH-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(refCode);

    try {
      await createAppointment({
        referenceNumber: refCode,
        patientName: formData.fullName,
        patientPhone: formData.phone,
        patientEmail: formData.email,
        department: formData.department,
        doctorName: formData.doctor,
        preferredDate: formData.preferredDate || new Date().toISOString().split('T')[0],
        preferredSlot: formData.preferredTime,
        reasonForVisit: formData.reasonForVisit,
        isEmergency: formData.isEmergency,
        status: 'Pending',
        source: 'website',
      });
    } catch (err) {
      console.error('Failed to submit appointment to database', err);
    }

    setIsSubmitting(false);
    setSubmitted(true);
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  const generateWhatsAppMessage = () => {
    const text = encodeURIComponent(
      `Hello Dr. Vaggar Hospital, I booked an appointment.\nRef: ${bookingRef}\nName: ${formData.fullName}\nDoctor: ${formData.doctor}\nSpecialty: ${formData.department}\nDate: ${formData.preferredDate || 'Earliest slot'}\nTime: ${formData.preferredTime}\nPhone: ${formData.phone}`
    );
    return `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${text}`;
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split('T')[0];

  return (
    <div id="appointment-page" className="min-h-screen bg-slate-50">
      {/* Page Hero */}
      <section className="bg-slate-900 text-white py-14 lg:py-18 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-3">
            <button onClick={() => navigate('/')} className="hover:underline text-slate-400">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Book Appointment</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Schedule an OPD Appointment
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Book an in-person consultation with Dr. Goutam S. Vaggar (Cardiology) or Dr. Monica R. Nayaka (Nephrology) at Dr. Vaggar Hospital, Vijayapura.
          </p>
        </div>
      </section>

      {/* Main Booking Container */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10">
            {submitted ? (
              /* Success confirmation */
              <div className="text-center py-8 space-y-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-12 h-12" />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                    Appointment Request Confirmed
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 mt-3">
                    Thank You, {formData.fullName}!
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto mt-2">
                    Your appointment has been registered at Dr. Vaggar Hospital (Meenaxi Chowk, Vijayapura).
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-md mx-auto space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between border-b border-slate-200 pb-2.5">
                    <span className="text-slate-500">Booking Reference:</span>
                    <span className="font-mono font-bold text-teal-700">{bookingRef}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Specialist:</span>
                    <span className="font-semibold text-slate-800">{formData.doctor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Department:</span>
                    <span className="font-semibold text-slate-800">{formData.department}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Scheduled Date:</span>
                    <span className="font-semibold text-slate-800">
                      {formData.preferredDate || 'Earliest Available Slot'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Preferred Slot:</span>
                    <span className="font-semibold text-slate-800">{formData.preferredTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Patient Contact:</span>
                    <span className="font-semibold text-slate-800">{formData.phone}</span>
                  </div>
                </div>

                <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl max-w-md mx-auto text-left flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                  <p className="text-xs text-teal-900 leading-relaxed">
                    Our OPD team will call or SMS you at <strong className="font-bold">{formData.phone}</strong> to confirm your exact token number.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Hospital Desk</span>
                  </a>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        email: '',
                        department: 'Cardiology',
                        doctor: DOCTORS[0].name,
                        preferredDate: '',
                        preferredTime: '10:00 AM - 11:30 AM',
                        reasonForVisit: '',
                        isEmergency: false
                      });
                    }}
                    className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-xs sm:text-sm transition-colors"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            ) : (
              /* Booking Form */
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    1. Select Specialty Department *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => handleDepartmentChange('Cardiology')}
                      className={`p-4 rounded-xl text-xs font-bold border flex flex-col items-center text-center gap-1.5 transition-all ${
                        formData.department === 'Cardiology'
                          ? 'border-teal-600 bg-teal-50 text-teal-900 ring-2 ring-teal-600/20'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <Heart className="w-5 h-5 text-rose-500" />
                      <span className="text-sm">Cardiology</span>
                      <span className="text-[10px] text-slate-500 font-normal">Dr. Goutam S. Vaggar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDepartmentChange('Nephrology')}
                      className={`p-4 rounded-xl text-xs font-bold border flex flex-col items-center text-center gap-1.5 transition-all ${
                        formData.department === 'Nephrology'
                          ? 'border-teal-600 bg-teal-50 text-teal-900 ring-2 ring-teal-600/20'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <Activity className="w-5 h-5 text-teal-600" />
                      <span className="text-sm">Nephrology</span>
                      <span className="text-[10px] text-slate-500 font-normal">Dr. Monica R. Nayaka</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDepartmentChange('Diagnostics')}
                      className={`p-4 rounded-xl text-xs font-bold border flex flex-col items-center text-center gap-1.5 transition-all ${
                        formData.department === 'Diagnostics'
                          ? 'border-teal-600 bg-teal-50 text-teal-900 ring-2 ring-teal-600/20'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <Stethoscope className="w-5 h-5 text-sky-500" />
                      <span className="text-sm">Diagnostic Lab</span>
                      <span className="text-[10px] text-slate-500 font-normal">2D Echo, TMT, Holter, ABPM</span>
                    </button>
                  </div>
                </div>

                {/* Doctor Selection */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    2. Select Specialist Doctor or Diagnostic Test *
                  </label>
                  <select
                    value={formData.doctor}
                    onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                    className="w-full text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    required
                  >
                    <option value={DOCTORS[0].name}>
                      {DOCTORS[0].name} (Consultant Interventional Cardiologist - Heart Care)
                    </option>
                    <option value={DOCTORS[1].name}>
                      {DOCTORS[1].name} (Consultant Nephrologist - Kidney & Transplant Specialist)
                    </option>
                    <option value="Cardio-Renal Diagnostic Unit - 2D Echo">
                      Diagnostic Test: 2D Echocardiography & Color Doppler
                    </option>
                    <option value="Cardio-Renal Diagnostic Unit - TMT Stress Test">
                      Diagnostic Test: Treadmill Stress Test (TMT)
                    </option>
                    <option value="Cardio-Renal Diagnostic Unit - 24-Hr Holter">
                      Diagnostic Test: 24-Hour Digital Holter Monitor
                    </option>
                    <option value="Cardio-Renal Diagnostic Unit - 24-Hr ABPM">
                      Diagnostic Test: 24-Hour Ambulatory Blood Pressure Monitor (ABPM)
                    </option>
                  </select>
                </div>

                {/* Patient Information */}
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    3. Patient Details
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Patient Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Suresh Pujari"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Preferred Consultation Date
                      </label>
                      <input
                        type="date"
                        min={minDateStr}
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Preferred OPD Slot
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      >
                        <option value="Morning: 10:00 AM - 11:30 AM">Morning: 10:00 AM - 11:30 AM</option>
                        <option value="Noon: 11:30 AM - 1:30 PM">Noon: 11:30 AM - 1:30 PM</option>
                        <option value="Evening: 5:00 PM - 6:30 PM">Evening: 5:00 PM - 6:30 PM</option>
                        <option value="Night: 6:30 PM - 8:00 PM">Night: 6:30 PM - 8:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Reason for Consultation / Symptoms (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Chest pain, palpitations, hypertension check, swollen legs, high creatinine, routine check..."
                      value={formData.reasonForVisit}
                      onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                      className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-teal-600" />
                    <span>No advance payment needed for booking. Pay at hospital counter.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-xl shadow-md transition-all duration-150 transform active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Confirming Appointment...' : 'Submit Appointment Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
