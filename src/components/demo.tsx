"use client"
import AnimatedGradientBackground from "@/components/ui/animated-gradient-background";
import Shuffle from "@/components/ui/shuffle";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { AnimatePresence, motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

const DemoVariant1 = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Gradient Background */}
      <AnimatedGradientBackground />

      <div className="relative z-10 flex flex-col items-center justify-start h-full px-4 pt-32 text-center">
        <div>
          <DotLottieReact
            src="https://lottie.host/8cf4ba71-e5fb-44f3-8134-178c4d389417/0CCsdcgNIP.json"
            loop
            autoplay
          />
        </div>
        
        {/* Animated CoWrite Heading */}
        <div className="mt-8">
          <Shuffle
            text="CoWrite"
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
            className="text-white font-bold"
            style={{ 
              fontSize: "3rem",
              textShadow: "0 0 20px rgba(255,255,255,0.5)"
            }}
          />
        </div>

        <p className="mt-4 text-lg text-gray-300 md:text-xl max-w-lg">
          From solo writing to shared thinking.<br />
          CoWrite makes collaboration feel effortless.
        </p>
      </div>
    </div>
  );
};

export { DemoVariant1 };
