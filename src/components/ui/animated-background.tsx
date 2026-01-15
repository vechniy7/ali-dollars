import { cn } from "@/lib/utils";
import { ReactNode, useMemo } from "react";

interface AnimatedBackgroundProps {
  children: ReactNode;
  className?: string;
  showParticles?: boolean;
  particleCount?: number;
}

export const AnimatedBackground = ({ 
  children, 
  className = "",
  showParticles = true,
  particleCount = 15
}: AnimatedBackgroundProps) => {
  // Мемоизированные частицы чтобы избежать перерисовки
  const particles = useMemo(() => {
    if (!showParticles) return [];
    return [...Array(particleCount)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${3 + Math.random() * 4}s`
    }));
  }, [showParticles, particleCount]);
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-purple-900/10 pointer-events-none" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
      
      {/* Floating particles */}
      {showParticles && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-1 h-1 bg-purple-400/20 rounded-full animate-float"
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.animationDelay,
                animationDuration: particle.animationDuration
              }}
            />
          ))}
        </div>
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export const FloatingIcon = ({ 
  children, 
  className = "",
  delay = "0s"
}: { 
  children: ReactNode; 
  className?: string;
  delay?: string;
}) => (
  <div 
    className={cn(
      "relative animate-float",
      className
    )}
    style={{ animationDelay: delay }}
  >
    {children}
  </div>
);
