import React, { useState } from 'react';
import { useRouter } from '../../context/RouterContext';
import { useAuth } from '../../context/AuthContext';
import { HospitalLogo } from '../../components/common/HospitalLogo';
import { HOSPITAL_INFO } from '../../data/siteData';
import {
  Lock,
  Mail,
  ShieldCheck,
  ArrowRight,
  UserCheck,
  Stethoscope,
  KeyRound,
  AlertCircle,
  Eye,
  EyeOff,
  Building2,
  Activity,
  Heart
} from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { navigate } = useRouter();
  const { loginWithCredentials, quickLoginAs, isLoading, isAuthenticated } = useAuth();

  const [email, setEmail] = useState('admin@drvaggarhospital.com');
  const [password, setPassword] = useState('VaggarAdmin2026');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If already authenticated, redirect to /admin
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    setIsSubmitting(true);
    const success = await loginWithCredentials(email, password);
    setIsSubmitting(false);

    if (success) {
      navigate('/admin');
    } else {
      setErrorMessage('Invalid credentials. Please verify or use Quick Demo Sign-in.');
    }
  };

  const handleQuickLogin = async (role: 'goutam' | 'monica' | 'admin' | 'reception') => {
    setIsSubmitting(true);
    await quickLoginAs(role);
    setIsSubmitting(false);
    navigate('/admin');
  };

  return (
    <div id="admin-login-page" className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Subtle Accent Gradients */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-3 cursor-pointer group mb-4"
        >
          <HospitalLogo className="w-14 h-14 drop-shadow-lg group-hover:scale-105 transition-transform" />
          <div className="text-left">
            <div className="flex items-center gap-1">
              <span className="text-xl font-black text-white">DR. VAGGAR</span>
              <span className="text-xl font-black text-rose-500">HOSPITAL</span>
            </div>
            <p className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">
              Hospital Admin Portal • Cloud Synced
            </p>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Admin & Doctor Portal
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          Manage real-time OPD appointments, publish heart & kidney health articles, and access clinic records across all devices.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
        <div className="bg-slate-800/90 border border-slate-700/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          {errorMessage && (
            <div className="p-3.5 bg-rose-500/15 border border-rose-500/30 rounded-xl flex items-center gap-2.5 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Staff / Doctor Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@drvaggarhospital.com"
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Access Password
                </label>
                <span className="text-[11px] text-slate-400">Default: VaggarAdmin2026</span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              id="admin-login-submit"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white text-sm font-bold shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 transition-all transform active:scale-98 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign In to Admin Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Sign-In Presets for Hospital Team */}
          <div className="pt-4 border-t border-slate-700/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              <KeyRound className="w-3.5 h-3.5 text-teal-400" />
              <span>One-Click Role Access</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('goutam')}
                className="p-2.5 bg-slate-900/60 hover:bg-slate-700/80 border border-slate-700/60 rounded-xl text-left transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                    <Heart className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-teal-300 truncate">
                      Dr. Goutam Vaggar
                    </div>
                    <div className="text-[10px] text-slate-400">Cardiologist</div>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('monica')}
                className="p-2.5 bg-slate-900/60 hover:bg-slate-700/80 border border-slate-700/60 rounded-xl text-left transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-teal-300 truncate">
                      Dr. Monica Nayaka
                    </div>
                    <div className="text-[10px] text-slate-400">Nephrologist</div>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="p-2.5 bg-slate-900/60 hover:bg-slate-700/80 border border-slate-700/60 rounded-xl text-left transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                    <Building2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-teal-300 truncate">
                      Clinic Admin
                    </div>
                    <div className="text-[10px] text-slate-400">Full Access</div>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('reception')}
                className="p-2.5 bg-slate-900/60 hover:bg-slate-700/80 border border-slate-700/60 rounded-xl text-left transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                    <UserCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-teal-300 truncate">
                      Front Desk
                    </div>
                    <div className="text-[10px] text-slate-400">OPD Desk</div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => navigate('/')}
              className="text-xs text-slate-400 hover:text-teal-400 font-medium transition-colors"
            >
              ← Return to Hospital Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
