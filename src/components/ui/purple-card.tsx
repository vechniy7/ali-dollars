import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface PurpleCardProps {
  children: ReactNode;
  className?: string;
  glowEffect?: boolean;
  padding?: "sm" | "md" | "lg";
}

export const PurpleCard = ({ 
  children, 
  className = "", 
  glowEffect = true,
  padding = "lg"
}: PurpleCardProps) => {
  const paddingClasses = {
    sm: "p-4",
    md: "p-6", 
    lg: "p-6 sm:p-8"
  };

  return (
    <Card className={cn(
      "border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden relative",
      className
    )}>
      {glowEffect && (
        <>
          {/* Glow effect border */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
        </>
      )}
      
      <div className={cn("relative z-10", paddingClasses[padding])}>
        {children}
      </div>
    </Card>
  );
};

export const PurpleCardHeader = ({ 
  children, 
  className = "" 
}: { children: ReactNode; className?: string }) => (
  <CardHeader className={cn("relative z-10", className)}>
    {children}
  </CardHeader>
);

export const PurpleCardContent = ({ 
  children, 
  className = "" 
}: { children: ReactNode; className?: string }) => (
  <CardContent className={cn("relative z-10", className)}>
    {children}
  </CardContent>
);

export const PurpleCardTitle = ({ 
  children, 
  className = "" 
}: { children: ReactNode; className?: string }) => (
  <CardTitle className={cn("text-purple-200", className)}>
    {children}
  </CardTitle>
);

export const PurpleCardDescription = ({ 
  children, 
  className = "" 
}: { children: ReactNode; className?: string }) => (
  <CardDescription className={cn("text-purple-200/70", className)}>
    {children}
  </CardDescription>
);
