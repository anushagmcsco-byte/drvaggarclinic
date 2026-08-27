import React, { createContext, useContext, useState, useEffect } from 'react';
import { StoredBlog, StoredAppointment } from '../types';
import { subscribeToBlogs, subscribeToAppointments } from '../services/dbService';

interface BlogContextType {
  blogs: StoredBlog[];
  appointments: StoredAppointment[];
  loadingBlogs: boolean;
  loadingAppointments: boolean;
  refreshData: () => void;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const BlogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [blogs, setBlogs] = useState<StoredBlog[]>([]);
  const [appointments, setAppointments] = useState<StoredAppointment[]>([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [loadingAppointments, setLoadingAppointments] = useState(true);

  useEffect(() => {
    // Real-time Firestore blogs listener
    const unsubBlogs = subscribeToBlogs((items) => {
      setBlogs(items);
      setLoadingBlogs(false);
    });

    // Real-time Firestore appointments listener
    const unsubAppts = subscribeToAppointments((items) => {
      setAppointments(items);
      setLoadingAppointments(false);
    });

    return () => {
      unsubBlogs();
      unsubAppts();
    };
  }, []);

  const refreshData = () => {
    // Triggers will naturally arrive via snapshot, but helper exists if needed
  };

  return (
    <BlogContext.Provider
      value={{
        blogs,
        appointments,
        loadingBlogs,
        loadingAppointments,
        refreshData,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};

export const useHospitalData = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useHospitalData must be used within a BlogProvider');
  }
  return context;
};
