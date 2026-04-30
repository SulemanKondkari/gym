'use client';

import React from 'react';
import { motion } from 'framer-motion';

type MediaButtonProps = {
  label: string;
  mediaUrl: string; // .mp4, .webm, or .gif
  onClick?: () => void;
};

export const MediaButton: React.FC<MediaButtonProps> = ({ label, mediaUrl, onClick }) => {
  const isVideo = /\.(mp4|webm)$/i.test(mediaUrl);

  return (
    <motion.button
      onClick={onClick}
      className="relative overflow-hidden rounded-full px-12 py-6 text-white font-bold text-lg bg-black group shadow-2xl hover:cursor-pointer border-2 border-accent/30 transition-all duration-500"
      whileHover={{ 
        scale: 1.05, 
        borderColor: "rgba(217, 255, 63, 1)", 
        boxShadow: "0 0 50px rgba(217, 255, 63, 0.5), inset 0 0 20px rgba(217, 255, 63, 0.2)" 
      }}
      whileTap={{ scale: 0.95 }}
      initial="rest"
      animate="rest"
    >
      {isVideo ? (
        <motion.video
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          src={mediaUrl}
          muted
          loop
          playsInline
          autoPlay
        />
      ) : (
        <motion.img
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110 group-hover:scale-100"
          src={mediaUrl}
          alt="Background"
        />
      )}

      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity duration-500" />

      {/* Button Text */}
      <span className="relative z-20 font-sans tracking-[0.2em] uppercase text-sm md:text-base">
        {label}
      </span>
      
      {/* Accent Glow */}
      <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/40 rounded-2xl transition-all duration-500 z-30" />
    </motion.button>
  );
};
