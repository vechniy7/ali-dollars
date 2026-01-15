import { useLanguage } from "@/contexts/LanguageContext";
import { getCurrencyFlagUrl } from "@/data/currencyFlags";
import { ArrowRight } from "lucide-react";

interface QuickConvertProps {
  onSelect: (from: string, to: string) => void;
}

const popularPairs = [
  { from: "USD", to: "EUR" },
  { from: "USD", to: "RUB" },
  { from: "EUR", to: "GBP" },
  { from: "USD", to: "CNY" },
  { from: "EUR", to: "RUB" },
  { from: "GBP", to: "USD" },
];

export const QuickConvert = ({ onSelect }: QuickConvertProps) => {
  const { t } = useLanguage();

  return (
    <div className="mb-4">
      <p className="text-xs text-muted-foreground mb-2">
        {t.quickConvert}
      </p>
      <div className="flex flex-wrap gap-2">
        {popularPairs.map((pair, index) => (
          <button
            key={`${pair.from}-${pair.to}`}
            onClick={() => onSelect(pair.from, pair.to)}
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/50 bg-background/50 hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 hover:scale-105 animate-fade-in"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {getCurrencyFlagUrl(pair.from) && (
              <img 
                src={getCurrencyFlagUrl(pair.from, 16)} 
                alt={pair.from}
                className="w-4 h-3 object-cover rounded-sm"
              />
            )}
            <span className="text-xs font-medium">{pair.from}</span>
            <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
            {getCurrencyFlagUrl(pair.to) && (
              <img 
                src={getCurrencyFlagUrl(pair.to, 16)} 
                alt={pair.to}
                className="w-4 h-3 object-cover rounded-sm"
              />
            )}
            <span className="text-xs font-medium">{pair.to}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
