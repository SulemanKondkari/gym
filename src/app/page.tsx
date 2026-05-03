"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import dynamic from 'next/dynamic';
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CountUp from "@/components/CountUp";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";
import { ImageComparison } from "@/components/ui/image-comparison-slider";
import { MediaButton } from "@/components/ui/media-button";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { PricingContainer, PricingPlan } from "@/components/ui/pricing-container";
import { ModernFooter } from "@/components/ui/hover-footer";
import { AnimatedNavFramer } from "@/components/ui/navigation-menu";

const AdvancedMap = dynamic(
  () => import("@/components/ui/interactive-map"),
  { 
    ssr: false,
    loading: () => <div className="h-full w-full bg-white/5 animate-pulse rounded-3xl" />
  }
);
import { 
  Dumbbell, Activity, UserCheck, Music, Apple, Users2, Zap, Brain, Flame, Star,
  Phone, Mail, MessageSquare, Clock, MapPin, Navigation, Info, CheckCircle
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const programs: CardItem[] = [
  {
    id: "strength",
    title: "Strength Training",
    description: "Heavy iron. Real results. Our strength zone is where serious lifters and complete beginners are equally welcome.",
    imgSrc: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    icon: <Dumbbell size={28} />,
    linkHref: "#",
    level: "Intermediate"
  },
  {
    id: "cardio",
    title: "Cardio & Conditioning",
    description: "12 modern treadmills. Cycling stations. Air bikes. Your heart rate has a new home.",
    imgSrc: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=1200&auto=format&fit=crop",
    icon: <Activity size={28} />,
    linkHref: "#",
    level: "Beginner"
  },
  {
    id: "pt",
    title: "Personal Training",
    description: "One trainer. One goal. Yours. Our certified personal trainers design programs around your life, not the other way around.",
    imgSrc: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
    icon: <UserCheck size={28} />,
    linkHref: "#",
    level: "Advanced"
  },
  {
    id: "zumba",
    title: "Zumba & Dance",
    description: "For those who think working out has to be serious — it doesn't. Move. Sweat. Smile. Repeat.",
    imgSrc: "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?q=80&w=1200&auto=format&fit=crop",
    icon: <Music size={28} />,
    linkHref: "#",
    level: "Beginner"
  },
  {
    id: "nutrition",
    title: "Nutrition Coaching",
    description: "The gym gets you 40% of the way there. Your diet gets you the rest. Let our nutrition experts map your fuel plan.",
    imgSrc: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop",
    icon: <Apple size={28} />,
    linkHref: "#",
    level: "Intermediate"
  },
  {
    id: "group",
    title: "Group Classes",
    description: "Train with your tribe. Our group sessions run 6 days a week — morning, afternoon, and evening batches.",
    imgSrc: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop",
    icon: <Users2 size={28} />,
    linkHref: "#",
    level: "Intermediate"
  }
];

const trainers = [
  {
    name: "Marc Steele",
    specialty: "Strength & Conditioning",
    cert: "ACE Certified Personal Trainer",
    bio: "Believes every person has a champion inside them. Has trained 200+ members to hit personal records.",
    exp: "8 YRS",
    image: "/trainer-1.png"
  },
  {
    name: "Elena Rodriguez",
    specialty: "Cardio & HIIT",
    cert: "ISSA Certified Specialist",
    bio: "Her energy is contagious. Her HIIT classes have a 0% dropout rate — because nobody wants to miss the next one.",
    exp: "5 YRS",
    image: "/trainer-2.png"
  },
  {
    name: "Maya Chen",
    specialty: "Zumba & Dance Fitness",
    cert: "Licensed Zumba Instructor",
    bio: "Turned 50 reluctant members into Zumba addicts. Dance your way fit.",
    exp: "4 YRS",
    image: "/trainer-3.png"
  }
];

const membershipPlans: PricingPlan[] = [
  { 
    name: 'STARTER', 
    monthlyPrice: 999, 
    yearlyPrice: 9990,
    features: [
      'Full gym access',
      'Locker facility',
      '1 complimentary training',
      'Group classes (2/week)',
      'No joining fee'
    ], 
    accent: 'bg-white',
  },
  { 
    name: 'TRANSFORMATION', 
    monthlyPrice: 1799, 
    yearlyPrice: 17990,
    features: [
      'Unlimited group classes',
      '4 personal training/month',
      'Nutrition consultation',
      'Guest pass (1/month)',
      'Priority booking'
    ], 
    isPopular: true, 
    accent: 'bg-accent',
  },
  { 
    name: 'ELITE', 
    monthlyPrice: 2999, 
    yearlyPrice: 29990,
    features: [
      'Unlimited personal training',
      'Weekly nutrition check-ins',
      'Body composition analysis',
      'Dedicated trainer',
      'Priority enrollment'
    ], 
    accent: 'bg-white',
  },
];

const FreeTrialForm = () => {
  const [result, setResult] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const onSubmit = async (event: any) => {
    event.preventDefault();
    setStatus("submitting");
    const formData = new FormData(event.target);

    formData.append("access_key", "b327d454-6b1c-454f-a566-026795250418");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setStatus("success");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(217,255,63,0.5)]"
        >
          <CheckCircle className="text-black w-12 h-12" />
        </motion.div>
        <h2 className="font-galgo text-white text-5xl md:text-7xl font-bold uppercase mb-4">
          Welcome to <span className="text-accent">New Life!</span>
        </h2>
        <p className="text-white/60 text-lg md:text-xl font-sans max-w-md mx-auto leading-relaxed">
          We'll WhatsApp you within 2 hours to confirm your slot. See you on the gym floor.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-16">
        <h2 className="font-galgo text-white text-6xl md:text-[8rem] font-bold uppercase leading-[0.85] tracking-[0.05em] mb-8">
          ONE FREE SESSION.<br/>
          NO <span className="text-accent">EXCUSES.</span><br/>
          NO COMMITMENT.
        </h2>
        <p className="text-white/70 text-lg md:text-2xl font-serif italic max-w-2xl mx-auto leading-relaxed">
          "Come in. Try the equipment. Meet a trainer. See what your new life feels like."
        </p>
      </div>

      <form onSubmit={onSubmit} className="max-w-xl mx-auto space-y-6">
        <div className="relative group">
          <input 
            type="text" 
            name="name" 
            required 
            placeholder="What should we call you?"
            className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/20 focus:border-accent focus:outline-none transition-all duration-300 font-sans font-bold"
          />
        </div>

        <div className="relative group">
          <input 
            type="tel" 
            name="phone" 
            required 
            placeholder="Your WhatsApp number"
            className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/20 focus:border-accent focus:outline-none transition-all duration-300 font-sans font-bold"
          />
        </div>

        <div className="relative group">
          <input 
            type="email" 
            name="email" 
            required 
            placeholder="Your best email (for the trial pass)"
            className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/20 focus:border-accent focus:outline-none transition-all duration-300 font-sans font-bold"
          />
        </div>

        <div className="relative group">
          <select 
            name="goal" 
            required
            defaultValue=""
            className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 py-5 text-white appearance-none focus:border-accent focus:outline-none transition-all duration-300 font-sans font-bold"
          >
            <option value="" disabled className="bg-black">Your Fitness Goal</option>
            <option value="Weight Loss" className="bg-black">Weight Loss</option>
            <option value="Muscle Gain" className="bg-black">Muscle Gain</option>
            <option value="Endurance" className="bg-black">Endurance</option>
            <option value="General Fitness" className="bg-black">General Fitness</option>
            <option value="Just Exploring" className="bg-black">Just Exploring</option>
          </select>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg className="w-4 h-4 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <motion.button
          disabled={status === "submitting"}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-accent text-black py-6 rounded-2xl font-galgo font-bold text-2xl uppercase tracking-[0.1em] hover:bg-white transition-all duration-300 shadow-[0_0_30px_rgba(217,255,63,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? "CLAIMING..." : "CLAIM MY FREE SESSION"}
        </motion.button>

        <div className="text-center">
          <p className="text-white/30 text-[11px] uppercase tracking-[0.2em] font-sans">
            By submitting, you agree to be contacted via WhatsApp/SMS. <br/>
            We never spam. We only sweat.
          </p>
        </div>

        {status === "error" && (
          <p className="text-red-500 font-sans text-xs mt-4 uppercase tracking-widest font-bold">
            {result || "Something went wrong. Please try again."}
          </p>
        )}
      </form>
    </div>
  );
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const subCopyRef = useRef<HTMLDivElement>(null);
  const motivationRef = useRef<HTMLDivElement>(null);
  const titleLeftRef = useRef<HTMLDivElement>(null);
  const titleRightRef = useRef<HTMLDivElement>(null);
  
  const typographySectionRef = useRef<HTMLDivElement>(null);
  const featureSectionRef = useRef<HTMLDivElement>(null);
  const featureImageRef = useRef<HTMLImageElement>(null);
  const parallaxSectionRef = useRef<HTMLDivElement>(null);
  const parallaxImageRef = useRef<HTMLImageElement>(null);
  
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  const [timeStr, setTimeStr] = useState("");

  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const totalFrames = useRef(240);

  // Live Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
      setTimeStr(`${timeStr} — SOME OF OUR MEMBERS ARE ALREADY HERE.`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const image = framesRef.current[index];

    if (!ctx || !image || !image.complete) return;

    const { width, height } = canvas;
    const dpr = window.devicePixelRatio || 1;
    
    const cssWidth = width / dpr;
    const cssHeight = height / dpr;

    const imgAspect = image.width / image.height;
    const canvasAspect = cssWidth / cssHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasAspect > imgAspect) {
      drawWidth = width;
      drawHeight = width / imgAspect;
      offsetX = 0;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawHeight = height;
      drawWidth = height * imgAspect;
      offsetX = (width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  const updateOverlays = useCallback((fraction: number) => {
    if (subCopyRef.current) {
      let subCopyOpacity = 0;
      if (fraction > 0.35 && fraction < 0.65) {
        subCopyOpacity = Math.min((fraction - 0.35) * 10, 1);
      } else if (fraction >= 0.65 && fraction < 0.8) {
        subCopyOpacity = Math.max(1 - (fraction - 0.65) * 10, 0);
      }
      subCopyRef.current.style.opacity = subCopyOpacity.toString();
      subCopyRef.current.style.transform = `translateY(${(1 - subCopyOpacity) * 20}px)`;
    }

    if (motivationRef.current) {
      let motOpacity = 0;
      if (fraction > 0.12 && fraction < 0.38) {
        motOpacity = Math.min((fraction - 0.12) * 8, 1);
      } else if (fraction >= 0.38 && fraction < 0.5) {
        motOpacity = Math.max(1 - (fraction - 0.38) * 8, 0);
      }
      motivationRef.current.style.opacity = motOpacity.toString();
      motivationRef.current.style.transform = `translateY(${(1 - motOpacity) * 10}px)`;
    }

    if (titleLeftRef.current) {
      const titleOpacity = fraction > 0.65 ? Math.min((fraction - 0.65) * 5, 1) : 0;
      titleLeftRef.current.style.opacity = titleOpacity.toString();
      titleLeftRef.current.style.transform = `translateY(${(1 - titleOpacity) * 40}px)`;
    }

    if (titleRightRef.current) {
      const rightOpacity = fraction > 0.70 ? Math.min((fraction - 0.70) * 5, 1) : 0;
      titleRightRef.current.style.opacity = rightOpacity.toString();
      titleRightRef.current.style.transform = `translateY(${(1 - rightOpacity) * 40}px)`;
    }
  }, []);

  const loadSequence = useCallback(async (mobile: boolean) => {
    setIsLoaded(false);
    setLoadingProgress(0);
    
    const count = 151;
    const prefix = mobile ? "/portrait" : "/landscape";
    
    totalFrames.current = count;
    framesRef.current = [];
    
    let loadedCount = 0;
    
    const promises = Array.from({ length: count }, (_, i) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        const num = (i + 1).toString().padStart(3, "0");
        img.src = `${prefix}/ezgif-frame-${num}.jpg`;
        
        const onLoadFinish = () => {
          framesRef.current[i] = img;
          loadedCount++;
          setLoadingProgress(Math.floor((loadedCount / count) * 100));
          resolve();
        };

        img.onload = onLoadFinish;
        img.onerror = onLoadFinish;
      });
    });
    
    await Promise.all(promises);
    
    if (canvasRef.current) {
      const dpr = window.devicePixelRatio || 1;
      canvasRef.current.width = window.innerWidth * dpr;
      canvasRef.current.height = window.innerHeight * dpr;
    }
    
    currentFrameRef.current = 0;
    requestAnimationFrame(() => {
      drawFrame(0);
      updateOverlays(0);
    });
    
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsLoaded(true);
  }, [drawFrame, updateOverlays]);

  const initializedRef = useRef(false);

  useEffect(() => {
    const checkDeviceAndResize = () => {
      const mobile = window.innerWidth < 768;
      
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        if (isLoaded) {
          drawFrame(currentFrameRef.current);
        }
      }

      if (!initializedRef.current || mobile !== isMobile) {
        initializedRef.current = true;
        setIsMobile(mobile);
        loadSequence(mobile);
      }
    };
    
    checkDeviceAndResize();
    
    let timeoutId: NodeJS.Timeout;
    const handleResizeCheck = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkDeviceAndResize, 200);
    };
    
    window.addEventListener('resize', handleResizeCheck);
    return () => window.removeEventListener('resize', handleResizeCheck);
  }, [isMobile, loadSequence, isLoaded, drawFrame]);

  // Scroll handler for Cinematic
  useEffect(() => {
    if (!isLoaded) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!containerRef.current) return;
          
          const scrollTop = window.scrollY;
          const sectionHeight = containerRef.current.offsetHeight;
          const scrollFraction = Math.max(0, Math.min(1, scrollTop / (sectionHeight - window.innerHeight)));
          
          const frameIndex = Math.floor(scrollFraction * (totalFrames.current - 1));
          
          if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            drawFrame(frameIndex);
          }
          
          updateOverlays(scrollFraction);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoaded, drawFrame, updateOverlays]);

  // Mouse Parallax
  useEffect(() => {
    if (isMobile || !isLoaded) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      
      gsap.to(canvasRef.current, {
        x,
        y,
        duration: 0.8,
        ease: "power2.out"
      });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile, isLoaded]);

  // New Sections Animations
  useEffect(() => {
    if (!isLoaded) return;

    // Feature Panel Reveal
    gsap.fromTo(".feature-item", 
      { opacity: 0, x: -30 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: featureSectionRef.current,
          start: "top 70%",
        }
      }
    );

    // Image Parallax
    gsap.fromTo(featureImageRef.current,
      { y: 50 },
      {
        y: -50,
        scrollTrigger: {
          trigger: featureSectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );

    // Stats Border Animation
    gsap.utils.toArray<HTMLElement>(".volt-border").forEach((border) => {
      gsap.to(border, {
        height: "100%",
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: border,
          start: "top 90%",
        }
      });
    });

    // Sion Parallax Animation
    if (parallaxSectionRef.current && parallaxImageRef.current) {
      gsap.fromTo(parallaxImageRef.current,
        { yPercent: -15 },
        {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: parallaxSectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [isLoaded]);

  const features = [
    { title: "Nutrition Guidance", icon: "🍏" },
    { title: "Expert Trainers", icon: "💪" },
    { title: "Progress Tracking", icon: "📊" },
    { title: "Premium Membership", icon: "💎" },
    { title: "Community Support", icon: "🤝" },
    { title: "Next-Level Fitness Spaces", icon: "🚀" }
  ];

  return (
    <div className="bg-black">
      
      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000000] text-white flex-col">
          <div className="font-galgo text-5xl md:text-7xl text-accent mb-6 tracking-widest text-center">
            MODERN FITNESS
          </div>
          <div className="w-64 h-1 bg-gray-800 rounded overflow-hidden">
            <div 
              className="h-full bg-accent transition-all duration-100" 
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
          <div className="mt-4 text-xs tracking-[0.3em] text-gray-500 font-sans">
            LOADING EXPERIENCE {loadingProgress}%
          </div>
        </div>
      )}

      <AnimatedNavFramer />

      {/* SECTION 1: SCROLLYTELLING HERO */}
      <section ref={containerRef} className="relative w-full h-[500vh]">
        <h1 className="sr-only">Best Gym in Wadala | Modern Fitness Club Mumbai</h1>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          
          {/* Ticker Bar */}
          <div className="absolute top-0 left-0 w-full h-[40px] bg-[#000000]/95 backdrop-blur-md border-b border-white/10 z-50 flex items-center overflow-hidden pointer-events-auto">
            <div className="flex whitespace-nowrap animate-ticker font-sans text-xs font-bold text-accent tracking-[0.1em] uppercase py-2">
              <div className="flex items-center gap-16 px-8">
                <span>🏋️ BEST GYM IN WADALA · 5 AM TO 11 PM — BECAUSE YOUR SCHEDULE DOESN'T REST</span>
                <span>⚡ NEW BATCH STARTING MAY 2026 — LIMITED SLOTS AVAILABLE IN WADALA</span>
                <span>📍 NEAR WADALA STATION, HUBTOWN VEDANT — WALK-INS WELCOME</span>
                <span>✅ FREE FIRST SESSION IN WADALA — NO COMMITMENT · NO PRESSURE · JUST RESULTS</span>
                <span>🔥 PERSONAL TRAINING · CARDIO · STRENGTH · ZUMBA · NUTRITION COUNSELLING</span>
              </div>
              <div className="flex items-center gap-16 px-8">
                <span>🏋️ OPEN 7 DAYS A WEEK · 5 AM TO 11 PM — BECAUSE YOUR SCHEDULE DOESN'T REST</span>
                <span>⚡ NEW BATCH STARTING MAY 2026 — LIMITED SLOTS AVAILABLE</span>
                <span>📍 1ST FLOOR, PLATINUM HEIGHTS, R.A. KIDWAI ROAD, WADALA WEST — WALK-INS WELCOME</span>
                <span>✅ FREE FIRST SESSION — NO COMMITMENT · NO PRESSURE · JUST RESULTS</span>
                <span>🔥 PERSONAL TRAINING · CARDIO · STRENGTH · ZUMBA · NUTRITION COUNSELLING</span>
              </div>
            </div>
          </div>

          <canvas 
            ref={canvasRef} 
            className="absolute inset-0 w-full h-full scale-[1.05]" 
            style={{ objectFit: 'cover' }} 
          />
          
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

          <div 
            ref={motivationRef}
            className="absolute inset-0 flex flex-col justify-center items-center md:items-start px-8 md:px-24 opacity-0 pointer-events-none z-20 font-galgo text-center md:text-left"
          >
            <div className="text-white text-6xl md:text-9xl lg:text-[11rem] font-bold tracking-wide leading-[0.8] mb-1">
              OUTWORK
            </div>
            <div className="text-accent text-6xl md:text-9xl lg:text-[11rem] font-bold tracking-wide leading-[0.8] ml-0 md:ml-12">
              YOUR YESTERDAY.
            </div>
          </div>

          <div className="absolute top-12 right-6 text-xs md:text-sm tracking-[0.2em] font-medium text-white/80 mix-blend-difference font-galgo">
            {timeStr}
          </div>

          <div className="absolute bottom-8 left-6 text-xs tracking-[0.2em] text-white/60 uppercase flex flex-col gap-1 font-galgo mix-blend-difference">
            <span>EST. 2018</span>
            <span>WADALA, MUMBAI</span>
          </div>

          <div 
            ref={subCopyRef}
            className="absolute top-[45%] left-0 w-full flex justify-center items-center px-4 opacity-0 transition-opacity duration-100 ease-out z-20 font-galgo"
            style={{ transform: "translateY(20px)" }}
          >
            <p className="text-2xl md:text-5xl text-gray-400 font-medium text-center max-w-4xl tracking-widest uppercase">
              Modern Fitness Club is a leading gym in Wadala, Mumbai, offering modern equipment, expert trainers, and personalized fitness programs.
            </p>
          </div>

          <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center md:justify-between px-8 md:px-24 pt-32 md:pt-0 pointer-events-none font-galgo z-30 text-center md:text-left">
            <div 
              ref={titleLeftRef}
              className="text-white text-[6.5rem] md:text-[14rem] lg:text-[16rem] font-bold tracking-wide leading-[0.8] opacity-0 drop-shadow-2xl"
              style={{ transform: "translateY(40px)" }}
            >
              YOUR<br/>NEW LIFE
            </div>
            <div 
              ref={titleRightRef}
              className="text-accent text-[6.5rem] md:text-[14rem] lg:text-[16rem] font-bold tracking-wide leading-[0.8] text-center md:text-right opacity-0 drop-shadow-2xl mt-12 md:mt-48"
              style={{ transform: "translateY(40px)" }}
            >
              STARTS<br/>HERE
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full h-16 md:h-24 opacity-60 overflow-hidden mix-blend-screen z-20">
            <svg 
              className="w-[200%] h-full stroke-accent fill-none animate-[pulseLine_3s_linear_infinite]" 
              preserveAspectRatio="none" 
              viewBox="0 0 1000 100"
            >
              <path 
                d="M0,50 L100,50 L110,20 L120,80 L130,50 L250,50 L260,20 L270,80 L280,50 L400,50 L410,20 L420,80 L430,50 L550,50 L560,20 L570,80 L580,50 L700,50 L710,20 L720,80 L730,50 L850,50 L860,20 L870,80 L880,50 L1000,50" 
                strokeWidth="2" 
              />
            </svg>
          </div>
        </div>
      </section>

      {/* SECTION 2: INSPIRED TYPOGRAPHY */}
      <section 
        ref={typographySectionRef}
        className="min-h-screen flex flex-col items-center justify-center bg-black px-6 py-24 z-40 relative overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute top-0 left-0 w-full h-[50vh] md:h-full z-0 overflow-hidden">
          <img 
            src="/gym-bg.jpg" 
            alt="Best gym in Wadala Mumbai with modern equipment" 
            className="w-full h-full object-cover opacity-60 md:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <div className="text-center z-10 w-full px-6 mt-[20vh] md:mt-0">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-galgo text-white text-6xl md:text-7xl font-light tracking-[0.5em] md:tracking-[0.3em] uppercase mb-4 md:mb-2"
          >
            Inspired to
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-galgo text-gradient-neon text-[14vw] md:text-[10rem] lg:text-[12rem] font-bold tracking-[0.1em] md:tracking-tight leading-[0.8] md:leading-[0.9] uppercase"
          >
            Inspire Your<br/>Best Self
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 md:mt-12 text-white/70 font-sans text-xl md:text-xl font-bold uppercase tracking-[0.3em] md:tracking-[0.5em] leading-relaxed max-w-4xl mx-auto"
          >
            Why Choose Our Gym in Wadala? A premium fitness destination engineered for those who demand excellence in every rep.
          </motion.p>
        </div>
      </section>

      {/* SECTION 3: FEATURE PANEL */}
      <section 
        ref={featureSectionRef}
        className="min-h-screen bg-black px-4 md:px-12 py-24 z-40 relative"
      >
        <div className="glass-panel overflow-hidden flex flex-col md:flex-row items-center min-h-[85vh] relative">
          
          {/* Left Content */}
          <div className="w-full md:w-1/2 p-12 md:p-20 z-10">
            <h4 className="font-sans text-accent text-sm font-bold tracking-[0.3em] uppercase mb-12">
              Experience Excellence
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {features.map((feature, i) => (
                <div key={i} className="feature-item flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center text-2xl feature-icon-glow">
                    <span className="opacity-80 grayscale brightness-200">{feature.icon}</span>
                  </div>
                  <div>
                    <h5 className="text-white font-sans text-xl font-bold tracking-wider uppercase mb-2">{feature.title}</h5>
                    <div className="w-8 h-[1px] bg-accent/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2 h-[500px] md:h-full relative flex items-end justify-end">
            <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-transparent to-transparent z-10 pointer-events-none" />
            <img 
              ref={featureImageRef}
              src="/hero-bodybuilder.png" 
              alt="Elite Performance"
              className="h-full w-full object-cover object-center md:scale-110"
            />
          </div>

        </div>
      </section>

      {/* SECTION 9: THE STATS STRIP */}
      <section className="stats-strip py-16 md:py-24 z-40 relative px-6 md:px-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-8">
          
          <div className="stat-col">
            <div className="volt-border" />
            <div className="stat-number text-5xl md:text-7xl font-bold mb-2">
              <CountUp to={500} duration={1.4} />+
            </div>
            <div className="stat-label text-sm md:text-base">Active Members</div>
          </div>

          <div className="stat-col">
            <div className="volt-border" />
            <div className="stat-number text-5xl md:text-7xl font-bold mb-2">
              <CountUp to={8} duration={1.4} />
            </div>
            <div className="stat-label text-sm md:text-base">Expert Trainers</div>
          </div>

          <div className="stat-col">
            <div className="volt-border" />
            <div className="stat-number text-5xl md:text-7xl font-bold mb-2">
              <CountUp to={15} duration={1.4} />+
            </div>
            <div className="stat-label text-sm md:text-base">Programs Offered</div>
          </div>

          <div className="stat-col">
            <div className="volt-border" />
            <div className="stat-number text-5xl md:text-7xl font-bold mb-2">
              <CountUp to={6} duration={1.4} />
            </div>
            <div className="stat-label text-sm md:text-base">Years of Excellence (Est. 2018)</div>
          </div>

        </div>
      </section>

      {/* SECTION 10: PROGRAMS SHOWCASE */}
      <section id="programs" className="bg-black py-24 md:py-32 z-40 relative px-6 md:px-24">
        <div className="mb-20 md:mb-24">
          <h2 className="font-galgo text-white text-6xl md:text-9xl font-bold tracking-[0.05em] uppercase leading-[0.8] mb-8">
            Choose Your <span className="text-accent">Path</span>
          </h2>
          <p className="font-sans text-gray-500 text-base md:text-lg tracking-[0.35em] uppercase max-w-3xl leading-relaxed">
            From elite strength training to high-energy group sessions, we have the environment for your transformation.
          </p>
        </div>
        
        <ExpandingCards items={programs} defaultActiveIndex={0} />
      </section>

      {/* SECTION 11: THE TRANSFORMATION SPLIT */}
      <section className="min-h-screen bg-black flex flex-col md:flex-row overflow-hidden z-40 relative">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center bg-[#050505]">
          <div className="max-w-2xl">
            <span className="font-sans text-accent text-sm font-bold tracking-[0.5em] uppercase mb-10 block">
              The Modern Method
            </span>
            
            <h2 className="font-galgo text-white text-7xl md:text-9xl font-bold leading-[0.85] uppercase mb-12">
              This is not<br/>
              A Diet.<br/>
              <span className="text-gray-600">It's a</span><br/>
              Decision.
            </h2>
            
            <p className="font-sans text-white/80 text-lg md:text-xl leading-relaxed mb-16 max-w-xl">
              Modern Fitness Club exists for people who are done making excuses. We provide the space, the equipment, the expertise, and the community. You provide the 1 hour. Every. Single. Day.
            </p>
            
            <div className="flex flex-col gap-10 border-t border-white/10 pt-12">
              <div className="flex items-center gap-8 group">
                <div className="w-14 h-14 flex items-center justify-center border border-white/10 text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300">
                  <Zap size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-base mb-1">Train Hard</h4>
                  <p className="text-gray-500 text-sm uppercase tracking-wider">Equipment built for serious training</p>
                </div>
              </div>

              <div className="flex items-center gap-8 group">
                <div className="w-14 h-14 flex items-center justify-center border border-white/10 text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300">
                  <Brain size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-base mb-1">Train Smart</h4>
                  <p className="text-gray-500 text-sm uppercase tracking-wider">Certified expert guidance</p>
                </div>
              </div>

              <div className="flex items-center gap-8 group">
                <div className="w-14 h-14 flex items-center justify-center border border-white/10 text-accent group-hover:bg-accent group-hover:text-black transition-all duration-300">
                  <Flame size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-base mb-1">Train Consistently</h4>
                  <p className="text-gray-500 text-sm uppercase tracking-wider">Community that keeps you coming back</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Slider */}
        <div className="w-full md:w-1/2 h-[60vh] md:h-screen relative">
          <ImageComparison 
            beforeImage="/before.png" 
            afterImage="/after.png" 
          />
        </div>
      </section>

      {/* SECTION 12: TRAINERS SECTION */}
      <section className="bg-black py-24 md:py-32 z-40 relative px-6 md:px-24 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/trainers-bg.jpg" 
            alt="Trainers Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <div className="relative z-10 mb-24 text-center w-full">
          <span className="font-sans text-accent text-base font-bold tracking-[0.6em] uppercase mb-6 block">
            Your Coaches
          </span>
          <h2 className="font-galgo text-white text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-[0.05em] leading-none">
            Meet the people who will <span className="text-accent">Change your life.</span>
          </h2>
        </div>

        {/* Trainers Carousel */}
        <div className="relative z-10 flex md:justify-center gap-8 overflow-x-auto pb-12 no-scrollbar snap-x">
          {trainers.map((trainer, i) => (
            <div 
              key={i}
              className="flex-shrink-0 w-[300px] md:w-[360px] h-[400px] md:h-[480px] group relative bg-[#080A09] rounded-[32px] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-4 hover:rotate-2 snap-center shadow-2xl shadow-black/50 hover:shadow-[0_0_40px_rgba(217,255,63,0.15)]"
            >
              {/* Image */}
              <img 
                src={trainer.image} 
                alt={trainer.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Experience Badge */}
              <div className="absolute top-6 right-6 z-20">
                <span className="bg-accent text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                  {trainer.exp}
                </span>
              </div>

              {/* Bottom Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A09] via-transparent to-transparent opacity-90 z-10" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-8 z-20 transition-transform duration-500 group-hover:-translate-y-2">
                <span className="font-sans text-accent text-[10px] font-bold tracking-[0.2em] uppercase mb-2 block opacity-80">
                  {trainer.specialty}
                </span>
                <h3 className="font-galgo text-white text-3xl md:text-4xl font-bold uppercase mb-4 transition-all duration-300 group-hover:text-accent group-hover:drop-shadow-[0_0_10px_rgba(217,255,63,0.5)]">
                  {trainer.name}
                </h3>
                
                {/* Certification & Bio (Reveals on hover) */}
                <div className="max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                   <p className="text-white/60 text-[10px] uppercase tracking-widest mb-4 font-bold">
                    {trainer.cert}
                  </p>
                  <p className="text-gray-400 text-sm italic leading-relaxed">
                    "{trainer.bio}"
                  </p>
                </div>
              </div>

              {/* Top Edge Glow (Visible on hover) */}
              <div className="absolute top-0 left-0 w-full h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 13: PARALLAX ATMOSPHERE */}
      <section 
        ref={parallaxSectionRef}
        className="h-screen w-full relative overflow-hidden z-40"
      >
        <img 
          ref={parallaxImageRef}
          src="/sion-dawn.png" 
          alt="Sion Dawn"
          className="absolute inset-0 w-full h-[140%] object-cover"
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 z-10" />

        {/* Content Container */}
        <div className="absolute inset-0 z-20 flex flex-col md:flex-row items-center md:items-end justify-center md:justify-between px-6 md:px-24 pb-12 md:pb-24 text-center md:text-left">
          
          {/* Headline + Subtext */}
          <div className="max-w-4xl flex flex-col items-center md:items-start">
            <h2 className="font-galgo text-gradient-neon text-6xl md:text-8xl lg:text-[10rem] font-bold leading-[0.85] uppercase mb-6 md:mb-8 tracking-[0.05em]">
              Wadala's Gym.<br/>
              Mumbai's Pride.
            </h2>
            <p className="font-serif italic text-white/75 text-lg md:text-2xl lg:text-3xl max-w-2xl leading-relaxed mb-12 md:mb-0">
              "Every morning, before the trains fill and the city roars, our doors are open. Conveniently located near Wadala Station, we serve members from Wadala East and West."
            </p>
          </div>

          {/* Button */}
          <div className="mt-8 md:mt-0">
            <MediaButton 
              label="📍 MEET OUR TRAINERS IN WADALA"
              mediaUrl="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExN2l1ZXd6Z21qbXhwbGNwZGZwNWlpdHlmMWhkNHR1N3d1eWpreHd6aiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ul1omlrGG6kpO/giphy.gif"
              onClick={() => window.open("https://www.google.com/maps/dir/?api=1&destination=2nd+Floor+Commercial+Hubtown+Vedant+Nirmal+Nagar+Kokri+Agar+Sion+Mumbai+Maharashtra+400037", "_blank")}
            />
          </div>
        </div>
      </section>

      {/* SECTION 14: TESTIMONIALS */}
      <section id="testimonials" className="bg-[#080A09] py-24 md:py-32 z-40 relative px-6 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/testimonials-bg.jpg" 
            alt="Transformation Results at Modern Fitness" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <div className="relative z-10 text-center mb-24">
          <span className="font-sans text-accent text-base font-bold tracking-[0.6em] uppercase mb-6 block">
            Real Mumbai. Real Results.
          </span>
          <h2 className="font-galgo text-white text-6xl md:text-8xl lg:text-9xl font-bold uppercase leading-none tracking-[0.05em]">
            What our <span className="text-gradient-neon">members say.</span>
          </h2>
        </div>

        <div className="relative z-10">
          <StaggerTestimonials />
        </div>

        {/* Google Reviews Badge */}
        <div className="relative z-10 flex justify-center mt-12">
          <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-6 backdrop-blur-sm">
            <div className="flex flex-col">
              <span className="text-white font-bold text-xl leading-none">4.9 ⭐</span>
              <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest mt-2">on Google</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-white font-bold text-xl leading-none">200+</span>
              <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest mt-2">Reviews</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-accent font-bold text-xs uppercase tracking-widest">Verified Members</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: MEMBERSHIP PLANS */}
      <section id="plans" className="bg-black z-40 relative overflow-hidden border-t border-white/5">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/plans-bg.jpg" 
            alt="Plans Background" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <div className="relative z-10">
          <PricingContainer 
            title="MEMBERSHIP PLANS"
            plans={membershipPlans}
            className="bg-transparent"
          />
        </div>
      </section>

      {/* SECTION 16: ATMOSPHERE BREAK */}
      <section className="h-screen w-full relative overflow-hidden z-40 bg-black">
        {/* Cinematic Image Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/atmosphere-bg.png" 
            alt="Gym Atmosphere" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80" />

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-white/60 text-xs md:text-sm font-bold tracking-[0.8em] uppercase mb-12"
          >
            THE SPACE THAT CHANGES YOU
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-galgo text-white text-6xl md:text-[9rem] leading-[0.8] font-black uppercase tracking-[0.1em]"
          >
            WHERE<br/>
            MUMBAI<br/>
            GETS<br/>
            STRONGER.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-16"
          >
            <motion.button
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 0px rgba(217,255,63,0)",
                  "0 0 25px rgba(217,255,63,0.4)",
                  "0 0 0px rgba(217,255,63,0)"
                ]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut"
              }}
              className="bg-accent text-black px-10 py-5 rounded-full font-black uppercase tracking-[0.2em] text-sm hover:bg-white transition-colors duration-300"
            >
              Book Your Free Session
            </motion.button>
          </motion.div>
        </div>

        {/* Corner Watermark */}
        <div className="absolute bottom-10 right-10 z-10">
          <span className="font-sans text-white/40 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em]">
            📍 WADALA, MUMBAI
          </span>
        </div>
      </section>

      {/* SECTION 17: THE LOCATION & VISIT US */}
      <section id="location" className="bg-[#080A09] py-24 md:py-32 z-40 relative px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
          
          {/* Left: Interactive Map */}
          <div className="lg:w-1/2 h-[400px] lg:h-auto min-h-[500px]">
            <AdvancedMap className="h-full w-full" />
          </div>

          {/* Right: Practical Info */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <span className="font-sans text-accent text-xs md:text-sm font-bold tracking-[0.6em] uppercase mb-4 block">
              FIND US
            </span>
            <h2 className="font-galgo text-white text-6xl md:text-8xl font-bold uppercase leading-none tracking-[0.05em] mb-12">
              Best Gym in <span className="text-gradient-neon">Wadala West</span>.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {/* Location Card */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="text-accent w-5 h-5" />
                  <span className="text-white font-bold uppercase text-xs tracking-widest">Our Space</span>
                </div>
                <p className="text-white/60 text-sm leading-relaxed font-sans">
                  Modern Fitness Club<br/>
                  1st Floor, Platinum Heights<br/>
                  R.A. Kidwai Road, Wadala West<br/>
                  Mumbai, 400031
                </p>
              </div>

              {/* Hours Card */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="text-accent w-5 h-5" />
                  <span className="text-white font-bold uppercase text-xs tracking-widest">Opening Hours</span>
                </div>
                <div className="space-y-1 text-white/60 text-sm font-sans">
                  <p>Mon – Sat: 5 AM – 11 PM</p>
                  <p>Sunday: 6 AM – 9 PM</p>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors md:col-span-2">
                <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
                  <div className="flex items-center gap-4">
                    <Phone className="text-accent w-5 h-5" />
                    <span className="text-white/80 font-bold font-sans text-sm">+91 91361 43210</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="text-accent w-5 h-5" />
                    <span className="text-white/80 font-bold font-sans text-sm">hello@modernfitness.in</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <MessageSquare className="text-accent w-5 h-5" />
                    <span className="text-white/80 font-bold font-sans text-sm">WhatsApp Chat</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <div className="flex items-start gap-4 p-5 bg-accent/5 border border-accent/20 rounded-2xl">
                <Info className="text-accent w-5 h-5 shrink-0 mt-1" />
                <p className="text-white/70 text-sm font-sans leading-relaxed">
                  "Located near Wadala Station, serving Wadala West and surroundings. We are one of the top-rated gyms in Wadala Mumbai. Find us on the 1st floor of Platinum Heights."
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('https://maps.google.com/?q=Modern+Fitness+Club+Platinum+Heights+Wadala+West', '_blank')}
                className="bg-accent text-black px-10 py-5 rounded-full font-black uppercase tracking-[0.2em] text-sm flex items-center gap-3 shadow-[0_0_20px_rgba(217,255,63,0.3)]"
              >
                <Navigation size={18} />
                Get Directions
              </motion.button>

              <div className="text-left">
                <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] leading-relaxed font-sans">
                  2 mins from Wadala Station · Near Hubtown Vedant<br/>
                  Easily accessible from Wadala East and Wadala West
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 18: FREE TRIAL CAPTURE */}
      <section className="bg-black py-24 md:py-32 z-40 relative px-6 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/trial-bg.png" 
            alt="Personal training at Modern Fitness Club Wadala" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        {/* Heartbeat Background Gradient */}
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.4, 0.1],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute inset-0 z-1 bg-[radial-gradient(circle_at_center,_#D9FF3F20_0%,_transparent_70%)]"
        />

        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <FreeTrialForm />
        </div>
      </section>

      {/* SECTION 19: THE FINAL MANIFESTO */}
      <section id="join" className="min-h-screen w-full bg-[#080A09] relative flex flex-col items-center justify-center overflow-hidden z-40 px-6 py-32">
        {/* Cinematic GIF Background */}
        <div className="absolute inset-0 z-0">
          {/* Desktop Single GIF */}
          <img 
            src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExY2x2cmx4Z3FteWc3dDg2aDBrbnZsdDlscjBia2Eyd2xkZG5tbXp5ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/h5C2kiESzaypGjXtTY/giphy.gif" 
            alt="Manifesto Background" 
            className="hidden md:block w-full h-full object-cover opacity-20 grayscale mix-blend-screen"
          />
          
          {/* Mobile 3-Tier GIF Stack */}
          <div className="md:hidden flex flex-col h-full w-full opacity-40 grayscale mix-blend-screen overflow-hidden">
            <img 
              src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3amF0NG8xY2x3b2l5c2NkbWhqaTF2djRmMmJrOGp2NjdxaGNid3VndyZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/l8RFEcT5LrdEwlIvkU/giphy.gif" 
              className="w-full h-1/3 object-cover border-b border-white/10" 
              alt="Gym Action 1"
            />
            <img 
              src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExY2x2cmx4Z3FteWc3dDg2aDBrbnZsdDlscjBia2Eyd2xkZG5tbXp5ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/h5C2kiESzaypGjXtTY/giphy.gif" 
              className="w-full h-1/3 object-cover border-b border-white/10" 
              alt="Gym Action 2"
            />
            <img 
              src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3amF0NG8xY2x3b2l5c2NkbWhqaTF2djRmMmJrOGp2NjdxaGNid3VndyZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/EhrOeJZDgdREHTJxcQ/giphy.gif" 
              className="w-full h-1/3 object-cover" 
              alt="Gym Action 3"
            />
          </div>
        </div>

        {/* Heartbeat Glow */}
        <motion.div 
          animate={{ 
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute inset-0 z-1 bg-[radial-gradient(circle_at_center,_#D9FF3F15_0%,_transparent_60%)]"
        />

        <div className="relative z-10 text-center max-w-5xl w-full">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-white/60 text-xs md:text-sm font-bold tracking-[0.6em] uppercase mb-12 block"
          >
            Membership Plans at Our Wadala Gym
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-galgo text-white text-6xl md:text-[10rem] leading-[0.8] font-black uppercase tracking-[0.05em] mb-16"
          >
            STOP<br/>
            WAITING.<br/>
            START<br/>
            LIVING.
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-accent font-sans text-sm md:text-base font-black uppercase tracking-[0.4em] mb-20"
          >
            YOUR NEW LIFE IS ONE DECISION AWAY.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="pb-10"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(217,255,63,0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent text-black h-20 md:h-[90px] px-16 md:px-24 rounded-full font-galgo font-bold text-4xl md:text-5xl uppercase tracking-[0.1em] shadow-[0_0_30px_rgba(217,255,63,0.3)] transition-all duration-300"
            >
              JOIN TODAY
            </motion.button>
          </motion.div>
        </div>
      </section>

      <ModernFooter />

    </div>
  );
}
