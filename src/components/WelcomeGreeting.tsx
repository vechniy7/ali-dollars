import { useLanguage } from "@/contexts/LanguageContext";
import { Sun, Moon, Sunrise, Sunset, Sparkles, Shield, Zap } from "lucide-react";
import { useEffect, useState } from "react";

interface WelcomeGreetingProps {
  userName?: string;
  currencyCount?: number;
}

export const WelcomeGreeting = ({ userName, currencyCount = 160 }: WelcomeGreetingProps) => {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return { text: t.goodMorning, icon: Sunrise };
    if (hour >= 12 && hour < 17) return { text: t.goodAfternoon, icon: Sun };
    if (hour >= 17 && hour < 22) return { text: t.goodEvening, icon: Sunset };
    return { text: t.goodNight, icon: Moon };
  };

  const { text: greeting, icon: GreetingIcon } = getGreeting();

  if (!mounted) return null;

  return (
    <div className="mb-6 animate-fade-in">
      {/* Greeting */}
      <div className="flex items-center gap-3 mb-4">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center animate-float">
          <GreetingIcon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            {greeting}{userName ? `, ${userName}` : ""}! 👋
          </h2>
          <p className="text-sm text-muted-foreground">{t.subtitle}</p>
        </div>
      </div>

      {/* Stats badges */}
      <div className="flex flex-wrap gap-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <Sparkles className="h-3 w-3" />
          <span>{currencyCount}+ {t.currenciesAvailable}</span>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-medium animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <Zap className="h-3 w-3" />
          <span>{t.liveRates}</span>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <Shield className="h-3 w-3" />
          <span>{t.secureConversion}</span>
        </div>
      </div>
    </div>
  );
};
