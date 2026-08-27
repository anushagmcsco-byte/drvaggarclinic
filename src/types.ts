export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  category: 'cardiology' | 'nephrology' | 'diagnostics';
  conditionsTreated: string[];
  procedures: string[];
  features: string[];
  faqs?: { question: string; answer: string }[];
  doctorInCharge?: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  title: string;
  specialty: string;
  qualifications: string;
  designation: string;
  experienceYears: number;
  bio: string;
  specializations: string[];
  opdTimings: string;
  contactNumber: string;
  email: string;
  imageUrl: string;
  memberships: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Cardiology' | 'Nephrology' | 'Diagnostics' | 'Wellness & Lifestyle';
  author: string;
  authorRole: string;
  publishDate: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  patientName: string;
  location: string;
  treatment: string;
  rating: number;
  review: string;
  date: string;
}

export interface DiagnosticTest {
  id: string;
  name: string;
  slug: string;
  shortName: string;
  description: string;
  purpose: string;
  duration: string;
  preparation: string;
  reportDelivery: string;
  icon: string;
  keyBenefits: string[];
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  department: 'Cardiology' | 'Nephrology' | 'Diagnostics' | 'General Consultation';
  doctor: string;
  preferredDate: string;
  preferredTime: string;
  reasonForVisit: string;
  isEmergency: boolean;
}

export interface StoredAppointment {
  id: string;
  referenceNumber: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  department: string;
  doctorName: string;
  preferredDate: string;
  preferredSlot: string;
  reasonForVisit?: string;
  isEmergency?: boolean;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  adminNotes?: string;
  source?: 'website' | 'walk-in' | 'phone';
  createdAt: string; // ISO string
  updatedAt?: string;
}

export interface StoredBlog {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Cardiology' | 'Nephrology' | 'Diagnostics' | 'Wellness & Lifestyle';
  author: string;
  authorRole: string;
  publishDate: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
  featured?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface RouteMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
}
