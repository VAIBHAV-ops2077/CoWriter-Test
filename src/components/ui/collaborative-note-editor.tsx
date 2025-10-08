"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Shuffle from "./shuffle";
import { AvatarCircles } from "./avatar-circles";
import { ShineBorder } from "./shine-border";
import AISummaryPage from "../AISummaryPage";
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Mic, 
  Paperclip, 
  ArrowUp, 
  Square,
  StopCircle,
  Sparkles
} from "lucide-react";

// Utility function for className merging
const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

interface CollaborativeNoteEditorProps {
  onSave?: (content: string, files?: File[]) => void;
  onAISummarize?: (content: string) => void;
  className?: string;
  content?: string;
}

export const CollaborativeNoteEditor: React.FC<CollaborativeNoteEditorProps> = ({ 
  onSave, 
  onAISummarize,
  className,
  content: initialContent = ""
}) => {
  const [content, setContent] = useState(initialContent);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAISummary, setShowAISummary] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.max(300, textareaRef.current.scrollHeight)}px`;
    }
  }, [content]);

  // Update content when initialContent changes (for real-time updates)
  useEffect(() => {
    if (initialContent !== content) {
      setContent(initialContent);
    }
  }, [initialContent]);

  const insertFormatting = (before: string, after: string = '', type?: 'bold' | 'italic') => {
    if (!textareaRef.current) return;
    
    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;
    const selectedText = content.substring(start, end);
    const newContent = content.substring(0, start) + before + selectedText + after + content.substring(end);
    
    setContent(newContent);
    
    // Update formatting state
    if (type === 'bold') setIsBold(!isBold);
    if (type === 'italic') setIsItalic(!isItalic);
    
    // Restore cursor position
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(start + before.length, start + before.length + selectedText.length);
      }
    }, 0);
  };

  const insertList = (type: 'bullet' | 'numbered') => {
    if (!textareaRef.current) return;
    
    const start = textareaRef.current.selectionStart;
    const lines = content.substring(0, start).split('\n');
    const currentLineStart = content.lastIndexOf('\n', start - 1) + 1;
    const prefix = type === 'bullet' ? '• ' : '1. ';
    
    const newContent = content.substring(0, currentLineStart) + prefix + content.substring(currentLineStart);
    setContent(newContent);
    
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(start + prefix.length, start + prefix.length);
      }
    }, 0);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    setFiles(prev => [...prev, ...selectedFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (content.trim() || files.length > 0) {
      onSave?.(content, files);
      // Don't clear content for collaborative editing - keep it for real-time sync
      setFiles([]);
    }
  };

  const handleAISummarize = () => {
    if (content.trim()) {
      setShowAISummary(true);
      onAISummarize?.(content);
    }
  };

  const handleBackToEditor = () => {
    setShowAISummary(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSave();
    }
    
    if (e.key === 'b' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      insertFormatting('**', '**', 'bold');
    }
    
    if (e.key === 'i' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      insertFormatting('*', '*', 'italic');
    }
  };

  const hasContent = content.trim().length > 0 || files.length > 0;

  // Show AI Summary Page if active
  if (showAISummary) {
    return <AISummaryPage noteContent={content} onBack={handleBackToEditor} />;
  }

  return (
    <div className={cn("w-[70%] max-w-4xl mx-auto", className)}>
      {/* Heading */}
      <div className="text-center mb-8">
        <Shuffle
          text="Shared Notes"
          shuffleDirection="right"
          duration={0.35}
          animationMode="evenodd"
          shuffleTimes={1}
          ease="power3.out"
          stagger={0.03}
          threshold={0.1}
          triggerOnce={true}
          triggerOnHover={true}
          respectReducedMotion={true}
          className="text-white font-bold mb-2"
          style={{ 
            fontSize: "2.5rem",
            textShadow: "0 0 20px rgba(255,255,255,0.5)"
          }}
        />
        <p className="text-white/70 text-lg">Collaborate, create, and capture your thoughts</p>
      </div>

      {/* Main Editor Container */}
      <div className="bg-[#1F2023] backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
        
        {/* Toolbar */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            {/* Formatting Buttons */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => insertFormatting('**', '**', 'bold')}
              className={cn(
                "p-2 rounded-lg transition-all flex items-center gap-2",
                isBold 
                  ? "bg-white/20 text-white" 
                  : "bg-white/5 hover:bg-white/15 text-white/70 hover:text-white"
              )}
              title="Bold (Cmd+B)"
            >
              <Bold className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => insertFormatting('*', '*', 'italic')}
              className={cn(
                "p-2 rounded-lg transition-all flex items-center gap-2",
                isItalic 
                  ? "bg-white/20 text-white" 
                  : "bg-white/5 hover:bg-white/15 text-white/70 hover:text-white"
              )}
              title="Italic (Cmd+I)"
            >
              <Italic className="w-4 h-4" />
            </motion.button>

            <div className="w-px h-6 bg-white/20 mx-2" />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => insertList('bullet')}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-all"
              title="Bullet List"
            >
              <List className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => insertList('numbered')}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-all"
              title="Numbered List"
            >
              <ListOrdered className="w-4 h-4" />
            </motion.button>

            <div className="w-px h-6 bg-white/20 mx-2" />

            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAISummarize}
                disabled={!content.trim()}
                className="relative px-3 py-2 rounded-lg bg-gradient-to-r from-purple-500/20 to-blue-500/20 hover:from-purple-500/30 hover:to-blue-500/30 text-white/90 hover:text-white transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                title="AI Summarize"
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">AI Summarize</span>
                
                {/* Shiny Border Effect */}
                <ShineBorder 
                  shineColor="#3A81F5" 
                  borderWidth={2}
                  duration={10}
                />
              </motion.button>
            </div>

          </div>

          {/* Avatar Circles - People working on this note (moved to top-right) */}
          <div className="flex items-center gap-2">
            <AvatarCircles
              numPeople={3}
              avatarUrls={[
                {
                  imageUrl: "https://avatars.githubusercontent.com/u/16860528",
                  profileUrl: "#",
                },
                {
                  imageUrl: "https://avatars.githubusercontent.com/u/20110627",
                  profileUrl: "#",
                },
                {
                  imageUrl: "https://avatars.githubusercontent.com/u/106103625",
                  profileUrl: "#",
                },
              ]}
            />
          </div>
        </div>

        {/* File Attachments */}
        <AnimatePresence>
          {files.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-4 border-b border-white/10"
            >
              <div className="flex flex-wrap gap-2">
                {files.map((file, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2"
                  >
                    <span className="text-sm text-white/90">{file.name}</span>
                    <button
                      onClick={() => removeFile(index)}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      ×
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Textarea */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Start writing your shared notes here...

Use Cmd+B for bold, Cmd+I for italic
Use the toolbar for lists and AI features
Press Cmd+Enter to send"
            className="w-full p-6 bg-transparent text-white placeholder-white/40 text-lg leading-relaxed resize-none focus:outline-none border-none"
            style={{
              minHeight: '300px',
              fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              lineHeight: '1.7'
            }}
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-white/10 text-sm text-white/60">
          <div className="flex items-center gap-4">
            <span>{content.length} characters</span>
            <span>{content.trim() ? content.trim().split(/\s+/).length : 0} words</span>
          </div>
          
          {/* Action Buttons - Moved from top-right to bottom-right */}
          <div className="flex items-center gap-2">
            {/* File Upload */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              multiple
              className="hidden"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fileInputRef.current?.click()}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-all"
              title="Upload Files"
            >
              <Paperclip className="w-4 h-4" />
            </motion.button>

            {/* Microphone */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRecording(!isRecording)}
              className={cn(
                "p-2 rounded-lg transition-all",
                isRecording
                  ? "bg-red-500/20 text-red-300 hover:bg-red-500/30"
                  : "bg-white/5 hover:bg-white/15 text-white/70 hover:text-white"
              )}
              title={isRecording ? "Stop Recording" : "Voice Message"}
            >
              {isRecording ? <StopCircle className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </motion.button>

            {/* Send Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              disabled={!hasContent}
              className={cn(
                "p-2 rounded-lg transition-all",
                hasContent
                  ? "bg-white text-black hover:bg-white/90"
                  : "bg-white/10 text-white/50 cursor-not-allowed"
              )}
              title="Save Notes (Cmd+Enter)"
            >
              {isLoading ? <Square className="w-4 h-4 animate-pulse" /> : <ArrowUp className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
