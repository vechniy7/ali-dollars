import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, TrendingDown, Activity, Users, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsPageProps {
  history: any[];
  favorites: any[];
}

export const StatsPage = ({ history, favorites }: StatsPageProps) => {
  const totalConversions = history.length;
  const favoritePairs = favorites.length;
  const mostUsedCurrency = history.length > 0 ? 
    history.reduce((acc, curr) => {
      acc[curr.fromCurrency] = (acc[curr.fromCurrency] || 0) + 1;
      return acc;
    }, {} as Record<string, number>) : {};

  const topCurrency = Object.entries(mostUsedCurrency).sort(([,a], [,b]) => b - a)[0];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
          Статистика
        </h2>
        <p className="text-lg text-purple-200/70">
          Анализ вашей активности
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardContent className="relative z-10 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-200/60">Всего конвертаций</p>
                <p className="text-2xl font-bold text-purple-200">{totalConversions}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-600/20 flex items-center justify-center">
                <Activity className="h-6 w-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardContent className="relative z-10 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-200/60">Избранных пар</p>
                <p className="text-2xl font-bold text-purple-200">{favoritePairs}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-600/20 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardContent className="relative z-10 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-200/60">Активность</p>
                <p className="text-2xl font-bold text-green-400">Высокая</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-600/20 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardContent className="relative z-10 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-200/60">Популярная валюта</p>
                <p className="text-2xl font-bold text-purple-200">{topCurrency ? topCurrency[0] : 'N/A'}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-600/20 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardHeader className="relative z-10">
            <CardTitle className="text-lg font-semibold text-purple-200 flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Топ валютных пар
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="space-y-3">
              {history.length > 0 ? (
                Object.entries(
                  history.reduce((acc, curr) => {
                    const pair = `${curr.fromCurrency}/${curr.toCurrency}`;
                    acc[pair] = (acc[pair] || 0) + 1;
                    return acc;
                  }, {} as Record<string, number>)
                )
                  .sort(([,a], [,b]) => b - a)
                  .slice(0, 5)
                  .map(([pair, count]) => (
                    <div key={pair} className="flex justify-between items-center p-3 bg-purple-900/20 rounded-lg">
                      <span className="text-purple-200 font-medium">{pair}</span>
                      <span className="text-purple-400">{count} раз</span>
                    </div>
                  ))
              ) : (
                <p className="text-purple-200/50 text-center py-4">Нет данных для анализа</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
          
          <CardHeader className="relative z-10">
            <CardTitle className="text-lg font-semibold text-purple-200 flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Последняя активность
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="space-y-3">
              {history.length > 0 ? (
                history.slice(0, 5).map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-purple-900/20 rounded-lg">
                    <div>
                      <p className="text-purple-200 font-medium">{item.fromAmount} {item.fromCurrency} → {item.toCurrency}</p>
                      <p className="text-xs text-purple-200/50">
                        {item.timestamp instanceof Date && !isNaN(item.timestamp.getTime()) 
                          ? item.timestamp.toLocaleDateString()
                          : new Date().toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-purple-400 font-medium">{item.toAmount} {item.toCurrency}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-purple-200/50 text-center py-4">Нет недавних операций</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
