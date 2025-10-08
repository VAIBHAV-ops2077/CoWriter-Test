"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShineBorder } from "./ui/shine-border";
import { Copy, Check, Mail, Link as LinkIcon } from "lucide-react";

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  noteId?: string;
}

export function InviteModal({ isOpen, onClose, noteId }: InviteModalProps) {
  const [email, setEmail] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [emails, setEmails] = useState<string[]>([]);
  
  // Generate a shareable link (use actual noteId if available)
  const shareableLink = typeof window !== 'undefined' 
    ? noteId 
      ? `${window.location.origin}/notes/${noteId}`
      : `${window.location.origin}/notes/shared-${Math.random().toString(36).substring(7)}`
    : '';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableLink);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleAddEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@') && !emails.includes(email)) {
      setEmails([...emails, email]);
      setEmail("");
    }
  };

  const handleRemoveEmail = (emailToRemove: string) => {
    setEmails(emails.filter(e => e !== emailToRemove));
  };

  const handleSendInvites = () => {
    // In production, this would send actual email invitations
    console.log("Sending invites to:", emails);
    alert(`Invitations sent to ${emails.length} people!`);
    setEmails([]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Modal Content */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute -top-2 -right-2 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/20 text-xl font-medium"
              >
                ×
              </button>
              
              {/* Modal Card */}
              <div
                className="shadow-input rounded-2xl p-6 relative overflow-hidden"
                style={{ backgroundColor: '#1F2023' }}
              >
                {/* Shiny Border */}
                <ShineBorder 
                  shineColor="#3A81F5" 
                  borderWidth={2}
                  duration={10}
                />
                
                <h2 className="text-2xl font-bold mb-2" style={{ color: '#FFFFFF' }}>
                  Invite People to Collaborate
                </h2>
                <p className="mb-6 text-sm" style={{ color: '#B3B3B3' }}>
                  Share this note with others to write together in real-time
                </p>

                {/* Shareable Link Section */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                    Share Link
                  </label>
                  <div className="flex gap-2">
                    <div
                      className="flex-1 px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white/70 text-sm overflow-hidden"
                    >
                      <div className="flex items-center gap-2">
                        <LinkIcon className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{shareableLink}</span>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyLink}
                      className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all border border-white/20 flex items-center gap-2"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span className="text-sm">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span className="text-sm">Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-6 h-[1px] w-full bg-gradient-to-r from-transparent via-gray-600 to-transparent" />

                {/* Email Invite Section */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                    Invite by Email
                  </label>
                  <form onSubmit={handleAddEmail} className="flex gap-2 mb-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="colleague@example.com"
                      className="flex-1 px-4 py-3 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-all"
                    />
                    <button
                      type="submit"
                      className="px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all border border-white/20"
                    >
                      <Mail className="w-4 h-4" />
                    </button>
                  </form>

                  {/* Email List */}
                  {emails.length > 0 && (
                    <div className="mb-4 space-y-2">
                      {emails.map((email, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between px-4 py-2 rounded-lg bg-white/5 border border-white/10"
                        >
                          <span className="text-white/80 text-sm">{email}</span>
                          <button
                            onClick={() => handleRemoveEmail(email)}
                            className="text-white/50 hover:text-white transition-colors"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Send Invites Button */}
                  {emails.length > 0 && (
                    <button
                      onClick={handleSendInvites}
                      className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium transition-all"
                    >
                      Send {emails.length} Invitation{emails.length !== 1 ? 's' : ''}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
