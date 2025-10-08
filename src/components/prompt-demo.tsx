"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CollaborativeNoteEditor } from "@/components/ui/collaborative-note-editor";
import { createNote } from "@/services/collaborativeNotes";
import { useAuth } from "@/contexts/AuthContext";

const DemoOne = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [currentNoteId, setCurrentNoteId] = useState<string | null>(null);

  const handleSaveNote = async (content: string, files?: File[]) => {
    if (!user) {
      alert('Please login to save notes');
      return;
    }

    try {
      if (currentNoteId) {
        // Update existing note - this will be handled by the note page
        console.log('Note already exists, updating...');
      } else {
        // Create new note
        const noteId = await createNote(content, user.uid);
        setCurrentNoteId(noteId);
        // Redirect to the shared note page
        router.push(`/notes/${noteId}`);
      }
    } catch (error) {
      console.error('Error saving note:', error);
      alert('Failed to save note');
    }
  };

  const handleAISummarize = (content: string) => {
    console.log('AI Summarize:', content);
    // Handle AI summarization
  };
  
  return (
    <div className="flex w-full min-h-screen justify-center items-center p-8 bg-[radial-gradient(125%_125%_at_50%_101%,rgba(245,87,2,1)_10.5%,rgba(245,120,2,1)_16%,rgba(245,140,2,1)_17.5%,rgba(245,170,100,1)_25%,rgba(238,174,202,1)_40%,rgba(202,179,214,1)_65%,rgba(148,201,233,1)_100%)]">
      <CollaborativeNoteEditor 
        onSave={handleSaveNote}
        onAISummarize={handleAISummarize}
      />
    </div>
  );
};

export { DemoOne };
