import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { 
  ArrowDownUp, 
  TrendingUp, 
  Copy, 
  Star, 
  History,
  RefreshCw,
  Grid3X3
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { getCurrencyFlag, getCurrencyFlagUrl } from "@/data/currencyFlags";

interface ModernConverterProps {
  fromAmount: string;
  toAmount: string;
  fromCurrency: string;
  toCurrency: string;
  currencies: any[];
  onFromAmountChange: (value: string) => void;
  onToAmountChange: (value: string) => void;
  onFromCurrencyChange: (value: string) => void;
  onToCurrencyChange: (value: string) => void;
  onSwap: () => void;
  onCopy: () => void;
  onSaveToHistory: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
  currentRate?: any;
  loading?: boolean;
  onRefresh?: () => void;
}

export const ModernConverter = ({
  fromAmount,
  toAmount,
  fromCurrency,
  toCurrency,
  currencies,
  onFromAmountChange,
  onToAmountChange,
  onFromCurrencyChange,
  onToCurrencyChange,
  onSwap,
  onCopy,
  onSaveToHistory,
  onToggleFavorite,
  isFavorite,
  currentRate,
  loading,
  onRefresh
}: ModernConverterProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Main Converter Card */}
      <Card className="relative overflow-hidden border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
        
        <CardContent className="relative z-10 p-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - From Currency */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                {getCurrencyFlagUrl(fromCurrency) ? (
                  <img 
                    src={getCurrencyFlagUrl(fromCurrency, 48)} 
                    alt={fromCurrency}
                    className="w-12 h-8 object-cover rounded shadow-md"
                  />
                ) : (
                  <span className="text-4xl">{getCurrencyFlag(fromCurrency)}</span>
                )}
                <div>
                  <h3 className="text-lg font-semibold text-purple-200">Отдаете</h3>
                  <p className="text-sm text-purple-200/60">{fromCurrency}</p>
                </div>
              </div>
              
              <div className="relative">
                <CurrencyInput
                  amount={fromAmount}
                  currency={fromCurrency}
                  currencies={currencies}
                  onAmountChange={onFromAmountChange}
                  onCurrencyChange={onFromCurrencyChange}
                  label=""
                />
                <div className="absolute -top-2 -right-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                </div>
              </div>
            </div>

            {/* Center - Swap Button */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <Button
                  onClick={onSwap}
                  variant="outline"
                  size="lg"
                  className="h-16 w-16 rounded-full border-2 border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400 hover:rotate-180 transition-all duration-500 shadow-lg"
                >
                  <ArrowDownUp className="h-6 w-6" />
                </Button>
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-full blur opacity-30 animate-pulse pointer-events-none" />
              </div>
            </div>

            {/* Right Column - To Currency */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                {getCurrencyFlagUrl(toCurrency) ? (
                  <img 
                    src={getCurrencyFlagUrl(toCurrency, 48)} 
                    alt={toCurrency}
                    className="w-12 h-8 object-cover rounded shadow-md"
                  />
                ) : (
                  <span className="text-4xl">{getCurrencyFlag(toCurrency)}</span>
                )}
                <div>
                  <h3 className="text-lg font-semibold text-purple-200">Получаете</h3>
                  <p className="text-sm text-purple-200/60">{toCurrency}</p>
                </div>
              </div>
              
              <div className="relative">
                <CurrencyInput
                  amount={toAmount}
                  currency={toCurrency}
                  currencies={currencies}
                  onAmountChange={onToAmountChange}
                  onCurrencyChange={onToCurrencyChange}
                  label=""
                />
                <div className="absolute -top-2 -right-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mt-8">
            <Button
              onClick={onCopy}
              variant="outline"
              className="flex-1 border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400 hover:scale-105 transition-all"
            >
              <Copy className="mr-2 h-4 w-4" />
              Копировать сумму
            </Button>
            
            <Button
              onClick={onSaveToHistory}
              variant="outline"
              className="flex-1 border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400 hover:scale-105 transition-all"
            >
              <History className="mr-2 h-4 w-4" />
              Сохранить операцию
            </Button>
            
            <Button
              onClick={onToggleFavorite}
              variant={isFavorite ? "secondary" : "outline"}
              className={cn(
                "border-purple-500/30 hover:scale-105 transition-all",
                isFavorite && "bg-purple-600/30 text-purple-100 border-purple-400"
              )}
            >
              <Star className={cn("mr-2 h-4 w-4", isFavorite && "fill-current")} />
              {isFavorite ? "В избранном" : "Добавить в избранное"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Exchange Rate Card */}
      {currentRate && (
        <Card className="mt-6 border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardContent className="relative z-10 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-purple-600/20 flex items-center justify-center animate-pulse">
                  <TrendingUp className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-purple-200/60">Текущий курс</p>
                  <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
                    1 {fromCurrency} = <AnimatedNumber value={String(currentRate.rate)} className="text-purple-400" /> {toCurrency}
                  </p>
                </div>
              </div>
              
              <Button
                onClick={onRefresh}
                variant="ghost"
                size="icon"
                disabled={loading}
                className="hover:bg-purple-600/20 hover:rotate-180 transition-all duration-500"
              >
                <RefreshCw className={`h-5 w-5 ${loading ? "animate-spin" : ""}`} />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
