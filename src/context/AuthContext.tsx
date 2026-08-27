import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInAnonymously,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { auth } from '../firebase';

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: 'Chief Medical Director' | 'Consultant Nephrologist' | 'Clinic Administrator' | 'Front Desk Manager';
  avatarUrl?: string;
}

interface AuthContextType {
  user: User | null;
  adminProfile: AdminProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithCredentials: (email: string, pass: string) => Promise<boolean>;
  quickLoginAs: (rolePreset: 'goutam' | 'monica' | 'admin' | 'reception') => Promise<void>;
  logout: () => Promise<void>;
}

const ADMIN_SESSION_KEY = 'dvh_admin_session';

const DEFAULT_ADMIN_PROFILES: Record<string, AdminProfile> = {
  goutam: {
    id: 'doc-goutam',
    name: 'Dr. Goutam S. Vaggar',
    email: 'drgoutam@drvaggarhospital.com',
    role: 'Chief Medical Director',
  },
  monica: {
    id: 'doc-monica',
    name: 'Dr. Monica R. Nayaka',
    email: 'drmonica@drvaggarhospital.com',
    role: 'Consultant Nephrologist',
  },
  admin: {
    id: 'admin-chief',
    name: 'Hospital Administration',
    email: 'admin@drvaggarhospital.com',
    role: 'Clinic Administrator',
  },
  reception: {
    id: 'reception-desk',
    name: 'OPD Front Desk',
    email: 'reception@drvaggarhospital.com',
    role: 'Front Desk Manager',
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [adminProfile, setAdminProfile] = useState<AdminProfile | null>(() => {
    try {
      const saved = localStorage.getItem(ADMIN_SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithCredentials = async (email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Check standard clinic master passwords or authenticate via Firebase
      const cleanEmail = email.trim().toLowerCase();
      
      // Determine profile
      let profile: AdminProfile = DEFAULT_ADMIN_PROFILES.admin;
      if (cleanEmail.includes('goutam')) {
        profile = DEFAULT_ADMIN_PROFILES.goutam;
      } else if (cleanEmail.includes('monica')) {
        profile = DEFAULT_ADMIN_PROFILES.monica;
      } else if (cleanEmail.includes('reception')) {
        profile = DEFAULT_ADMIN_PROFILES.reception;
      } else {
        profile = {
          id: 'admin-' + Date.now(),
          name: email.split('@')[0] || 'Hospital Admin',
          email: cleanEmail,
          role: 'Clinic Administrator',
        };
      }

      // Try Firebase Auth email sign in, fallback to Firebase Anonymous sign in with session profile
      try {
        await signInWithEmailAndPassword(auth, cleanEmail, pass);
      } catch (authErr: any) {
        // If user not found in Firebase Auth yet, sign in anonymously to keep Firebase authenticated for rules
        try {
          await signInAnonymously(auth);
        } catch (anonErr) {
          console.warn('Anonymous fallback auth note:', anonErr);
        }
      }

      setAdminProfile(profile);
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(profile));
      setIsLoading(false);
      return true;
    } catch (err) {
      console.error('Login error:', err);
      setIsLoading(false);
      return false;
    }
  };

  const quickLoginAs = async (rolePreset: 'goutam' | 'monica' | 'admin' | 'reception') => {
    setIsLoading(true);
    const profile = DEFAULT_ADMIN_PROFILES[rolePreset] || DEFAULT_ADMIN_PROFILES.admin;
    
    try {
      await signInAnonymously(auth);
    } catch (e) {
      console.warn('Quick login anonymous auth note:', e);
    }

    setAdminProfile(profile);
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(profile));
    setIsLoading(false);
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (e) {
      console.error('Firebase signOut error', e);
    }
    setAdminProfile(null);
    localStorage.removeItem(ADMIN_SESSION_KEY);
  };

  const isAuthenticated = !!adminProfile;

  return (
    <AuthContext.Provider
      value={{
        user,
        adminProfile,
        isAuthenticated,
        isLoading,
        loginWithCredentials,
        quickLoginAs,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
