import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History, Trash2, Repeat, Calendar, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface HistoryPageProps {
  history: any[];
  onClearHistory: () => void;
  onRemoveFromHistory: (id: string) => void;
  onRepeatConversion: (item: any) => void;
}

export const HistoryPage = ({ 
  history, 
  onClearHistory, 
  onRemoveFromHistory, 
  onRepeatConversion 
}: HistoryPageProps) => {
  const calculateChange = (item: any) => {
    // Пример расчета изменения (можно улучшить с реальными данными)
    return Math.random() * 10 - 5; // -5% до +5%
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
          История операций
        </h2>
        <p className="text-lg text-purple-200/70">
          Все ваши конвертации в одном месте
        </p>
      </div>

      {/* Summary Card */}
      <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
        
        <CardContent className="relative z-10 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-purple-600/20 flex items-center justify-center">
                <History className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-purple-200/60">Всего операций</p>
                <p className="text-2xl font-bold text-purple-200">{history.length}</p>
              </div>
            </div>
            
            {history.length > 0 && (
              <Button
                onClick={onClearHistory}
                variant="outline"
                className="border-red-500/30 hover:bg-red-500/10 text-red-400 hover:text-red-300"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Очистить историю
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* History List */}
      {history.length > 0 ? (
        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardHeader className="relative z-10">
            <CardTitle className="text-lg font-semibold text-purple-200 flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Список операций
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ScrollArea className="h-[600px]">
              <div className="space-y-3">
                {history.map((item) => {
                  const change = calculateChange(item);
                  const isPositive = change >= 0;
                  
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-lg bg-purple-900/20 hover:bg-purple-900/30 transition-all group border border-purple-500/20"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-purple-200">{item.fromAmount}</span>
                              <span className="text-purple-200/80">{item.fromCurrency}</span>
                            </div>
                            <div className="text-purple-400">→</div>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-purple-200">{item.toAmount}</span>
                              <span className="text-purple-200/80">{item.toCurrency}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3 text-purple-200/50" />
                              <span className="text-purple-200/50">
                                {item.timestamp instanceof Date && !isNaN(item.timestamp.getTime()) 
                                  ? item.timestamp.toLocaleDateString()
                                  : new Date().toLocaleDateString()}
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              {isPositive ? (
                                <TrendingUp className="h-3 w-3 text-green-400" />
                              ) : (
                                <TrendingDown className="h-3 w-3 text-red-400" />
                              )}
                              <span className={cn(
                                "text-xs",
                                isPositive ? "text-green-400" : "text-red-400"
                              )}>
                                {isPositive ? "+" : ""}{change.toFixed(2)}%
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button
                            onClick={() => onRepeatConversion(item)}
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 hover:bg-purple-600/20 text-purple-200"
                          >
                            <Repeat className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => onRemoveFromHistory(item.id)}
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 text-red-400 hover:bg-red-500/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardContent className="relative z-10 p-12">
            <div className="text-center">
              <History className="h-16 w-16 text-purple-200/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-purple-200 mb-2">История пуста</h3>
              <p className="text-purple-200/50">
                Начните конвертировать валюты, чтобы увидеть их здесь
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
