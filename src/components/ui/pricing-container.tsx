"use client"
import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, animate } from 'framer-motion'
import { cn } from '@/lib/utils';

export interface PricingPlan {
    name: string;
    monthlyPrice: number;
    yearlyPrice: number;
    features: string[];
    isPopular?: boolean;
    accent: string;
    rotation?: number;
}

interface PricingProps {
    title?: string;
    plans: PricingPlan[];
    className?: string;
}

// Counter Component
const Counter = ({ from, to }: { from: number; to: number }) => {
    const nodeRef = useRef<HTMLSpanElement>(null);
    React.useEffect(() => {
        const node = nodeRef.current;
        if (!node) return;
        const controls = animate(from, to, {
            duration: 0.8,
            onUpdate(value) {
                node.textContent = value.toLocaleString();
            },
        });
        return () => controls.stop();
    }, [from, to]);
    return <span ref={nodeRef} />;
};

// Header Component
const PricingHeader = ({ title }: { title: string }) => (
    <div className="text-center mb-16 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block"
        >
            <span className="font-sans text-accent text-base font-bold tracking-[0.6em] uppercase mb-6 block">
              Membership
            </span>
            <h1 className="font-galgo text-6xl md:text-8xl lg:text-9xl font-bold text-white uppercase leading-none tracking-[0.05em]">
                {title}
            </h1>
            <motion.div
                className="h-1 bg-accent mt-4 rounded-full max-w-[200px] mx-auto"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 }}
            />
        </motion.div>
    </div>
);

// Toggle Component
const PricingToggle = ({ isYearly, onToggle }: { isYearly: boolean; onToggle: () => void }) => (
    <div className="flex justify-center items-center gap-6 mb-16 relative z-10">
        <span className={cn("font-sans font-bold transition-colors uppercase tracking-[0.2em] text-[10px]", !isYearly ? 'text-accent' : 'text-white/30')}>Monthly</span>
        <motion.button
            className="w-14 h-7 flex items-center bg-white/10 rounded-full p-1 border border-white/10"
            onClick={onToggle}
        >
            <motion.div
                className="w-5 h-5 bg-accent rounded-full shadow-[0_0_10px_rgba(217,255,63,0.5)]"
                animate={{ x: isYearly ? 28 : 0 }}
            />
        </motion.button>
        <span className={cn("font-sans font-bold transition-colors uppercase tracking-[0.2em] text-[10px]", isYearly ? 'text-accent' : 'text-white/30')}>Yearly</span>
        {isYearly && (
            <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-accent font-bold text-[9px] uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20"
            >
                Save 20%
            </motion.span>
        )}
    </div>
);

// Pricing Card Component
const PricingCard = ({
    plan,
    isYearly,
    index
}: {
    plan: PricingPlan;
    isYearly: boolean;
    index: number
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { damping: 20, stiffness: 100 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);

    const currentPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
    const previousPrice = !isYearly ? plan.yearlyPrice : plan.monthlyPrice;

    return (
        <motion.div
            ref={cardRef}
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            style={{
                rotateX,
                rotateY,
                perspective: 1000,
            }}
            onMouseMove={(e) => {
                if (!cardRef.current) return;
                const rect = cardRef.current.getBoundingClientRect();
                const centerX = rect.x + rect.width / 2;
                const centerY = rect.y + rect.height / 2;
                mouseX.set((e.clientX - centerX) / rect.width);
                mouseY.set((e.clientY - centerY) / rect.height);
            }}
            onMouseLeave={() => {
                mouseX.set(0);
                mouseY.set(0);
            }}
            className={cn(
                "relative w-full bg-white/5 backdrop-blur-2xl rounded-[40px] p-10 border border-white/10 flex flex-col",
                "transition-all duration-500",
                plan.isPopular ? "border-accent/40 shadow-[0_0_40px_rgba(217,255,63,0.1)] bg-white/[0.08]" : "hover:border-white/20"
            )}
        >
            {/* Plan Name */}
            <div className="mb-8">
                <h3 className="text-3xl font-bold text-white uppercase tracking-tight font-sans mb-2">{plan.name}</h3>
                {plan.isPopular && (
                    <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                      Most Popular
                    </span>
                )}
            </div>

            {/* Price */}
            <div className="mb-10 flex items-baseline gap-1">
                <span className="text-accent text-sm font-bold uppercase self-start mt-2 font-sans">₹</span>
                <span className="text-7xl font-bold text-white tracking-tighter font-sans">
                  <Counter from={previousPrice} to={currentPrice} />
                </span>
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest ml-2 font-sans">
                  /{isYearly ? 'year' : 'month'}
                </span>
            </div>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />

            {/* Features List */}
            <div className="space-y-5 mb-12 flex-grow">
                {plan.features.map((feature, i) => (
                    <div key={feature} className="flex items-start gap-4">
                        <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-2.5 h-2.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-white/70 font-medium text-xs uppercase tracking-tight font-sans leading-relaxed">
                          {feature}
                        </span>
                    </div>
                ))}
            </div>

            {/* CTA Button */}
            <motion.button
                className={cn(
                    "w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 font-sans border border-transparent shadow-2xl",
                    plan.isPopular 
                      ? "bg-accent text-black hover:bg-accent/80 shadow-accent/20" 
                      : "bg-white/5 text-white border-white/10 hover:bg-white/10"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                Start Training Now →
            </motion.button>
            
            {/* Glow effect for popular plan */}
            {plan.isPopular && (
              <div className="absolute inset-0 -z-10 bg-accent/5 blur-[80px] rounded-full pointer-events-none" />
            )}
        </motion.div>
    );
};

// Main Container Component
export const PricingContainer = ({ title = "Pricing Plans", plans, className = "" }: PricingProps) => {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <div className={cn("py-24 md:py-32 relative overflow-hidden", className)}>
            <PricingHeader title={title} />
            <PricingToggle isYearly={isYearly} onToggle={() => setIsYearly(!isYearly)} />

            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 px-6 items-stretch">
                {plans.map((plan, index) => (
                    <PricingCard
                        key={plan.name}
                        plan={plan}
                        isYearly={isYearly}
                        index={index}
                    />
                ))}
            </div>
            
            <div className="mt-20 text-center px-6 relative z-10">
                <p className="text-white/20 text-[10px] uppercase tracking-[0.2em] max-w-2xl mx-auto leading-loose font-sans">
                    All plans include locker access, towel service, and a free orientation session. <br/>
                    Walk in anytime for a tour — no appointment needed. <br/>
                    <span className="text-accent/30 font-bold">📍 2nd Floor, Hubtown Vedant, Sion.</span>
                </p>
            </div>
        </div>
    );
};