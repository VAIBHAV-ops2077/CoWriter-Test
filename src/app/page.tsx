"use client";
import { DemoVariant1 } from "@/components/demo";
import Link from "next/link";
import Image from "next/image"; // Importing Image component for icons
import { LoginModal } from "@/components/LoginModal";
import { useState } from "react";

export default function Home() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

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
        <Link
          href="/prompt"
          className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
        >
          <span className="text-lg font-bold">+</span>
          Get Started
        </Link>
      </div>
      
      {/* Login Button - Top Right */}
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={() => setIsLoginModalOpen(true)}
          className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
        >
          Login
        </button>
      </div>
      
      <DemoVariant1 />
      
      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>
  );
}
