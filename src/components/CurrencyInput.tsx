import { Input } from "@/components/ui/input";
import { CurrencySelect } from "./CurrencySelect";
import { Currency } from "@/hooks/useCurrencyConverter";

interface CurrencyInputProps {
  amount: string;
  currency: string;
  currencies: Currency[];
  onAmountChange: (value: string) => void;
  onCurrencyChange: (value: string) => void;
  label: string;
  disabled?: boolean;
}

export const CurrencyInput = ({
  amount,
  currency,
  currencies,
  onAmountChange,
  onCurrencyChange,
  label,
  disabled = false,
}: CurrencyInputProps) => {
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers and decimal point
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      onAmountChange(value);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-purple-200/80">{label}</label>
      <div className="flex gap-3">
        <Input
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={handleAmountChange}
          placeholder="0.00"
          disabled={disabled}
          className="flex-1 h-14 text-2xl font-semibold bg-purple-900/20 border-2 border-purple-500/30 text-purple-100 placeholder-purple-300/50 focus:border-purple-400 focus:ring-purple-400/20 transition-all"
        />
        <CurrencySelect
          currencies={currencies}
          value={currency}
          onValueChange={onCurrencyChange}
          disabled={disabled}
        />
      </div>
    </div>
  );
};
