"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { CollaborativeNoteEditor } from '@/components/ui/collaborative-note-editor';
import { LoginModal } from '@/components/LoginModal';
import { InviteModal } from '@/components/InviteModal';
import Link from 'next/link';
import Image from 'next/image';
import { Shield } from 'lucide-react';
import { 
  getNote, 
  updateNote, 
  subscribeToNote, 
  addCollaborator, 
  NoteData 
} from '@/services/collaborativeNotes';
import { useAuth } from '@/contexts/AuthContext';
import { useAdminAuth } from '@/hooks/useAdminAuth';

export default function SharedNotePage() {
  const params = useParams();
  const noteId = params?.noteId as string;
  const { user, logout } = useAuth();
  const { isAdmin } = useAdminAuth();
  
  const [note, setNote] = useState<NoteData | null>(null);
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!noteId) return;

    // Subscribe to real-time note updates
    const unsubscribe = subscribeToNote(noteId, (updatedNote) => {
      if (updatedNote) {
        setNote(updatedNote);
        setContent(updatedNote.content);
        setError(null);
      } else {
        setError('Note not found');
      }
      setIsLoading(false);
    });

    return unsubscribe;
  }, [noteId]);

  useEffect(() => {
    // Add current user as collaborator when they access the note
    if (user && noteId && note) {
      addCollaborator(noteId, user.uid).catch(console.error);
    }
  }, [user, noteId, note]);

  const handleSaveNote = async (newContent: string, files?: File[]) => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }

    if (!noteId) return;

    try {
      await updateNote(noteId, newContent, user.uid);
      // The content will be updated automatically via the real-time subscription
    } catch (error) {
      console.error('Error saving note:', error);
      setError('Failed to save note');
    }
  };

  const handleAISummarize = (content: string) => {
    console.log('AI Summarize:', content);
    // Handle AI summarization
  };

  if (isLoading) {
    return (
      <div className="flex w-full min-h-screen justify-center items-center bg-[radial-gradient(125%_125%_at_50%_101%,rgba(245,87,2,1)_10.5%,rgba(245,120,2,1)_16%,rgba(245,140,2,1)_17.5%,rgba(245,170,100,1)_25%,rgba(238,174,202,1)_40%,rgba(202,179,214,1)_65%,rgba(148,201,233,1)_100%)]">
        <div className="text-white text-xl">Loading note...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex w-full min-h-screen justify-center items-center bg-[radial-gradient(125%_125%_at_50%_101%,rgba(245,87,2,1)_10.5%,rgba(245,120,2,1)_16%,rgba(245,140,2,1)_17.5%,rgba(245,170,100,1)_25%,rgba(238,174,202,1)_40%,rgba(202,179,214,1)_65%,rgba(148,201,233,1)_100%)]">
        <div className="text-center">
          <div className="text-white text-xl mb-4">{error}</div>
          <Link
            href="/prompt"
            className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all border border-white/20"
          >
            Create New Note
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Navigation */}
      <div className="absolute top-4 left-4 z-20 flex gap-2">
        <Link
          href="/"
          className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
        >
          <Image src="/Home2.png" alt="Home" width={16} height={16} />
          Home
        </Link>
        <button
          onClick={() => setIsInviteModalOpen(true)}
          className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
        >
          <span className="text-lg font-bold">+</span>
          Invite
        </button>
      </div>
      
      {/* User Status - Top Right */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        {user ? (
          <>
            {/* Admin Dashboard Button - Only visible for admin */}
            {isAdmin && (
              <Link
                href="/admin"
                className="px-4 py-2 bg-purple-500/20 backdrop-blur-sm text-purple-300 rounded-lg hover:bg-purple-500/30 transition-all border border-purple-500/20 flex items-center gap-2"
              >
                <Shield className="h-4 w-4" />
                Admin
              </Link>
            )}
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg border border-white/20 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm">{user.email}</span>
            </div>
            <button
              onClick={async () => {
                try {
                  await logout();
                } catch (error) {
                  console.error('Error logging out:', error);
                }
              }}
              className="px-4 py-2 bg-red-500/20 backdrop-blur-sm text-white rounded-lg hover:bg-red-500/30 transition-all border border-red-500/20"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => setIsLoginModalOpen(true)}
            className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
          >
            Login to Save Changes
          </button>
        )}
      </div>
      
      <div className="flex w-full min-h-screen justify-center items-center p-8 bg-[radial-gradient(125%_125%_at_50%_101%,rgba(245,87,2,1)_10.5%,rgba(245,120,2,1)_16%,rgba(245,140,2,1)_17.5%,rgba(245,170,100,1)_25%,rgba(238,174,202,1)_40%,rgba(202,179,214,1)_65%,rgba(148,201,233,1)_100%)]">
        <CollaborativeNoteEditor 
          onSave={handleSaveNote}
          onAISummarize={handleAISummarize}
          key={noteId} // Force re-render when noteId changes
          content={content}
        />
      </div>
      
      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={() => setIsLoginModalOpen(false)}
      />

      {/* Invite Modal */}
      <InviteModal 
        isOpen={isInviteModalOpen} 
        onClose={() => setIsInviteModalOpen(false)} 
        noteId={noteId}
      />
    </div>
  );
}
