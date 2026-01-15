import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button
      onClick={toggleLanguage}
      variant="outline"
      size="icon"
      className="h-10 w-10 relative group overflow-hidden hover:shadow-glow transition-all duration-300"
      title={language === "ru" ? "Switch to English" : "Переключить на русский"}
    >
      <Languages className="h-4 w-4 transition-transform group-hover:scale-110" />
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">
        {language.toUpperCase()}
      </span>
    </Button>
  );
};
