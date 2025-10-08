"use client";
import { DemoOne } from "@/components/prompt-demo";
import Link from "next/link";
import Image from "next/image"; // Importing Image component for icons
import { LoginModal } from "@/components/LoginModal";
import { InviteModal } from "@/components/InviteModal";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { Shield } from "lucide-react";

export default function PromptPage() {
  const { user, logout } = useAuth();
  const { isAdmin } = useAdminAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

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
                Admin Dashboard
              </Link>
            )}
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg border border-white/20 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm">{user.email}</span>
            </div>
            <button
              onClick={handleLogout}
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
            Login
          </button>
        )}
      </div>
      
      <DemoOne />
      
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
      />
    </div>
  );
}
