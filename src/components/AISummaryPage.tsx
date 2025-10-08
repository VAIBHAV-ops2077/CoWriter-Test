"use client";
import React from 'react';
import { Users, Calendar, ThumbsUp, Clock, Share, Rocket, Zap, Gem, ArrowLeft } from 'lucide-react';  
import { TestimonialStack, Testimonial } from "@/components/ui/glass-testimonial-swiper";
import Link from "next/link";
import { motion } from "framer-motion";

// Default testimonials
const defaultTestimonials: Testimonial[] = [
  {
    id: 1,
    initials: 'AI',
    name: 'AI Analysis Summary',
    role: 'Content Insights & Recommendations',
    quote: "Based on your note content, I've identified key themes around collaboration and productivity. Your writing style shows strong organizational thinking with actionable insights.",
    tags: [{ text: 'ANALYSIS', type: 'featured' }, { text: 'Complete', type: 'default' }],
    stats: [{ icon: Zap, text: '3 key themes' }, { icon: ThumbsUp, text: 'Well structured' }],
    avatarGradient: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
  {
    id: 2,
    initials: 'KW',
    name: 'Key Topics Extracted',
    role: 'Content Analysis Engine',
    quote: "Main topics include: team collaboration (mentioned 8 times), project management (5 times), and workflow optimization (3 times). These concepts show strong thematic coherence.",
    tags: [{ text: 'Topics', type: 'default' }, { text: 'Frequent', type: 'default' }],
    stats: [{ icon: Share, text: '16 keywords' }, { icon: Clock, text: 'Real-time' }],
    avatarGradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
  },
  {
    id: 3,
    initials: 'SG',
    name: 'Suggestions Generated',
    role: 'AI Writing Assistant',
    quote: "Recommendations: Add specific metrics to strengthen arguments, consider including timeline for implementation, and expand on the collaboration benefits with concrete examples.",
    tags: [{ text: 'Actionable', type: 'featured' }, { text: 'Improvements', type: 'default' }],
    stats: [{ icon: Rocket, text: '5 suggestions' }, { icon: Gem, text: 'High impact' }],
    avatarGradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
  {
    id: 4,
    initials: 'TC',
    name: 'Tone & Clarity Score',
    role: 'Language Processing AI',
    quote: "Your writing maintains a professional yet approachable tone (8.5/10). Clarity score is excellent (9.2/10). The content flows well with logical progression between ideas.",
    tags: [{ text: 'Excellent', type: 'featured' }, { text: 'Professional', type: 'default' }],
    stats: [{ icon: ThumbsUp, text: '9.2/10 clarity' }, { icon: Users, text: 'Reader-friendly' }],
    avatarGradient: 'linear-gradient(135deg, #a8edea, #fed6e3)',
  },
  {
    id: 5,
    initials: 'NE',
    name: 'Next Steps & Actions',
    role: 'Productivity Enhancement AI',
    quote: "Based on your content, I recommend: 1) Schedule team meeting to discuss implementation, 2) Create detailed project timeline, 3) Identify key stakeholders for collaboration framework.",
    tags: [{ text: 'Action Items', type: 'featured' }],
    stats: [{ icon: Calendar, text: '3 next steps' }, { icon: Clock, text: 'Prioritized' }],
    avatarGradient: 'linear-gradient(135deg, #ffecd2, #fcb69f)',
  }
];

interface AISummaryPageProps {
  noteContent?: string;
  onBack?: () => void;
}

const AISummaryPage = ({ noteContent = "", onBack }: AISummaryPageProps) => {
  return (
    <div className="fixed inset-0 w-screen h-screen flex flex-col overflow-hidden bg-black z-50">
      {/* Background gradient - Full screen coverage */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: 'url("https://res.cloudinary.com/drhx7imeb/image/upload/v1756215257/gradient-optimized_nfrakk.svg")' }}
      />
      
      {/* Dark overlay to ensure no bleed-through */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/30" />
      
      {/* Navigation Header */}
      <div className="absolute top-4 left-4 z-30 flex gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Editor
        </motion.button>
        
        <Link
          href="/"
          className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
        >
          Home
        </Link>
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center p-4 pt-20">
        {/* Title Section */}
        <div className="text-center mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            AI Content Analysis
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Smart insights and recommendations for your collaborative notes
          </motion.p>
        </div>

        {/* Testimonial Stack - AI Insights */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-4xl flex flex-col items-center justify-center"
        >
          <div className="flex flex-col items-center justify-center w-full">
            <TestimonialStack testimonials={defaultTestimonials} visibleBehind={2} />
          </div>
        </motion.div>

        {/* Additional Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 mb-8 flex flex-wrap gap-4 justify-center max-w-4xl w-full"
        >
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30 text-white rounded-lg border border-white/20 backdrop-blur-sm transition-all flex items-center gap-2">
            <Share className="w-4 h-4" />
            Share Analysis
          </button>
          
          <button className="px-6 py-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 text-white rounded-lg border border-white/20 backdrop-blur-sm transition-all flex items-center gap-2">
            <Rocket className="w-4 h-4" />
            Apply Suggestions
          </button>
          
          <button className="px-6 py-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 hover:from-orange-500/30 hover:to-red-500/30 text-white rounded-lg border border-white/20 backdrop-blur-sm transition-all flex items-center gap-2">
            <Gem className="w-4 h-4" />
            Export Report
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default AISummaryPage;
