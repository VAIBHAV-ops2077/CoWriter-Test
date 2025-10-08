import { 
  collection, 
  getDocs, 
  doc, 
  deleteDoc, 
  query, 
  orderBy, 
  limit,
  where,
  getCountFromServer,
  onSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { ADMIN_EMAIL } from '@/hooks/useAdminAuth';

export interface AdminUser {
  uid: string;
  email: string;
  displayName?: string;
  createdAt?: Timestamp;
  lastSignIn?: Timestamp;
  isDisabled?: boolean;
}

export interface AdminNote {
  id: string;
  title: string;
  content: string;
  createdBy: string;
  createdAt: Timestamp;
  lastModified: Timestamp;
  collaborators: string[];
  wordCount?: number;
}

export interface AdminStats {
  totalUsers: number;
  totalNotes: number;
  notesThisWeek: number;
  activeUsers: number;
}

// Check if user has admin privileges
export function isAdminUser(userEmail: string | null | undefined): boolean {
  return userEmail === ADMIN_EMAIL;
}

// Get all notes for admin dashboard
export async function getAdminNotes(): Promise<AdminNote[]> {
  try {
    const notesQuery = query(
      collection(db, 'notes'),
      orderBy('lastModified', 'desc'),
      limit(100) // Limit for performance
    );
    
    const snapshot = await getDocs(notesQuery);
    const notes: AdminNote[] = [];
    
    snapshot.forEach((doc) => {
      const data = doc.data();
      notes.push({
        id: doc.id,
        title: data.title || 'Untitled',
        content: data.content || '',
        createdBy: data.createdBy || 'Unknown',
        createdAt: data.createdAt,
        lastModified: data.lastModified,
        collaborators: data.collaborators || [],
        wordCount: data.content ? data.content.split(' ').length : 0
      });
    });
    
    return notes;
  } catch (error) {
    console.error('Error fetching admin notes:', error);
    throw error;
  }
}

// Delete a note (admin only)
export async function deleteNoteAsAdmin(noteId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'notes', noteId));
  } catch (error) {
    console.error('Error deleting note:', error);
    throw error;
  }
}

// Get admin statistics
export async function getAdminStats(): Promise<AdminStats> {
  try {
    // Get total notes count
    const notesCount = await getCountFromServer(collection(db, 'notes'));
    
    // Get notes from this week
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weekTimestamp = Timestamp.fromDate(oneWeekAgo);
    
    const recentNotesQuery = query(
      collection(db, 'notes'),
      where('createdAt', '>=', weekTimestamp)
    );
    const recentNotesCount = await getCountFromServer(recentNotesQuery);
    
    return {
      totalUsers: 0, // Would need Firebase Admin SDK for user count
      totalNotes: notesCount.data().count,
      notesThisWeek: recentNotesCount.data().count,
      activeUsers: 0 // Would need user activity tracking
    };
  } catch (error) {
    console.error('Error getting admin stats:', error);
    return {
      totalUsers: 0,
      totalNotes: 0,
      notesThisWeek: 0,
      activeUsers: 0
    };
  }
}

// Subscribe to real-time notes updates for admin
export function subscribeToAdminNotes(callback: (notes: AdminNote[]) => void): () => void {
  const notesQuery = query(
    collection(db, 'notes'),
    orderBy('lastModified', 'desc'),
    limit(50)
  );
  
  return onSnapshot(notesQuery, (snapshot) => {
    const notes: AdminNote[] = [];
    
    snapshot.forEach((doc) => {
      const data = doc.data();
      notes.push({
        id: doc.id,
        title: data.title || 'Untitled',
        content: data.content || '',
        createdBy: data.createdBy || 'Unknown',
        createdAt: data.createdAt,
        lastModified: data.lastModified,
        collaborators: data.collaborators || [],
        wordCount: data.content ? data.content.split(' ').length : 0
      });
    });
    
    callback(notes);
  });
}

// Search notes by content or title (admin only)
export async function searchNotesAsAdmin(searchTerm: string): Promise<AdminNote[]> {
  try {
    // Note: Firestore doesn't support full-text search natively
    // This is a basic implementation that gets all notes and filters client-side
    // For production, consider using Algolia or similar service
    
    const allNotes = await getAdminNotes();
    const searchLower = searchTerm.toLowerCase();
    
    return allNotes.filter(note =>
      note.title.toLowerCase().includes(searchLower) ||
      note.content.toLowerCase().includes(searchLower) ||
      note.createdBy.toLowerCase().includes(searchLower)
    );
  } catch (error) {
    console.error('Error searching notes:', error);
    throw error;
  }
}

// Get note details for admin view
export async function getAdminNoteDetails(noteId: string): Promise<AdminNote | null> {
  try {
    const noteDoc = await getDocs(query(collection(db, 'notes'), where('__name__', '==', noteId)));
    
    if (noteDoc.empty) {
      return null;
    }
    
    const doc = noteDoc.docs[0];
    const data = doc.data();
    
    return {
      id: doc.id,
      title: data.title || 'Untitled',
      content: data.content || '',
      createdBy: data.createdBy || 'Unknown',
      createdAt: data.createdAt,
      lastModified: data.lastModified,
      collaborators: data.collaborators || [],
      wordCount: data.content ? data.content.split(' ').length : 0
    };
  } catch (error) {
    console.error('Error getting note details:', error);
    throw error;
  }
}
