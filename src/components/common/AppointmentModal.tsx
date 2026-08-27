import React, { useState, useEffect } from 'react';
import { useRouter } from '../../context/RouterContext';
import { DOCTORS, HOSPITAL_INFO } from '../../data/siteData';
import { AppointmentFormData } from '../../types';
import { createAppointment } from '../../services/dbService';
import { HospitalLogo } from './HospitalLogo';
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Heart,
  Activity,
  CheckCircle2,
  AlertCircle,
  MessageSquare
} from 'lucide-react';

export const AppointmentModal: React.FC = () => {
  const {
    isAppointmentModalOpen,
    closeAppointmentModal,
    modalDefaultDoctor,
    modalDefaultService
  } = useRouter();

  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    department: 'Cardiology',
    doctor: DOCTORS[0].name,
    preferredDate: '',
    preferredTime: '10:00 AM - 11:00 AM',
    reasonForVisit: '',
    isEmergency: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (modalDefaultDoctor) {
      const match = DOCTORS.find(
        d => d.name.toLowerCase().includes(modalDefaultDoctor.toLowerCase()) || d.id === modalDefaultDoctor
      );
      if (match) {
        setFormData(prev => ({
          ...prev,
          doctor: match.name,
          department: match.specialty === 'Cardiology' ? 'Cardiology' : 'Nephrology'
        }));
      }
    } else if (modalDefaultService) {
      if (modalDefaultService.includes('cardiology')) {
        setFormData(prev => ({ ...prev, department: 'Cardiology', doctor: DOCTORS[0].name }));
      } else if (modalDefaultService.includes('nephrology')) {
        setFormData(prev => ({ ...prev, department: 'Nephrology', doctor: DOCTORS[1].name }));
      } else if (modalDefaultService.includes('diagnostic')) {
        setFormData(prev => ({ ...prev, department: 'Diagnostics', doctor: 'Cardio-Renal Diagnostic Unit' }));
      }
    }
  }, [modalDefaultDoctor, modalDefaultService, isAppointmentModalOpen]);

  if (!isAppointmentModalOpen) return null;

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

    // Generate reference number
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
  };

  const handleReset = () => {
    setSubmitted(false);
    closeAppointmentModal();
  };

  const generateWhatsAppMessage = () => {
    const text = encodeURIComponent(
      `Hello Dr. Vaggar Hospital, I booked an appointment via website.\nRef: ${bookingRef}\nName: ${formData.fullName}\nDoctor: ${formData.doctor}\nDept: ${formData.department}\nDate: ${formData.preferredDate || 'Earliest available'}\nTime: ${formData.preferredTime}\nPhone: ${formData.phone}`
    );
    return `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${text}`;
  };

  // Get tomorrow date as minimum for date input
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split('T')[0];

  return (
    <div
      id="appointment-modal-overlay"
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAppointmentModal();
      }}
    >
      <div
        id="appointment-modal-container"
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 text-white px-6 py-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-3.5">
            <HospitalLogo className="w-12 h-12 shrink-0 drop-shadow-md" />
            <div>
              <h2 className="text-lg font-bold text-white">Book a Doctor Consultation</h2>
              <p className="text-xs text-teal-300 font-medium">
                Dr. Vaggar's Heart & Kidney Care Centre • Vijayapura
              </p>
            </div>
          </div>

          <button
            id="close-appointment-modal"
            onClick={closeAppointmentModal}
            className="text-teal-200 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            /* Success View */
            <div id="booking-success-view" className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">Appointment Request Received!</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Thank you, <span className="font-semibold text-slate-900">{formData.fullName}</span>. Your appointment request has been logged successfully.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Booking Reference:</span>
                  <span className="font-mono font-bold text-teal-700">{bookingRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Doctor / Unit:</span>
                  <span className="font-semibold text-slate-800">{formData.doctor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Specialty:</span>
                  <span className="font-semibold text-slate-800">{formData.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Requested Date & Slot:</span>
                  <span className="font-semibold text-slate-800">
                    {formData.preferredDate || 'Earliest available'} ({formData.preferredTime})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Patient Phone:</span>
                  <span className="font-semibold text-slate-800">{formData.phone}</span>
                </div>
              </div>

              <div className="p-3 bg-teal-50 border border-teal-100 rounded-xl text-left flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <p className="text-xs text-teal-800">
                  Our reception desk will contact you at <span className="font-semibold">{formData.phone}</span> to confirm your exact token number.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={generateWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Details via WhatsApp</span>
                </a>

                <button
                  onClick={handleReset}
                  className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-xs transition-colors"
                >
                  Close & Done
                </button>
              </div>
            </div>
          ) : (
            /* Form View */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Department Choice */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Select Department / Specialty *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDepartmentChange('Cardiology')}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${
                      formData.department === 'Cardiology'
                        ? 'border-teal-600 bg-teal-50 text-teal-800 ring-2 ring-teal-600/20'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>Cardiology</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDepartmentChange('Nephrology')}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${
                      formData.department === 'Nephrology'
                        ? 'border-teal-600 bg-teal-50 text-teal-800 ring-2 ring-teal-600/20'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <Activity className="w-4 h-4 text-teal-600" />
                    <span>Nephrology</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDepartmentChange('Diagnostics')}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${
                      formData.department === 'Diagnostics'
                        ? 'border-teal-600 bg-teal-50 text-teal-800 ring-2 ring-teal-600/20'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <Calendar className="w-4 h-4 text-sky-500" />
                    <span>Diagnostic Test</span>
                  </button>
                </div>
              </div>

              {/* Doctor Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Consulting Specialist *
                </label>
                <select
                  value={formData.doctor}
                  onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                  className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  required
                >
                  <option value={DOCTORS[0].name}>
                    {DOCTORS[0].name} (Interventional Cardiologist - Heart Care)
                  </option>
                  <option value={DOCTORS[1].name}>
                    {DOCTORS[1].name} (Nephrologist - Kidney Specialist & Transplant)
                  </option>
                  <option value="Cardio-Renal Diagnostic Unit">
                    Cardio-Renal Diagnostic Lab (2D Echo, TMT, Holter, ABPM)
                  </option>
                </select>
              </div>

              {/* Patient Details: Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Patient Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Patil"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full text-xs pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-xs pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    min={minDateStr}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  >
                    <option value="10:00 AM - 11:30 AM">Morning (10:00 AM - 11:30 AM)</option>
                    <option value="11:30 AM - 1:30 PM">Noon (11:30 AM - 1:30 PM)</option>
                    <option value="5:00 PM - 6:30 PM">Evening (5:00 PM - 6:30 PM)</option>
                    <option value="6:30 PM - 8:00 PM">Night (6:30 PM - 8:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Symptoms / Reason for visit */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Symptoms or Health Concern (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Chest pain, high BP review, swelling in legs, routine cardiac checkup..."
                  value={formData.reasonForVisit}
                  onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <p className="text-[11px] text-slate-500">
                  ⚡ Confirmation will be communicated via phone/SMS.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-6 py-2.5 rounded-lg shadow transition-all duration-150 transform active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? 'Confirming...' : 'Confirm Appointment'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
