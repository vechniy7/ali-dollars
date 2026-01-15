import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  History, 
  Star, 
  Trash2, 
  Repeat,
  TrendingUp,
  BarChart3
} from "lucide-react";
import { getCurrencyFlag, getCurrencyFlagUrl } from "@/data/currencyFlags";
import { cn } from "@/lib/utils";

interface SidebarContentProps {
  history: any[];
  favorites: any[];
  onClearHistory: () => void;
  onRemoveFromHistory: (id: string) => void;
  onRepeatConversion: (item: any) => void;
  onRemoveFavorite: (id: string) => void;
  onSelectFavorite: (fav: any) => void;
  showHistory: boolean;
  onToggleHistory: () => void;
}

export const SidebarContent = ({
  history,
  favorites,
  onClearHistory,
  onRemoveFromHistory,
  onRepeatConversion,
  onRemoveFavorite,
  onSelectFavorite,
  showHistory,
  onToggleHistory
}: SidebarContentProps) => {
  return (
    <div className="space-y-4">
      {/* Quick Stats */}
      <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm text-purple-200 flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Аналитика
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-purple-200/60">Обмены</span>
            <span className="text-sm font-semibold text-purple-200">{history.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-purple-200/60">Сохраненные пары</span>
            <span className="text-sm font-semibold text-purple-200">{favorites.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-purple-200/60">Активность</span>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-green-400">Активно</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Favorites */}
      {favorites.length > 0 && (
        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-purple-200 flex items-center gap-2">
              <Star className="h-4 w-4 fill-current text-purple-400" />
              Сохраненные пары
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-48">
              <div className="space-y-2">
                {favorites.map((fav) => (
                  <div
                    key={fav.id}
                    onClick={() => onSelectFavorite(fav)}
                    className="p-3 rounded-lg bg-purple-900/20 hover:bg-purple-900/30 transition-all cursor-pointer group border border-purple-500/20"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getCurrencyFlagUrl(fav.from) ? (
                          <img 
                            src={getCurrencyFlagUrl(fav.from, 24)} 
                            alt={fav.from}
                            className="w-6 h-4 object-cover rounded shadow-sm"
                          />
                        ) : (
                          <span className="text-sm">{getCurrencyFlag(fav.from)}</span>
                        )}
                        <span className="text-sm font-semibold text-purple-200">
                          {fav.from} → {fav.to}
                        </span>
                        {getCurrencyFlagUrl(fav.to) ? (
                          <img 
                            src={getCurrencyFlagUrl(fav.to, 24)} 
                            alt={fav.to}
                            className="w-6 h-4 object-cover rounded shadow-sm"
                          />
                        ) : (
                          <span className="text-sm">{getCurrencyFlag(fav.to)}</span>
                        )}
                      </div>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveFavorite(fav.id);
                        }}
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {/* History */}
      <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm text-purple-200 flex items-center gap-2">
              <History className="h-4 w-4" />
              Операции
            </CardTitle>
            {history.length > 0 && (
              <Button
                onClick={onClearHistory}
                variant="ghost"
                size="sm"
                className="text-red-400 hover:bg-red-500/10 h-6 px-2"
              >
                Очистить всё
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {history.length > 0 ? (
            <ScrollArea className="h-64">
              <div className="space-y-2">
                {history.slice(0, 10).map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-lg bg-purple-900/20 hover:bg-purple-900/30 transition-all group border border-purple-500/20"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-purple-200">
                          {item.fromAmount} {item.fromCurrency} = {item.toAmount} {item.toCurrency}
                        </p>
                        <p className="text-xs text-purple-200/50">
                          {item.timestamp instanceof Date && !isNaN(item.timestamp.getTime()) 
                            ? item.timestamp.toLocaleDateString()
                            : new Date().toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          onClick={() => onRepeatConversion(item)}
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 opacity-0 group-hover:opacity-100 hover:bg-purple-600/20 text-purple-200"
                        >
                          <Repeat className="h-3 w-3" />
                        </Button>
                        <Button
                          onClick={() => onRemoveFromHistory(item.id)}
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 opacity-0 group-hover:opacity-100 text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="text-center py-8">
              <History className="h-8 w-8 text-purple-200/30 mx-auto mb-2" />
              <p className="text-sm text-purple-200/50">Нет операций</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
