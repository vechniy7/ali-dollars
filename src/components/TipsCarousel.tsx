import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useState } from "react";
import { Lightbulb } from "lucide-react";

export const TipsCarousel = () => {
  const { t } = useLanguage();
  const [currentTip, setCurrentTip] = useState(0);
  
  const tips = [t.tipSwap, t.tipKeyboard, t.tipFavorite];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [tips.length]);

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground py-2 px-3 rounded-lg bg-muted/30 overflow-hidden">
      <Lightbulb className="h-3.5 w-3.5 text-accent flex-shrink-0" />
      <div className="relative h-4 flex-1 overflow-hidden">
        {tips.map((tip, index) => (
          <span
            key={index}
            className={`absolute inset-0 transition-all duration-500 ${
              index === currentTip 
                ? "opacity-100 translate-y-0" 
                : "opacity-0 translate-y-4"
            }`}
          >
            {tip}
          </span>
        ))}
      </div>
      <div className="flex gap-1">
        {tips.map((_, index) => (
          <div
            key={index}
            className={`w-1 h-1 rounded-full transition-colors ${
              index === currentTip ? "bg-primary" : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
