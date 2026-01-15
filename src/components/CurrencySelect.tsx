import { useState } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { Currency } from "@/hooks/useCurrencyConverter";
import { Button } from "@/components/ui/button";
import { getCurrencyFlag, getCurrencyFlagUrl } from "@/data/currencyFlags";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface CurrencySelectProps {
  currencies: Currency[];
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
}

export const CurrencySelect = ({
  currencies,
  value,
  onValueChange,
  disabled = false,
}: CurrencySelectProps) => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const selectedCurrency = currencies.find((c) => c.code === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className="w-[180px] h-14 justify-between bg-purple-900/20 border-2 border-purple-500/30 text-purple-100 font-medium hover:border-purple-400 hover:bg-purple-600/20 transition-all"
        >
          <span className="flex items-center gap-2">
            {getCurrencyFlagUrl(value) ? (
              <img 
                src={getCurrencyFlagUrl(value, 24)} 
                alt={value}
                className="w-6 h-4 object-cover rounded shadow-sm"
              />
            ) : (
              <span className="text-xl">{getCurrencyFlag(value)}</span>
            )}
            <span className="font-semibold">{value}</span>
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[280px] p-0 bg-purple-900/90 border-purple-500/30 backdrop-blur-xl" align="end">
        <Command>
          <div className="flex items-center border-b border-purple-500/20 px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-purple-300/50" />
            <CommandInput
              placeholder={t.searchCurrency}
              className="h-11 text-purple-100 placeholder-purple-300/50"
            />
          </div>
          <CommandList>
            <CommandEmpty className="text-purple-200/50">{t.currencyNotFound}</CommandEmpty>
            <CommandGroup className="max-h-[300px] overflow-auto">
              {currencies.map((currency) => (
                <CommandItem
                  key={currency.code}
                  value={`${currency.code} ${currency.name}`}
                  onSelect={() => {
                    onValueChange(currency.code);
                    setOpen(false);
                  }}
                  className="cursor-pointer"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === currency.code ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {getCurrencyFlagUrl(currency.code) ? (
                    <img 
                      src={getCurrencyFlagUrl(currency.code, 24)} 
                      alt={currency.code}
                      className="w-6 h-4 object-cover rounded shadow-sm mr-2"
                    />
                  ) : (
                    <span className="text-lg mr-2">{getCurrencyFlag(currency.code)}</span>
                  )}
                  <div className="flex flex-col items-start">
                    <span className="font-semibold text-purple-200">{currency.code}</span>
                    <span className="text-xs text-purple-200/50">
                      {currency.name}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
