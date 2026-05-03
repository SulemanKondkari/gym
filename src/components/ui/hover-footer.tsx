"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  Zap, 
  Share2, 
  MessageSquare, 
  Star, 
  MapPin, 
  Clock, 
  Navigation,
  Mail,
  Phone
} from "lucide-react";

export const TextHoverEffect = ({
  text,
  duration,
  className,
}: {
  text: string;
  duration?: number;
  className?: string;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (svgRef.current && cursor.x !== null && cursor.y !== null) {
      const svgRect = svgRef.current.getBoundingClientRect();
      const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
      const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
      setMaskPosition({
        cx: `${cxPercentage}%`,
        cy: `${cyPercentage}%`,
      });
    }
  }, [cursor]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={cn("select-none uppercase cursor-pointer font-galgo", className)}
    >
      <defs>
        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
          cx="50%"
          cy="50%"
          r="25%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#D9FF3F" />
              <stop offset="100%" stopColor="#80eeb4" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="textMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#revealMask)"
          />
        </mask>
      </defs>
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent stroke-white/5 font-bold text-7xl"
        style={{ opacity: hovered ? 0.7 : 0 }}
      >
        {text}
      </text>
      <motion.text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent stroke-white/20 font-bold text-7xl"
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={{
          strokeDashoffset: 0,
          strokeDasharray: 1000,
        }}
        transition={{
          duration: 4,
          ease: "easeInOut",
        }}
      >
        {text}
      </motion.text>
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke="url(#textGradient)"
        strokeWidth="0.3"
        mask="url(#textMask)"
        className="fill-transparent font-bold text-7xl"
      >
        {text}
      </text>
    </svg>
  );
};

export const FooterBackgroundGradient = () => {
  return (
    <div
      className="absolute inset-0 z-0"
      style={{
        background:
          "radial-gradient(125% 125% at 50% 10%, #080A09 50%, #D9FF3F11 100%)",
      }}
    />
  );
};

export function ModernFooter() {
  return (
    <footer className="bg-black relative overflow-hidden pt-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        {/* Top Row */}
        <div className="mb-16">
          <h2 className="font-galgo text-white text-5xl md:text-7xl font-bold uppercase mb-4">
            MODERN FITNESS CLUB
          </h2>
          <div className="h-[3px] w-[120px] bg-accent shadow-[0_0_10px_rgba(217,255,63,0.5)]" />
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 pb-20 border-b border-white/5">
          {/* Column 1 - Visit Us */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-8">Visit Us</h4>
            <div className="space-y-6 text-white/60 font-sans text-sm leading-relaxed">
              <div className="flex gap-3">
                <MapPin className="text-accent w-4 h-4 shrink-0" />
                <p>1st Floor, Platinum Heights, R.A. Kidwai Road, Wadala West 400031</p>
              </div>
              <div className="flex gap-3">
                <Clock className="text-accent w-4 h-4 shrink-0" />
                <div>
                  <p>Mon – Sat: 5 AM – 11 PM</p>
                  <p>Sunday: 6 AM – 9 PM</p>
                </div>
              </div>
              <a 
                href="https://maps.google.com" 
                target="_blank"
                className="flex items-center gap-2 text-accent font-bold uppercase text-[10px] tracking-widest hover:translate-x-2 transition-transform duration-300"
              >
                Get Directions <Navigation size={12} />
              </a>
            </div>
          </div>

          {/* Column 2 - Programs */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-8">Programs</h4>
            <ul className="space-y-4 text-white/50 font-sans text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">Strength Training</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Cardio & Conditioning</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Personal Training</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Zumba Classes</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Nutrition Counselling</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Group Classes</a></li>
            </ul>
          </div>

          {/* Column 3 - Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-8">Quick Links</h4>
            <ul className="space-y-4 text-white/50 font-sans text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Our Trainers</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Membership Plans</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Free Trial</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 4 - Follow Us */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-8">Follow Us</h4>
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-4 group">
                <Zap className="text-accent w-5 h-5" />
                <span className="text-white/60 text-sm font-sans group-hover:text-white transition-colors">@modernfitnessclub</span>
              </a>
              <a href="#" className="flex items-center gap-4 group">
                <Share2 className="text-accent w-5 h-5" />
                <span className="text-white/60 text-sm font-sans group-hover:text-white transition-colors">Modern Fitness Club</span>
              </a>
              <a href="#" className="flex items-center gap-4 group">
                <MessageSquare className="text-accent w-5 h-5" />
                <span className="text-white/60 text-sm font-sans group-hover:text-white transition-colors">Chat With Us</span>
              </a>
              <a href="#" className="flex items-center gap-4 group">
                <Star className="text-accent w-5 h-5" />
                <span className="text-white/60 text-sm font-sans group-hover:text-white transition-colors">Leave a Review</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-[11px] uppercase tracking-[0.2em] font-sans text-center md:text-left">
            © {new Date().getFullYear()} Modern Fitness Club · Wadala West, Mumbai · All Rights Reserved
          </p>
          <p className="text-white/30 text-[11px] uppercase tracking-[0.2em] font-sans">
            Made with ❤️ in Mumbai
          </p>
        </div>
      </div>

      {/* Large Brand Hover Effect */}
      <div className="lg:flex hidden h-[30rem] -mt-40 -mb-24 opacity-20 hover:opacity-50 transition-opacity duration-1000">
        <TextHoverEffect text="MODERN" className="z-0" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
