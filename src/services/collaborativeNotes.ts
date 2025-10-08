// services/collaborativeNotes.ts
import { db } from '../lib/firebase';
import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  onSnapshot, 
  serverTimestamp, 
  addDoc,
  query,
  where,
  orderBy
} from 'firebase/firestore';

export interface NoteData {
  id?: string;
  content: string;
  title?: string;
  lastModified: any;
  lastModifiedBy?: string;
  collaborators: string[];
  createdAt: any;
  createdBy: string;
}

export interface NoteChange {
  content: string;
  timestamp: any;
  userId: string;
}

// Create a new note
export async function createNote(content: string, userId: string, title?: string): Promise<string> {
  try {
    console.log('Creating note with:', { content, userId, title });
    const noteData: Omit<NoteData, 'id'> = {
      content,
      title: title || 'Untitled Note',
      lastModified: serverTimestamp(),
      lastModifiedBy: userId,
      collaborators: [userId],
      createdAt: serverTimestamp(),
      createdBy: userId,
    };

    const docRef = await addDoc(collection(db, 'notes'), noteData);
    console.log('Note created with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error creating note:', error);
    throw error;
  }
}

// Get a note by ID
export async function getNote(noteId: string): Promise<NoteData | null> {
  try {
    console.log('Getting note with ID:', noteId);
    const noteRef = doc(db, 'notes', noteId);
    const noteSnap = await getDoc(noteRef);
    
    if (noteSnap.exists()) {
      const noteData = { id: noteSnap.id, ...noteSnap.data() } as NoteData;
      console.log('Note found:', noteData);
      return noteData;
    } else {
      console.log('Note not found with ID:', noteId);
      return null;
    }
  } catch (error) {
    console.error('Error getting note:', error);
    throw error;
  }
}

// Update note content
export async function updateNote(noteId: string, content: string, userId: string): Promise<void> {
  try {
    const noteRef = doc(db, 'notes', noteId);
    await updateDoc(noteRef, {
      content,
      lastModified: serverTimestamp(),
      lastModifiedBy: userId,
    });
  } catch (error) {
    console.error('Error updating note:', error);
    throw error;
  }
}

// Add a collaborator to a note
export async function addCollaborator(noteId: string, userId: string): Promise<void> {
  try {
    const noteRef = doc(db, 'notes', noteId);
    const noteSnap = await getDoc(noteRef);
    
    if (noteSnap.exists()) {
      const currentCollaborators = noteSnap.data().collaborators || [];
      if (!currentCollaborators.includes(userId)) {
        await updateDoc(noteRef, {
          collaborators: [...currentCollaborators, userId],
        });
      }
    }
  } catch (error) {
    console.error('Error adding collaborator:', error);
    throw error;
  }
}

// Subscribe to note changes (real-time)
export function subscribeToNote(noteId: string, callback: (note: NoteData | null) => void): () => void {
  console.log('Subscribing to note:', noteId);
  const noteRef = doc(db, 'notes', noteId);
  
  return onSnapshot(noteRef, (doc) => {
    console.log('Note snapshot received for:', noteId, 'exists:', doc.exists());
    if (doc.exists()) {
      const noteData = { id: doc.id, ...doc.data() } as NoteData;
      console.log('Note data:', noteData);
      callback(noteData);
    } else {
      console.log('Note does not exist:', noteId);
      callback(null);
    }
  }, (error) => {
    console.error('Error listening to note changes:', error);
    callback(null);
  });
}

// Generate invite link for a note
export function generateInviteLink(noteId: string): string {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/notes/${noteId}`;
  }
  return '';
}
