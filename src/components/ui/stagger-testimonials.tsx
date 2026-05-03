"use client"

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  {
    tempId: 0,
    testimonial: "One of the best gyms in Wadala. Best place to start your fitness journey. I am very happy to be a Modern Fitness Club member.",
    by: "Ankit Yadav",
    info: "Member since 2022",
    stars: 5,
    imgSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 1,
    testimonial: "I've tried three other gyms in Sion. Nothing comes close to the equipment quality and the trainer attention at Modern Fitness. Best decision I made in 2024.",
    by: "Priya M.",
    info: "Sion Resident",
    stars: 5,
    imgSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 2,
    testimonial: "The Zumba classes here are absolutely incredible. I lost 8 kg in 3 months and actually enjoyed every session. This gym changed my life.",
    by: "Rahul D.",
    info: "Wadala Resident",
    stars: 5,
    imgSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 3,
    testimonial: "As someone who was terrified of gyms, Modern Fitness made me feel welcome from Day 1. The trainers are patient, knowledgeable, and genuinely care.",
    by: "Sneha K.",
    info: "Matunga Resident",
    stars: 5,
    imgSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 4,
    testimonial: "I've been a member for 2 years. The cleanliness, the equipment maintenance, the trainer quality — all consistently excellent. 100% recommend.",
    by: "Vikram P.",
    info: "Sion Resident",
    stars: 5,
    imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 5,
    testimonial: "My whole family joined after I showed them my 6-month results. Modern Fitness isn't just a gym — it's a community.",
    by: "Aisha R.",
    info: "Chembur Resident",
    stars: 5,
    imgSrc: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

interface TestimonialCardProps {
  position: number;
  testimonial: typeof testimonials[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  position, 
  testimonial, 
  handleMove, 
  cardSize 
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer p-10 transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
        isCenter 
          ? "z-10 bg-accent text-black scale-105 shadow-[0_20px_50px_rgba(200,255,0,0.3)]" 
          : "z-0 bg-[#1C1E1D] text-white opacity-40 hover:opacity-70 scale-90"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(40px 0%, 100% 0%, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0% 100%, 0% 40px)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.4) * position}px)
          translateY(${isCenter ? -30 : position % 2 ? 20 : -20}px)
          rotate(${isCenter ? 0 : position % 2 ? 4 : -4}deg)
        `,
      }}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={testimonial.imgSrc}
            alt={testimonial.by}
            className={cn(
              "h-14 w-14 rounded-full object-cover border-2",
              isCenter ? "border-black" : "border-accent"
            )}
          />
          <div>
            <h4 className="font-bold text-lg leading-tight">{testimonial.by}</h4>
            <p className={cn(
              "text-xs uppercase tracking-widest",
              isCenter ? "text-black/60" : "text-white/60"
            )}>
              {testimonial.info}
            </p>
          </div>
        </div>

        <div className="flex gap-1 mb-6">
          {[...Array(testimonial.stars)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" className={isCenter ? "text-black" : "text-accent"} />
          ))}
        </div>

        <h3 className={cn(
          "text-lg md:text-xl font-medium leading-relaxed italic",
          isCenter ? "text-black" : "text-white"
        )}>
          "{testimonial.testimonial}"
        </h3>

        <div className="mt-auto pt-4 flex justify-between items-center opacity-30 text-[10px] uppercase font-bold tracking-widest">
          <span>Verified Member</span>
          <span>Modern Fitness</span>
        </div>
      </div>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(400);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 768px)");
      setCardSize(matches ? 400 : 300);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div className="relative w-full h-[600px] md:h-[700px] flex flex-col justify-center overflow-hidden">
      <div className="relative w-full h-full">
        {testimonialsList.map((testimonial, index) => {
          const position = index - Math.floor(testimonialsList.length / 2);
          return (
            <TestimonialCard
              key={testimonial.tempId}
              testimonial={testimonial}
              handleMove={handleMove}
              position={position}
              cardSize={cardSize}
            />
          );
        })}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20">
        <button
          onClick={() => handleMove(-1)}
          className="group flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/10 bg-black/50 backdrop-blur-md text-white transition-all hover:bg-accent hover:text-black hover:border-accent"
        >
          <ChevronLeft className="transition-transform group-hover:-translate-x-1" />
        </button>
        
        <div className="bg-white/10 h-[2px] w-24 relative overflow-hidden rounded-full">
           <div className="absolute inset-0 bg-accent w-1/3 animate-pulse" />
        </div>

        <button
          onClick={() => handleMove(1)}
          className="group flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/10 bg-black/50 backdrop-blur-md text-white transition-all hover:bg-accent hover:text-black hover:border-accent"
        >
          <ChevronRight className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
