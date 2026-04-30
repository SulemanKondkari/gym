"use client";

import * as React from "react";
import { cn } from "@/lib/utils"; 

export interface CardItem {
  id: string | number;
  title: string;
  description: string;
  imgSrc: string;
  icon: React.ReactNode;
  linkHref: string;
  level?: "Beginner" | "Intermediate" | "Advanced";
}

interface ExpandingCardsProps extends React.HTMLAttributes<HTMLUListElement> {
  items: CardItem[];
  defaultActiveIndex?: number;
}

export const ExpandingCards = React.forwardRef<
  HTMLUListElement,
  ExpandingCardsProps
>(({ className, items, defaultActiveIndex = 0, ...props }, ref) => {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(
    defaultActiveIndex,
  );
  
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const gridStyle = React.useMemo(() => {
    if (activeIndex === null) return {};
    
    if (isDesktop) {
      const columns = items
        .map((_, index) => (index === activeIndex ? "4fr" : "1fr"))
        .join(" ");
      return { gridTemplateColumns: columns };
    } else {
      const rows = items
        .map((_, index) => (index === activeIndex ? "4fr" : "1fr"))
        .join(" ");
      return { gridTemplateRows: rows };
    }
  }, [activeIndex, items.length, isDesktop]);

  const handleInteraction = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <ul
      className={cn(
        "w-full gap-3",
        "grid",
        "h-[700px] md:h-[600px]",
        "transition-[grid-template-columns,grid-template-rows] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
        className,
      )}
      style={{
        ...gridStyle,
        ...(isDesktop 
          ? { gridTemplateRows: '1fr' }
          : { gridTemplateColumns: '1fr' }
        )
      }}
      ref={ref}
      {...props}
    >
      {items.map((item, index) => (
        <li
          key={item.id}
          className={cn(
            "group relative cursor-pointer overflow-hidden border border-white/5 bg-[#1C1E1D] text-card-foreground shadow-2xl",
            "md:min-w-[100px]",
            "min-h-0 min-w-0 transition-all duration-500",
            activeIndex === index ? "shadow-accent/20" : "hover:border-white/10"
          )}
          onMouseEnter={() => handleInteraction(index)}
          onFocus={() => handleInteraction(index)}
          onClick={() => handleInteraction(index)}
          tabIndex={0}
          data-active={activeIndex === index}
        >
          {/* Top edge glow */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-data-[active=true]:opacity-100 transition-opacity duration-500" />

          <img
            src={item.imgSrc}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-data-[active=true]:scale-105 group-data-[active=true]:grayscale-0 scale-125 grayscale blur-[2px] group-data-[active=true]:blur-0"
          />
          
          {/* Dark Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080A09] via-[#080A09]/40 to-transparent opacity-80 group-data-[active=true]:opacity-60 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-black/40 group-data-[active=true]:opacity-0 transition-opacity duration-500" />

          <article
            className="absolute inset-0 flex flex-col justify-end gap-4 p-6 md:p-8"
          >
            {/* Title for collapsed state */}
            <h3 className="hidden origin-left rotate-90 whitespace-nowrap text-xs font-bold uppercase tracking-[0.3em] text-white/40 transition-all duration-500 ease-out md:block group-data-[active=true]:opacity-0 absolute top-12 left-1/2 -translate-x-1/2">
              {item.title}
            </h3>

            {/* Icon */}
            <div className="text-accent opacity-0 translate-y-4 transition-all duration-500 delay-100 ease-out group-data-[active=true]:opacity-100 group-data-[active=true]:translate-y-0 bg-black/50 w-fit p-3 backdrop-blur-md border border-white/10">
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="text-3xl md:text-4xl font-bold text-white opacity-0 translate-y-4 transition-all duration-500 delay-200 ease-out group-data-[active=true]:opacity-100 group-data-[active=true]:translate-y-0 font-galgo tracking-wider uppercase">
              {item.title}
            </h3>

            {/* Description */}
            <p className="w-full max-w-sm text-sm md:text-base text-gray-400 opacity-0 translate-y-4 transition-all duration-500 delay-300 ease-out group-data-[active=true]:opacity-100 group-data-[active=true]:translate-y-0 font-sans leading-relaxed">
              {item.description}
            </p>

            {/* Learn More */}
            <div className="mt-4 opacity-0 translate-y-4 transition-all duration-500 delay-400 ease-out group-data-[active=true]:opacity-100 group-data-[active=true]:translate-y-0 flex items-center gap-2 group/btn cursor-pointer w-fit">
              <span className="text-accent text-xs font-bold uppercase tracking-widest">Learn More</span>
              <span className="text-accent transition-transform duration-300 group-hover/btn:translate-x-2">→</span>
            </div>

            {/* Level Badge */}
            {item.level && (
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 opacity-0 group-data-[active=true]:opacity-100 transition-opacity duration-500 delay-500">
                <span className="px-3 py-1 border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 backdrop-blur-sm">
                  {item.level}
                </span>
              </div>
            )}
          </article>
        </li>
      ))}
    </ul>
  );
});
ExpandingCards.displayName = "ExpandingCards";
