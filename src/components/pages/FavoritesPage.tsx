import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Star, Trash2, TrendingUp, Heart, ArrowRight } from "lucide-react";
import { getCurrencyFlag, getCurrencyFlagUrl } from "@/data/currencyFlags";
import { cn } from "@/lib/utils";

interface FavoritesPageProps {
  favorites: any[];
  onRemoveFavorite: (id: string) => void;
  onSelectFavorite: (fav: any) => void;
}

export const FavoritesPage = ({ 
  favorites, 
  onRemoveFavorite, 
  onSelectFavorite 
}: FavoritesPageProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
          Избранные пары
        </h2>
        <p className="text-lg text-purple-200/70">
          Ваши любимые валютные пары для быстрого доступа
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
                <Heart className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-purple-200/60">Сохранено пар</p>
                <p className="text-2xl font-bold text-purple-200">{favorites.length}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-green-400">Активно</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Favorites List */}
      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
            
            <CardHeader className="relative z-10">
              <CardTitle className="text-lg font-semibold text-purple-200 flex items-center gap-2">
                <Star className="h-5 w-5 fill-current text-purple-400" />
                Список избранных
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {favorites.map((fav) => (
                    <div
                      key={fav.id}
                      onClick={() => onSelectFavorite(fav)}
                      className="p-4 rounded-lg bg-purple-900/20 hover:bg-purple-900/30 transition-all cursor-pointer group border border-purple-500/20"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {/* From Currency */}
                          <div className="flex items-center gap-2">
                            {getCurrencyFlagUrl(fav.from) ? (
                              <img 
                                src={getCurrencyFlagUrl(fav.from, 32)} 
                                alt={fav.from}
                                className="w-8 h-6 object-cover rounded shadow-sm"
                              />
                            ) : (
                              <span className="text-2xl">{getCurrencyFlag(fav.from)}</span>
                            )}
                            <div>
                              <p className="font-bold text-purple-200">{fav.from}</p>
                              <p className="text-xs text-purple-200/50">Отдаете</p>
                            </div>
                          </div>
                          
                          {/* Arrow */}
                          <ArrowRight className="h-5 w-5 text-purple-400" />
                          
                          {/* To Currency */}
                          <div className="flex items-center gap-2">
                            <div>
                              <p className="font-bold text-purple-200">{fav.to}</p>
                              <p className="text-xs text-purple-200/50">Получаете</p>
                            </div>
                            {getCurrencyFlagUrl(fav.to) ? (
                              <img 
                                src={getCurrencyFlagUrl(fav.to, 32)} 
                                alt={fav.to}
                                className="w-8 h-6 object-cover rounded shadow-sm"
                              />
                            ) : (
                              <span className="text-2xl">{getCurrencyFlag(fav.to)}</span>
                            )}
                          </div>
                        </div>
                        
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveFavorite(fav.id);
                          }}
                          variant="ghost"
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
            
            <CardHeader className="relative z-10">
              <CardTitle className="text-lg font-semibold text-purple-200 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Быстрые действия
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-3">
                <Button
                  className="w-full justify-start gap-3 h-12 border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400"
                  variant="outline"
                >
                  <Star className="h-5 w-5" />
                  Добавить новую пару
                </Button>
                
                <Button
                  className="w-full justify-start gap-3 h-12 border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400"
                  variant="outline"
                >
                  <TrendingUp className="h-5 w-5" />
                  Показать графики
                </Button>
                
                <Button
                  className="w-full justify-start gap-3 h-12 border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400"
                  variant="outline"
                >
                  <Heart className="h-5 w-5" />
                  Экспорт избранного
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Popular Pairs */}
          <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
            
            <CardHeader className="relative z-10">
              <CardTitle className="text-lg font-semibold text-purple-200 flex items-center gap-2">
                <Star className="h-5 w-5" />
                Популярные пары
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-2">
                {['USD/EUR', 'USD/RUB', 'EUR/GBP', 'USD/CNY'].map((pair) => (
                  <Button
                    key={pair}
                    className="w-full justify-start h-10 border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400"
                    variant="outline"
                  >
                    {pair}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardContent className="relative z-10 p-12">
            <div className="text-center">
              <Star className="h-16 w-16 text-purple-200/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-purple-200 mb-2">Нет избранных пар</h3>
              <p className="text-purple-200/50 mb-6">
                Добавьте валютные пары в избранное для быстрого доступа
              </p>
              <Button className="border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400">
                <Star className="h-4 w-4 mr-2" />
                Добавить первую пару
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
