import {
  collection,
  doc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db } from '../firebase';
import { StoredAppointment, StoredBlog } from '../types';
import { BLOG_POSTS } from '../data/siteData';

const APPOINTMENTS_STORAGE_KEY = 'dvh_cached_appointments';
const BLOGS_STORAGE_KEY = 'dvh_cached_blogs';

// ----------------------------------------------------
// APPOINTMENTS SERVICE
// ----------------------------------------------------

export function subscribeToAppointments(callback: (appointments: StoredAppointment[]) => void) {
  let isUnmounted = false;

  // Load from local storage cache initially for instant UI
  try {
    const cached = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (cached) {
      callback(JSON.parse(cached));
    }
  } catch (e) {
    console.error('Error reading appointment cache', e);
  }

  try {
    const q = query(collection(db, 'appointments'));
    
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (isUnmounted) return;
        const items: StoredAppointment[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          items.push({
            id: docSnap.id,
            referenceNumber: data.referenceNumber || `DVH-${docSnap.id.slice(0, 6).toUpperCase()}`,
            patientName: data.patientName || 'Anonymous Patient',
            patientPhone: data.patientPhone || '',
            patientEmail: data.patientEmail || '',
            department: data.department || 'Cardiology',
            doctorName: data.doctorName || 'Dr. Goutam S. Vaggar',
            preferredDate: data.preferredDate || '',
            preferredSlot: data.preferredSlot || '',
            reasonForVisit: data.reasonForVisit || '',
            isEmergency: !!data.isEmergency,
            status: data.status || 'Pending',
            adminNotes: data.adminNotes || '',
            source: data.source || 'website',
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt,
          });
        });

        // Sort in memory by createdAt descending
        items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        // Cache locally for offline reliability
        try {
          localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(items));
        } catch {}

        callback(items);
      },
      (error) => {
        console.warn('Firestore appointments listener error, using fallback:', error);
      }
    );

    return () => {
      isUnmounted = true;
      unsubscribe();
    };
  } catch (err) {
    console.error('Error setting up appointments subscription:', err);
    return () => {};
  }
}

export async function createAppointment(
  data: Omit<StoredAppointment, 'id' | 'createdAt' | 'status'> & { status?: StoredAppointment['status'] }
): Promise<string> {
  const now = new Date().toISOString();
  const refCode = data.referenceNumber || `DVH-${Math.floor(100000 + Math.random() * 900000)}`;

  const appointmentPayload: Omit<StoredAppointment, 'id'> = {
    ...data,
    referenceNumber: refCode,
    status: data.status || 'Pending',
    createdAt: now,
    updatedAt: now,
    source: data.source || 'website',
  };

  try {
    const docRef = await addDoc(collection(db, 'appointments'), appointmentPayload);
    
    // Also update local cache optimistically
    try {
      const cached = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
      const list: StoredAppointment[] = cached ? JSON.parse(cached) : [];
      list.unshift({ id: docRef.id, ...appointmentPayload });
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(list));
    } catch {}

    return docRef.id;
  } catch (error) {
    console.error('Error creating appointment in Firestore:', error);
    // Fallback to local storage if network glitch
    const fallbackId = 'local-' + Date.now();
    try {
      const cached = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
      const list: StoredAppointment[] = cached ? JSON.parse(cached) : [];
      list.unshift({ id: fallbackId, ...appointmentPayload });
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(list));
    } catch {}
    return fallbackId;
  }
}

export async function updateAppointmentStatus(
  id: string,
  status: StoredAppointment['status'],
  adminNotes?: string
): Promise<void> {
  const updatedAt = new Date().toISOString();
  try {
    const docRef = doc(db, 'appointments', id);
    const updateData: Record<string, any> = { status, updatedAt };
    if (adminNotes !== undefined) {
      updateData.adminNotes = adminNotes;
    }
    await updateDoc(docRef, updateData);
  } catch (error) {
    console.error('Error updating appointment in Firestore:', error);
  }

  // Update local cache
  try {
    const cached = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (cached) {
      const list: StoredAppointment[] = JSON.parse(cached);
      const idx = list.findIndex(a => a.id === id);
      if (idx !== -1) {
        list[idx].status = status;
        if (adminNotes !== undefined) list[idx].adminNotes = adminNotes;
        list[idx].updatedAt = updatedAt;
        localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(list));
      }
    }
  } catch {}
}

export async function deleteAppointment(id: string): Promise<void> {
  try {
    const docRef = doc(db, 'appointments', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting appointment in Firestore:', error);
  }

  // Update local cache
  try {
    const cached = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (cached) {
      const list: StoredAppointment[] = JSON.parse(cached);
      const filtered = list.filter(a => a.id !== id);
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(filtered));
    }
  } catch {}
}

// ----------------------------------------------------
// BLOGS SERVICE (Multi-device Sync & CMS)
// ----------------------------------------------------

