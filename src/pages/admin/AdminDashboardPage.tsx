import React, { useState } from 'react';
import { useRouter } from '../../context/RouterContext';
import { useAuth } from '../../context/AuthContext';
import { useHospitalData } from '../../context/BlogContext';
import { HospitalLogo } from '../../components/common/HospitalLogo';
import { HOSPITAL_INFO, DOCTORS } from '../../data/siteData';
import { StoredAppointment, StoredBlog } from '../../types';
import {
  createAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  createBlog,
  updateBlog,
  deleteBlog
} from '../../services/dbService';
import {
  Calendar,
  BookOpen,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  Phone,
  MessageCircle,
  Trash2,
  Edit3,
  ExternalLink,
  LogOut,
  RefreshCw,
  Eye,
  Tag,
  User,
  Heart,
  Activity,
  Stethoscope,
  Building2,
  FileText,
  AlertTriangle,
  Send,
  Printer,
  ChevronDown,
  Sparkles
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { navigate } = useRouter();
  const { adminProfile, isAuthenticated, logout } = useAuth();
  const { appointments, blogs, loadingAppointments, loadingBlogs } = useHospitalData();

  const [activeTab, setActiveTab] = useState<'appointments' | 'blogs' | 'overview'>('appointments');

  // Appointments filter state
  const [appointmentSearch, setAppointmentSearch] = useState('');
  const [selectedDoctorFilter, setSelectedDoctorFilter] = useState('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('All');

  // Blog filter & editor state
  const [blogSearch, setBlogSearch] = useState('');
  const [selectedBlogCategory, setSelectedBlogCategory] = useState('All');
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<StoredBlog | null>(null);

  // New Walk-in appointment modal
  const [isWalkinModalOpen, setIsWalkinModalOpen] = useState(false);
  const [walkinData, setWalkinData] = useState({
    patientName: '',
    patientPhone: '',
    patientEmail: '',
    department: 'Cardiology',
    doctorName: DOCTORS[0].name,
    preferredDate: new Date().toISOString().split('T')[0],
    preferredSlot: '10:00 AM - 11:00 AM',
    reasonForVisit: 'General OPD Consultation / Regular Check-up',
    isEmergency: false,
    status: 'Confirmed' as StoredAppointment['status'],
    adminNotes: 'Registered via Admin Walk-in Desk',
  });

  // Blog Form State
  const [blogFormData, setBlogFormData] = useState({
    title: '',
    category: 'Cardiology' as StoredBlog['category'],
    author: DOCTORS[0].name,
    authorRole: 'Consultant Adult & Pediatric Cardiologist',
    publishDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80',
    excerpt: '',
    content: '',
    tags: 'Heart Health, Cardiology, Prevention',
    featured: true,
  });

  // Pre-set medical banner images for blog
  const SAMPLE_IMAGES = [
    { label: 'Cardiology ECG', url: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80' },
    { label: 'Kidney & Renal Care', url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80' },
    { label: 'Doctor Stethoscope', url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80' },
    { label: 'Heart Ultrasound/Echo', url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80' },
    { label: 'Healthy Lifestyle Diet', url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80' },
  ];

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !adminProfile) {
    return null;
  }

  // Filtered Appointments
  const filteredAppointments = appointments.filter((app) => {
    const matchesSearch =
      app.patientName.toLowerCase().includes(appointmentSearch.toLowerCase()) ||
      app.patientPhone.toLowerCase().includes(appointmentSearch.toLowerCase()) ||
      app.referenceNumber.toLowerCase().includes(appointmentSearch.toLowerCase()) ||
      (app.reasonForVisit && app.reasonForVisit.toLowerCase().includes(appointmentSearch.toLowerCase()));

    const matchesDoctor = selectedDoctorFilter === 'All' || app.doctorName.includes(selectedDoctorFilter);
    const matchesStatus = selectedStatusFilter === 'All' || app.status === selectedStatusFilter;
    const matchesDept = selectedDeptFilter === 'All' || app.department === selectedDeptFilter;

    return matchesSearch && matchesDoctor && matchesStatus && matchesDept;
  });

  // Filtered Blogs
  const filteredBlogs = blogs.filter((b) => {
    const matchesSearch =
      b.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(blogSearch.toLowerCase()) ||
      b.author.toLowerCase().includes(blogSearch.toLowerCase());
    const matchesCategory = selectedBlogCategory === 'All' || b.category === selectedBlogCategory;
    return matchesSearch && matchesCategory;
  });

  // Statistics
  const totalCount = appointments.length;
  const pendingCount = appointments.filter((a) => a.status === 'Pending').length;
  const confirmedCount = appointments.filter((a) => a.status === 'Confirmed').length;
  const completedCount = appointments.filter((a) => a.status === 'Completed').length;
  const cardioCount = appointments.filter((a) => a.department === 'Cardiology').length;
  const nephroCount = appointments.filter((a) => a.department === 'Nephrology').length;

  const handleStatusChange = async (id: string, newStatus: StoredAppointment['status']) => {
    await updateAppointmentStatus(id, newStatus);
  };

  const handleDeleteAppointment = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove appointment for ${name}?`)) {
      await deleteAppointment(id);
    }
  };

  const openWhatsAppPatient = (app: StoredAppointment) => {
    const text = encodeURIComponent(
      `Hello ${app.patientName}, greetings from Dr. Vaggar Hospital (Meenaxi Chowk, Vijayapura).\n\nYour appointment with ${app.doctorName} (${app.department}) has been CONFIRMED.\nRef Code: ${app.referenceNumber}\nDate: ${app.preferredDate}\nSlot: ${app.preferredSlot}\n\nClinic Helpline: ${HOSPITAL_INFO.phoneFormatted}`
    );
    const cleanPhone = app.patientPhone.replace(/[^0-9]/g, '');
    const phoneWithCode = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
    window.open(`https://wa.me/${phoneWithCode}?text=${text}`, '_blank');
  };

  const handleSaveWalkin = async (e: React.FormEvent) => {
    e.preventDefault();
    await createAppointment({
      ...walkinData,
      source: 'walk-in',
    });
    setIsWalkinModalOpen(false);
    setWalkinData({
      patientName: '',
      patientPhone: '',
      patientEmail: '',
      department: 'Cardiology',
      doctorName: DOCTORS[0].name,
      preferredDate: new Date().toISOString().split('T')[0],
      preferredSlot: '10:00 AM - 11:00 AM',
      reasonForVisit: 'General OPD Consultation / Regular Check-up',
      isEmergency: false,
      status: 'Confirmed',
      adminNotes: 'Registered via Admin Walk-in Desk',
    });
  };

  const handleOpenNewBlog = () => {
    setEditingBlog(null);
    setBlogFormData({
      title: '',
      category: 'Cardiology',
      author: adminProfile.role.includes('Nephrologist') ? DOCTORS[1].name : DOCTORS[0].name,
      authorRole: adminProfile.role.includes('Nephrologist') ? DOCTORS[1].designation : DOCTORS[0].designation,
      publishDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '4 min read',
      imageUrl: SAMPLE_IMAGES[0].url,
      excerpt: '',
      content: '',
      tags: 'Heart Health, Cardiology, Prevention',
      featured: true,
    });
    setIsBlogModalOpen(true);
  };

  const handleOpenEditBlog = (blog: StoredBlog) => {
    setEditingBlog(blog);
    setBlogFormData({
      title: blog.title,
      category: blog.category,
      author: blog.author,
      authorRole: blog.authorRole,
      publishDate: blog.publishDate,
      readTime: blog.readTime,
      imageUrl: blog.imageUrl,
      excerpt: blog.excerpt,
      content: blog.content,
      tags: blog.tags.join(', '),
      featured: !!blog.featured,
    });
    setIsBlogModalOpen(true);
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const tagList = blogFormData.tags.split(',').map((t) => t.trim()).filter(Boolean);
    const slug = blogFormData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    if (editingBlog) {
      await updateBlog(editingBlog.id, {
        ...blogFormData,
        slug: editingBlog.slug || slug,
        tags: tagList,
      });
    } else {
      await createBlog({
        ...blogFormData,
        slug,
        tags: tagList,
      });
    }

    setIsBlogModalOpen(false);
  };

  const handleDeleteBlog = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete article "${title}" from cloud database?`)) {
      await deleteBlog(id);
    }
  };

  return (
    <div id="admin-dashboard" className="min-h-screen bg-slate-900 text-slate-100 pb-16">
      {/* Top Admin Navigation Header */}
      <header className="bg-slate-950/90 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Brand Logo & Tag */}
            <div className="flex items-center gap-3">
              <div
                onClick={() => navigate('/')}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <HospitalLogo className="w-10 h-10 group-hover:scale-105 transition-transform" />
                <div>
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="text-base sm:text-lg font-black text-white">DR. VAGGAR</span>
                    <span className="text-base sm:text-lg font-black text-rose-500">HOSPITAL</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 bg-teal-950/80 px-2 py-0.5 rounded-full border border-teal-800/60 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Cloud Sync
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Info & Actions */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="hidden md:flex flex-col text-right">
                <span className="text-xs font-bold text-white">{adminProfile.name}</span>
                <span className="text-[10px] text-teal-400">{adminProfile.role}</span>
              </div>

              <button
                onClick={() => navigate('/')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-teal-400" />
                <span>View Website</span>
              </button>

              <button
                onClick={logout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:text-rose-100 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/40 rounded-lg transition-colors"
                title="Sign out of Admin"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-2 sm:space-x-4 border-t border-slate-800/80 pt-2 pb-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('appointments')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
                activeTab === 'appointments'
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>OPD Appointments</span>
              <span className="bg-slate-900 text-teal-300 text-[11px] px-2 py-0.5 rounded-full font-mono">
                {appointments.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('blogs')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
                activeTab === 'blogs'
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Blog & Articles CMS</span>
              <span className="bg-slate-900 text-teal-300 text-[11px] px-2 py-0.5 rounded-full font-mono">
                {blogs.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Clinic Analytics</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* ============================================================ */}
        {/* TAB 1: APPOINTMENTS MANAGEMENT */}
        {/* ============================================================ */}
        {activeTab === 'appointments' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-slate-800/80 border border-slate-700/70 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Total Bookings</span>
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center">
                    <Calendar className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white mt-2 font-mono">{totalCount}</div>
                <div className="text-[10px] text-teal-400 mt-1">Multi-device cloud synced</div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/70 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Pending Review</span>
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-amber-400 mt-2 font-mono">{pendingCount}</div>
                <div className="text-[10px] text-slate-400 mt-1">Awaiting confirmation</div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/70 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Confirmed OPD</span>
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-2 font-mono">{confirmedCount}</div>
                <div className="text-[10px] text-slate-400 mt-1">Scheduled for consultation</div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/70 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Specialty Mix</span>
                  <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
                    <Heart className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-bold text-rose-300">Cardio: {cardioCount}</span>
                  <span className="text-slate-600">|</span>
                  <span className="text-xs font-bold text-teal-300">Nephro: {nephroCount}</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Adult & Pediatric Units</div>
              </div>
            </div>

            {/* Action & Filter Bar */}
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                {/* Search Bar */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={appointmentSearch}
                    onChange={(e) => setAppointmentSearch(e.target.value)}
                    placeholder="Search by patient name, phone, ref code (DVH-XXXXXX)..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                {/* Quick Add Walk-in Button */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsWalkinModalOpen(true)}
                    className="flex-1 sm:flex-none py-2.5 px-4 bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-bold rounded-xl flex items-center justify-center gap-2 shadow transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Add Walk-In Patient</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="py-2.5 px-3 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
                    title="Print OPD Schedule"
                  >
                    <Printer className="w-4 h-4" />
                    <span className="hidden sm:inline">Print OPD</span>
                  </button>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-700/60 text-xs">
                <span className="text-slate-400 font-semibold flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5 text-teal-400" /> Filters:
                </span>

                {/* Status Filter */}
                <select
                  value={selectedStatusFilter}
                  onChange={(e) => setSelectedStatusFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 text-xs focus:ring-1 focus:ring-teal-500 outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                {/* Doctor Filter */}
                <select
                  value={selectedDoctorFilter}
                  onChange={(e) => setSelectedDoctorFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 text-xs focus:ring-1 focus:ring-teal-500 outline-none"
                >
                  <option value="All">All Doctors</option>
                  <option value="Goutam">Dr. Goutam S. Vaggar (Cardio)</option>
                  <option value="Monica">Dr. Monica R. Nayaka (Nephro)</option>
                </select>

                {/* Department Filter */}
                <select
                  value={selectedDeptFilter}
                  onChange={(e) => setSelectedDeptFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 text-xs focus:ring-1 focus:ring-teal-500 outline-none"
                >
                  <option value="All">All Departments</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Nephrology">Nephrology</option>
                  <option value="Diagnostics">Diagnostics Unit</option>
                </select>

                {(appointmentSearch || selectedDoctorFilter !== 'All' || selectedStatusFilter !== 'All' || selectedDeptFilter !== 'All') && (
                  <button
                    onClick={() => {
                      setAppointmentSearch('');
                      setSelectedDoctorFilter('All');
                      setSelectedStatusFilter('All');
                      setSelectedDeptFilter('All');
                    }}
                    className="text-teal-400 hover:underline text-xs ml-auto"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>

            {/* Appointments List / Table */}
            {filteredAppointments.length === 0 ? (
              <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-12 text-center space-y-3">
                <Calendar className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-base font-bold text-slate-300">No appointments found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  {appointments.length === 0
                    ? 'No appointments have been booked yet. New bookings made online or registered as walk-ins will immediately show here.'
                    : 'Try clearing your search query or status filter to see other appointments.'}
                </p>
                <button
                  onClick={() => setIsWalkinModalOpen(true)}
                  className="mt-2 text-xs font-bold text-teal-400 hover:text-teal-300 bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Register Walk-in Patient</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredAppointments.map((app) => (
                  <div
                    key={app.id}
                    className="bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600/90 rounded-2xl p-4 sm:p-5 transition-all space-y-3"
                  >
                    {/* Header Row */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs ${
                          app.department === 'Cardiology' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                          app.department === 'Nephrology' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' :
                          'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                        }`}>
                          {app.department === 'Cardiology' ? <Heart className="w-5 h-5" /> :
                           app.department === 'Nephrology' ? <Activity className="w-5 h-5" /> :
                           <Stethoscope className="w-5 h-5" />}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm sm:text-base font-bold text-white">
                              {app.patientName}
                            </h4>
                            {app.isEmergency && (
                              <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-400 border border-rose-500/40 rounded-full flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" /> Urgent
                              </span>
                            )}
                            {app.source === 'walk-in' && (
                              <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-700 text-slate-300 rounded-full">
                                Walk-in
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-slate-400 mt-1">
                            <span className="font-mono text-teal-400 font-semibold">{app.referenceNumber}</span>
                            <span>•</span>
                            <span className="text-slate-200 font-medium">{app.doctorName}</span>
                            <span>•</span>
                            <span className="text-slate-400">{app.department}</span>
                          </div>
                        </div>
                      </div>

                      {/* Status Selector & Actions */}
                      <div className="flex items-center gap-2 ml-auto">
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app.id, e.target.value as StoredAppointment['status'])}
                          className={`text-xs font-bold px-3 py-1.5 rounded-xl border outline-none cursor-pointer ${
                            app.status === 'Confirmed'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : app.status === 'Completed'
                              ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                              : app.status === 'Cancelled'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          }`}
                        >
                          <option value="Pending" className="bg-slate-900 text-amber-400">● Pending</option>
                          <option value="Confirmed" className="bg-slate-900 text-emerald-400">● Confirmed</option>
                          <option value="Completed" className="bg-slate-900 text-blue-400">● Completed</option>
                          <option value="Cancelled" className="bg-slate-900 text-rose-400">● Cancelled</option>
                        </select>

                        <button
                          onClick={() => handleDeleteAppointment(app.id, app.patientName)}
                          className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-slate-700/60 rounded-lg transition-colors"
                          title="Delete appointment record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Details Box */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-slate-900/60 rounded-xl p-3 border border-slate-700/50">
                      <div>
                        <span className="text-slate-500 block text-[11px]">Appointment Slot:</span>
                        <span className="font-semibold text-slate-200">
                          {app.preferredDate || 'Earliest available'} • {app.preferredSlot || 'OPD hours'}
                        </span>
                      </div>

                      <div>
                        <span className="text-slate-500 block text-[11px]">Patient Contact:</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-200">{app.patientPhone || 'Not provided'}</span>
                          {app.patientPhone && (
                            <a
                              href={`tel:${app.patientPhone}`}
                              className="text-teal-400 hover:text-teal-300"
                              title="Call patient"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="text-slate-500 block text-[11px]">Reason / Symptoms:</span>
                        <span className="text-slate-300 truncate block" title={app.reasonForVisit}>
                          {app.reasonForVisit || 'General Health Consultation'}
                        </span>
                      </div>
                    </div>

                    {/* Quick WhatsApp & Notification Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="text-[11px] text-slate-500">
                        Booked on: {new Date(app.createdAt).toLocaleString()}
                        {app.adminNotes && (
                          <span className="ml-2 text-teal-400 font-medium">Note: {app.adminNotes}</span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {app.patientPhone && (
                          <button
                            onClick={() => openWhatsAppPatient(app)}
                            className="px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                            <span>WhatsApp Confirmation</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: BLOG & HEALTH ARTICLES CMS */}
        {/* ============================================================ */}
        {activeTab === 'blogs' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Action Bar */}
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={blogSearch}
                  onChange={(e) => setBlogSearch(e.target.value)}
                  placeholder="Search articles by title, doctor, keyword..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={selectedBlogCategory}
                  onChange={(e) => setSelectedBlogCategory(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none"
                >
                  <option value="All">All Categories</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Nephrology">Nephrology</option>
                  <option value="Diagnostics">Diagnostics</option>
                  <option value="Wellness & Lifestyle">Wellness & Lifestyle</option>
                </select>

                <button
                  onClick={handleOpenNewBlog}
                  className="py-2.5 px-4 bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-bold rounded-xl flex items-center gap-2 shadow transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Write Health Article</span>
                </button>
              </div>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-slate-800/90 border border-slate-700/80 hover:border-slate-600 rounded-2xl overflow-hidden flex flex-col transition-all group"
                >
                  {/* Blog Card Image */}
                  <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-900/80 backdrop-blur-sm text-teal-400 border border-teal-500/30">
                        {blog.category}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditBlog(blog)}
                        className="p-1.5 bg-slate-900/80 hover:bg-slate-800 text-slate-200 rounded-lg backdrop-blur-sm transition-colors"
                        title="Edit article"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteBlog(blog.id, blog.title)}
                        className="p-1.5 bg-slate-900/80 hover:bg-rose-900 text-rose-300 rounded-lg backdrop-blur-sm transition-colors"
                        title="Delete article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Blog Card Content */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-white line-clamp-2 group-hover:text-teal-300 transition-colors">
                        {blog.title}
                      </h4>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                      <div className="flex items-center gap-1.5 truncate">
                        <User className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span className="text-slate-300 truncate">{blog.author}</span>
                      </div>

                      <button
                        onClick={() => navigate(`/blog/${blog.slug}`)}
                        className="text-teal-400 hover:text-teal-300 text-xs font-semibold flex items-center gap-1 shrink-0 ml-2"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: CLINIC ANALYTICS & DOCTOR OVERVIEW */}
        {/* ============================================================ */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Doctor 1 Card */}
              <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={DOCTORS[0].imageUrl}
                    alt={DOCTORS[0].name}
                    className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-teal-500/40"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white">{DOCTORS[0].name}</h3>
                    <p className="text-xs text-teal-400">{DOCTORS[0].designation}</p>
                    <p className="text-[11px] text-slate-400">{DOCTORS[0].specialty} • 16+ Yrs Exp</p>
                  </div>
                </div>
                <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-700/50 space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>OPD Hours:</span>
                    <span className="text-slate-200 font-medium">{DOCTORS[0].opdTimings}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Contact:</span>
                    <span className="text-slate-200 font-mono">{DOCTORS[0].contactNumber}</span>
                  </div>
                </div>
              </div>

              {/* Doctor 2 Card */}
              <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={DOCTORS[1].imageUrl}
                    alt={DOCTORS[1].name}
                    className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-teal-500/40"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white">{DOCTORS[1].name}</h3>
                    <p className="text-xs text-teal-400">{DOCTORS[1].designation}</p>
                    <p className="text-[11px] text-slate-400">{DOCTORS[1].specialty} • 14+ Yrs Exp</p>
                  </div>
                </div>
                <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-700/50 space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>OPD Hours:</span>
                    <span className="text-slate-200 font-medium">{DOCTORS[1].opdTimings}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Contact:</span>
                    <span className="text-slate-200 font-mono">{DOCTORS[1].contactNumber}</span>
                  </div>
                </div>
              </div>

              {/* Clinic Facility Info */}
              <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-teal-400" />
                  <span>Dr. Vaggar Hospital</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {HOSPITAL_INFO.address}
                </p>
                <div className="space-y-1 text-xs text-slate-400 pt-2 border-t border-slate-700">
                  <div className="flex justify-between">
                    <span>Helpline:</span>
                    <span className="font-mono text-teal-400 font-bold">{HOSPITAL_INFO.phoneFormatted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>WhatsApp:</span>
                    <span className="font-mono text-emerald-400 font-bold">+91-86558-81949</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Emergency Unit:</span>
                    <span className="text-rose-400 font-bold">24x7 Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ============================================================ */}
      {/* MODAL: ADD WALK-IN PATIENT APPOINTMENT */}
      {/* ============================================================ */}
      {isWalkinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Register Walk-In / Phone Patient</h3>
                <p className="text-xs text-slate-400">Stores instantly to cloud database across all devices</p>
              </div>
              <button
                onClick={() => setIsWalkinModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveWalkin} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Patient Full Name *</label>
                <input
                  type="text"
                  value={walkinData.patientName}
                  onChange={(e) => setWalkinData({ ...walkinData, patientName: e.target.value })}
                  placeholder="e.g. Ramesh Patil"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={walkinData.patientPhone}
                    onChange={(e) => setWalkinData({ ...walkinData, patientPhone: e.target.value })}
                    placeholder="+91-9876543210"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Department</label>
                  <select
                    value={walkinData.department}
                    onChange={(e) => {
                      const dept = e.target.value;
                      const doc = dept === 'Cardiology' ? DOCTORS[0].name : DOCTORS[1].name;
                      setWalkinData({ ...walkinData, department: dept, doctorName: doc });
                    }}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Nephrology">Nephrology</option>
                    <option value="Diagnostics">Diagnostics Lab</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Consultation Date</label>
                  <input
                    type="date"
                    value={walkinData.preferredDate}
                    onChange={(e) => setWalkinData({ ...walkinData, preferredDate: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Preferred Time Slot</label>
                  <select
                    value={walkinData.preferredSlot}
                    onChange={(e) => setWalkinData({ ...walkinData, preferredSlot: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  >
                    <option value="Morning (10:00 AM - 01:00 PM)">Morning (10:00 AM - 01:00 PM)</option>
                    <option value="Evening (05:00 PM - 08:00 PM)">Evening (05:00 PM - 08:00 PM)</option>
                    <option value="Emergency / Immediate">Emergency / Immediate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Reason for Visit / Symptoms</label>
                <textarea
                  rows={2}
                  value={walkinData.reasonForVisit}
                  onChange={(e) => setWalkinData({ ...walkinData, reasonForVisit: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsWalkinModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl shadow"
                >
                  Save & Confirm Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: CREATE / EDIT HEALTH ARTICLE */}
      {/* ============================================================ */}
      {isBlogModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-3xl p-6 sm:p-8 shadow-2xl space-y-5 my-8 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {editingBlog ? 'Edit Health Article' : 'Publish New Health Article'}
                </h3>
                <p className="text-xs text-slate-400">
                  Published articles immediately sync across all devices and appear on the hospital blog
                </p>
              </div>
              <button
                onClick={() => setIsBlogModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveBlog} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Article Title *</label>
                <input
                  type="text"
                  value={blogFormData.title}
                  onChange={(e) => setBlogFormData({ ...blogFormData, title: e.target.value })}
                  placeholder="e.g. Recognizing Early Symptoms of Heart Blockage & Angina"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category</label>
                  <select
                    value={blogFormData.category}
                    onChange={(e) => setBlogFormData({ ...blogFormData, category: e.target.value as StoredBlog['category'] })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Nephrology">Nephrology</option>
                    <option value="Diagnostics">Diagnostics</option>
                    <option value="Wellness & Lifestyle">Wellness & Lifestyle</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Author Doctor</label>
                  <select
                    value={blogFormData.author}
                    onChange={(e) => {
                      const author = e.target.value;
                      const role = author.includes('Monica')
                        ? 'Consultant Nephrologist & Renal Specialist'
                        : 'Consultant Adult & Pediatric Cardiologist';
                      setBlogFormData({ ...blogFormData, author, authorRole: role });
                    }}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  >
                    <option value={DOCTORS[0].name}>{DOCTORS[0].name}</option>
                    <option value={DOCTORS[1].name}>{DOCTORS[1].name}</option>
                    <option value="Dr. Vaggar Hospital Medical Team">Dr. Vaggar Hospital Medical Team</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Read Duration</label>
                  <input
                    type="text"
                    value={blogFormData.readTime}
                    onChange={(e) => setBlogFormData({ ...blogFormData, readTime: e.target.value })}
                    placeholder="e.g. 5 min read"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>
              </div>

              {/* Banner Image selector */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={blogFormData.imageUrl}
                  onChange={(e) => setBlogFormData({ ...blogFormData, imageUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white text-xs focus:ring-2 focus:ring-teal-500 outline-none"
                  required
                />
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="text-[11px] text-slate-500 mr-1">Quick pick:</span>
                  {SAMPLE_IMAGES.map((img) => (
                    <button
                      key={img.label}
                      type="button"
                      onClick={() => setBlogFormData({ ...blogFormData, imageUrl: img.url })}
                      className="text-[11px] px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700"
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Brief Excerpt (1-2 sentences)</label>
                <textarea
                  rows={2}
                  value={blogFormData.excerpt}
                  onChange={(e) => setBlogFormData({ ...blogFormData, excerpt: e.target.value })}
                  placeholder="Summarize key take-aways for patients browsing the hospital blog..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Full Article Content (Markdown & Headings Supported) *
                </label>
                <textarea
                  rows={8}
                  value={blogFormData.content}
                  onChange={(e) => setBlogFormData({ ...blogFormData, content: e.target.value })}
                  placeholder="### Section Heading&#10;&#10;Write comprehensive guidance here.&#10;&#10;- Key Symptom 1&#10;- Key Symptom 2&#10;&#10;### When to Consult a Specialist&#10;&#10;Provide clinical recommendations."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white font-mono text-xs focus:ring-2 focus:ring-teal-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Tags (Comma separated)</label>
                <input
                  type="text"
                  value={blogFormData.tags}
                  onChange={(e) => setBlogFormData({ ...blogFormData, tags: e.target.value })}
                  placeholder="Cardiology, Blood Pressure, Vijayapura Heart Care"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsBlogModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl shadow cursor-pointer flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{editingBlog ? 'Update Article' : 'Publish Article to Cloud'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
