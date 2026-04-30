import React, { useRef, useEffect, useState } from 'react';
import { RippleButton } from "@/components/ui/multi-type-ripple-buttons";
import { cn } from "@/lib/utils";

// --- Internal Helper Components --- //

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="3"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

// --- EXPORTED Building Blocks --- //

export interface PricingCardProps {
  planName: string;
  description: string;
  price: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
  buttonVariant?: 'primary' | 'secondary';
}

export const PricingCard = ({
  planName, description, price, features, buttonText, isPopular = false, buttonVariant = 'primary'
}: PricingCardProps) => {
  const cardClasses = cn(
    "backdrop-blur-[14px] bg-gradient-to-br rounded-[32px] shadow-2xl flex-1 max-w-sm px-8 py-10 flex flex-col transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-4 hover:rotate-1",
    "bg-white/5 border border-white/10",
    isPopular && "scale-105 relative border-accent shadow-[0_0_50px_rgba(217,255,63,0.15)] bg-white/[0.08]"
  );

  const buttonClasses = cn(
    "mt-auto w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all duration-300",
    buttonVariant === 'primary' 
      ? "bg-accent hover:bg-accent/80 text-black shadow-[0_0_20px_rgba(217,255,63,0.3)]" 
      : "bg-white/5 hover:bg-white/10 text-white border border-white/20"
  );

  return (
    <div className={cardClasses}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full bg-accent text-black shadow-[0_0_15px_rgba(217,255,63,0.5)]">
          Most Popular
        </div>
      )}
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-white font-sans uppercase">{planName}</h2>
        <p className="text-sm text-white/50 mt-2 font-sans">{description}</p>
      </div>
      <div className="my-8 flex items-baseline gap-1">
        <span className="text-accent font-sans text-[10px] uppercase font-bold self-start mt-2">₹</span>
        <span className="text-6xl font-bold text-white font-sans">{price}</span>
        <span className="text-sm text-white/40 font-sans tracking-widest uppercase ml-2">/month</span>
      </div>
      
      <div className="w-full mb-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <ul className="flex flex-col gap-4 text-sm text-white/80 mb-10 font-sans">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckIcon className="text-accent w-4 h-4 mt-0.5 shrink-0" /> 
            <span className="leading-tight">{feature}</span>
          </li>
        ))}
      </ul>
      
      <RippleButton className={buttonClasses} variant="hover">{buttonText}</RippleButton>
    </div>
  );
};

interface MembershipPlansProps {
  title: React.ReactNode;
  subtitle: React.ReactNode;
  plans: PricingCardProps[];
}

export const MembershipPlans = ({
  title,
  subtitle,
  plans,
}: MembershipPlansProps) => {
  return (
    <div className="w-full py-24 md:py-32 flex flex-col items-center">
      <div className="w-full max-w-5xl mx-auto text-center mb-20 px-6">
        <span className="font-sans text-accent text-base font-bold tracking-[0.6em] uppercase mb-6 block">
          Membership
        </span>
        <h2 className="font-galgo text-white text-6xl md:text-8xl lg:text-9xl font-bold uppercase leading-none tracking-[0.05em] mb-8">
          {title}
        </h2>
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-sans leading-relaxed">
          {subtitle}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-8 justify-center items-stretch w-full max-w-7xl px-6">
        {plans.map((plan) => <PricingCard key={plan.planName} {...plan} />)}
      </div>
      
      <div className="mt-20 text-center px-6">
        <p className="text-white/30 text-[11px] uppercase tracking-[0.2em] max-w-2xl mx-auto leading-loose">
          All plans include locker access, towel service, and a free orientation session. <br/>
          Walk in anytime for a tour — no appointment needed. <br/>
          <span className="text-accent/50">📍 2nd Floor, Hubtown Vedant, Sion.</span>
        </p>
      </div>
    </div>
  );
};