export function subscribeToBlogs(callback: (blogs: StoredBlog[]) => void) {
  let isUnmounted = false;

  // Initialize with static/cached data first for immediate rendering
  try {
    const cached = localStorage.getItem(BLOGS_STORAGE_KEY);
    if (cached) {
      callback(JSON.parse(cached));
    } else {
      const initialSeed: StoredBlog[] = BLOG_POSTS.map((bp) => ({
        id: bp.id,
        slug: bp.slug,
        title: bp.title,
        excerpt: bp.excerpt,
        content: bp.content,
        category: bp.category,
        author: bp.author,
        authorRole: bp.authorRole,
        publishDate: bp.publishDate,
        readTime: bp.readTime,
        imageUrl: bp.imageUrl,
        tags: bp.tags,
        featured: true,
        createdAt: new Date().toISOString(),
      }));
      callback(initialSeed);
    }
  } catch (e) {
    console.error('Error loading initial blogs', e);
  }

  try {
    const q = query(collection(db, 'blogs'));

    const unsubscribe = onSnapshot(
      q,
      async (snapshot) => {
        if (isUnmounted) return;

        // If collection is empty in Firestore, auto-seed with official hospital articles
        if (snapshot.empty) {
          try {
            for (const bp of BLOG_POSTS) {
              await setDoc(doc(db, 'blogs', bp.id), {
                id: bp.id,
                slug: bp.slug,
                title: bp.title,
                excerpt: bp.excerpt,
                content: bp.content,
                category: bp.category,
                author: bp.author,
                authorRole: bp.authorRole,
                publishDate: bp.publishDate,
                readTime: bp.readTime,
                imageUrl: bp.imageUrl,
                tags: bp.tags,
                featured: true,
                createdAt: new Date().toISOString(),
              });
            }
          } catch (seedErr) {
            console.warn('Auto-seed blog error:', seedErr);
          }
          return;
        }

        const items: StoredBlog[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          items.push({
            id: docSnap.id,
            slug: data.slug || docSnap.id,
            title: data.title || 'Untitled Article',
            excerpt: data.excerpt || '',
            content: data.content || '',
            category: data.category || 'Cardiology',
            author: data.author || 'Dr. Goutam S. Vaggar',
            authorRole: data.authorRole || 'Consultant Cardiologist',
            publishDate: data.publishDate || 'Recent',
            readTime: data.readTime || '4 min read',
            imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80',
            tags: Array.isArray(data.tags) ? data.tags : ['Health'],
            featured: !!data.featured,
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt,
          });
        });

        // Sort by createdAt descending
        items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        // Cache locally for all devices
        try {
          localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(items));
        } catch {}

        callback(items);
      },
      (error) => {
        console.warn('Firestore blogs listener error:', error);
      }
    );

    return () => {
      isUnmounted = true;
      unsubscribe();
    };
  } catch (err) {
    console.error('Error setting up blogs subscription:', err);
    return () => {};
  }
}

export async function createBlog(
  data: Omit<StoredBlog, 'id' | 'createdAt'> & { id?: string }
): Promise<string> {
  const now = new Date().toISOString();
  const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  
  const blogPayload = {
    ...data,
    slug,
    createdAt: now,
    updatedAt: now,
  };

  try {
    let docRef;
    if (data.id) {
      await setDoc(doc(db, 'blogs', data.id), blogPayload);
      docRef = { id: data.id };
    } else {
      docRef = await addDoc(collection(db, 'blogs'), blogPayload);
    }

    // Optimistic cache update
    try {
      const cached = localStorage.getItem(BLOGS_STORAGE_KEY);
      const list: StoredBlog[] = cached ? JSON.parse(cached) : [];
      list.unshift({ id: docRef.id, ...blogPayload });
      localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(list));
    } catch {}

    return docRef.id;
  } catch (error) {
    console.error('Error creating blog post:', error);
    const fallbackId = 'blog-' + Date.now();
    try {
      const cached = localStorage.getItem(BLOGS_STORAGE_KEY);
      const list: StoredBlog[] = cached ? JSON.parse(cached) : [];
      list.unshift({ id: fallbackId, ...blogPayload });
      localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(list));
    } catch {}
    return fallbackId;
  }
}

export async function updateBlog(
  id: string,
  data: Partial<StoredBlog>
): Promise<void> {
  const updatedAt = new Date().toISOString();
  try {
    const docRef = doc(db, 'blogs', id);
    await updateDoc(docRef, {
      ...data,
      updatedAt,
    });
  } catch (error) {
    console.error('Error updating blog in Firestore:', error);
  }

  try {
    const cached = localStorage.getItem(BLOGS_STORAGE_KEY);
    if (cached) {
      const list: StoredBlog[] = JSON.parse(cached);
      const idx = list.findIndex(b => b.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...data, updatedAt };
        localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(list));
      }
    }
  } catch {}
}

export async function deleteBlog(id: string): Promise<void> {
  try {
    const docRef = doc(db, 'blogs', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting blog in Firestore:', error);
  }

  try {
    const cached = localStorage.getItem(BLOGS_STORAGE_KEY);
    if (cached) {
      const list: StoredBlog[] = JSON.parse(cached);
      const filtered = list.filter(b => b.id !== id);
      localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(filtered));
    }
  } catch {}
}
