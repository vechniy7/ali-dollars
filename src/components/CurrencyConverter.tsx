import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { useCurrencyConverter } from "@/hooks/useCurrencyConverter";
import { useConversionHistory } from "@/hooks/useConversionHistory";
import { useFavorites } from "@/hooks/useFavorites";
import { useLanguage } from "@/contexts/LanguageContext";
import { ModernLayout } from "@/components/ui/modern-layout";
import { ModernConverter } from "@/components/ui/modern-converter";
import { SidebarContent } from "@/components/ui/sidebar-content";
import { StatsPage } from "@/components/pages/StatsPage";
import { HistoryPage } from "@/components/pages/HistoryPage";
import { FavoritesPage } from "@/components/pages/FavoritesPage";
import { SettingsPage } from "@/components/pages/SettingsPage";
import { CurrencyChart } from "./CurrencyChart";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { WelcomeGreeting } from "./WelcomeGreeting";
import { QuickConvert } from "./QuickConvert";
import { TipsCarousel } from "./TipsCarousel";
import { getCurrencyFlag, getCurrencyFlagUrl } from "@/data/currencyFlags";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowDownUp,
  RefreshCw,
  TrendingUp,
  Copy,
  Star,
  History,
  Trash2,
  Check,
  LogOut,
  BarChart3,
  Grid3X3
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface CurrencyConverterProps {
  user: User;
}

export const CurrencyConverter = ({ user }: CurrencyConverterProps) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [fromAmount, setFromAmount] = useState("100");
  const [toAmount, setToAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [copied, setCopied] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const { t, language } = useLanguage();
  const { currencies, loading, error, lastUpdate, convert, refresh } = useCurrencyConverter(language);
  const { history, addToHistory, clearHistory, removeFromHistory } = useConversionHistory();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();

  // Мемоизированные частицы чтобы избежать перерисовки
  const particles = useMemo(() => {
    return [...Array(15)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${3 + Math.random() * 4}s`
    }));
  }, []);

  useEffect(() => {
    if (fromAmount && fromCurrency && toCurrency) {
      const result = convert(fromAmount, fromCurrency, toCurrency);
      if (result) {
        setToAmount(result.toAmount);
      }
    }
  }, [fromAmount, fromCurrency, toCurrency, convert]);

  useEffect(() => {
    if (error) {
      toast({
        title: t.error,
        description: error,
        variant: "destructive",
      });
    }
  }, [error, toast, t]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setFromAmount(toAmount);
  };

  const handleRefresh = () => {
    refresh();
    toast({
      title: t.updated,
      description: t.ratesUpdated,
    });
  };

  const handleCopy = () => {
    const text = `${fromAmount} ${fromCurrency} = ${toAmount} ${toCurrency}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: t.copied,
      description: t.resultCopied,
    });
  };

  const handleSaveToHistory = () => {
    if (fromAmount && toAmount && fromCurrency && toCurrency) {
      const result = convert(fromAmount, fromCurrency, toCurrency);
      if (result) {
        addToHistory({
          fromAmount,
          toAmount,
          fromCurrency,
          toCurrency,
          rate: parseFloat(String(result.rate).replace(',', '.')),
          timestamp: new Date(),
        });
        setShowHistory(true);
        toast({
          title: t.saved,
          description: t.addedToHistory,
        });
      }
    }
  };

  const handleToggleFavorite = () => {
    if (isFavorite(fromCurrency, toCurrency)) {
      removeFavorite(`${fromCurrency}-${toCurrency}`);
      toast({
        title: t.removed,
        description: t.removedFromFavorites,
      });
    } else {
      addFavorite(fromCurrency, toCurrency);
      toast({
        title: t.added,
        description: t.addedToFavorites,
      });
    }
  };

  const handleQuickSelect = (from: string, to: string) => {
    setFromCurrency(from);
    setToCurrency(to);
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast({
        title: t.signedOut,
        description: t.goodbye,
      });
    } catch (error: any) {
      toast({
        title: t.error,
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const currentRate = convert("1", fromCurrency, toCurrency);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'stats':
        return <StatsPage history={history} favorites={favorites} />;
      case 'history':
        return (
          <HistoryPage
            history={history}
            onClearHistory={clearHistory}
            onRemoveFromHistory={removeFromHistory}
            onRepeatConversion={(item) => {
              setFromAmount(item.fromAmount);
              setFromCurrency(item.fromCurrency);
              setToCurrency(item.toCurrency);
            }}
          />
        );
      case 'favorites':
        return (
          <FavoritesPage
            favorites={favorites}
            onRemoveFavorite={removeFavorite}
            onSelectFavorite={(fav) => {
              setFromCurrency(fav.from);
              setToCurrency(fav.to);
              setCurrentPage('home');
            }}
          />
        );
      case 'settings':
        return <SettingsPage user={user} onSignOut={handleSignOut} />;
      default:
        return (
          <div className="space-y-8">
            {/* Welcome Section */}
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
                Ali-Dollars
              </h1>
              <p className="text-lg text-purple-200/70">
                Мгновенный обмен валют по выгодным курсам
              </p>
            </div>

            {/* Quick Convert Section */}
            <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
              
              <div className="relative z-10 p-6">
                <h3 className="text-lg font-semibold text-purple-200 mb-4 flex items-center gap-2">
                  <Grid3X3 className="h-5 w-5" />
                  Быстрый обмен
                </h3>
                <QuickConvert onSelect={handleQuickSelect} />
              </div>
            </Card>

            {/* Main Converter */}
            <ModernConverter
              fromAmount={fromAmount}
              toAmount={toAmount}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              currencies={currencies}
              onFromAmountChange={setFromAmount}
              onToAmountChange={setToAmount}
              onFromCurrencyChange={setFromCurrency}
              onToCurrencyChange={setToCurrency}
              onSwap={handleSwap}
              onCopy={handleCopy}
              onSaveToHistory={handleSaveToHistory}
              onToggleFavorite={handleToggleFavorite}
              isFavorite={isFavorite(fromCurrency, toCurrency)}
              currentRate={currentRate}
              loading={loading}
              onRefresh={handleRefresh}
            />

            {/* Chart Section */}
            <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
              
              <div className="relative z-10 p-6">
                <h3 className="text-lg font-semibold text-purple-200 mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Динамика курсов
                </h3>
                <CurrencyChart fromCurrency={fromCurrency} toCurrency={toCurrency} />
              </div>
            </Card>

            {/* Tips Section */}
            <TipsCarousel />
          </div>
        );
    }
  };

  if (loading && currencies.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4 animate-fade-in">
          <RefreshCw className="w-12 h-12 mx-auto text-primary animate-spin animate-glow-pulse" />
          <p className="text-lg text-muted-foreground animate-pulse">{t.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <ModernLayout 
      user={user}
      onSignOut={handleSignOut}
      currentPage={currentPage}
      onPageChange={setCurrentPage}
      sidebarContent={
        currentPage === 'home' && (
          <SidebarContent
            history={history}
            favorites={favorites}
            onClearHistory={clearHistory}
            onRemoveFromHistory={removeFromHistory}
            onRepeatConversion={(item) => {
              setFromAmount(item.fromAmount);
              setFromCurrency(item.fromCurrency);
              setToCurrency(item.toCurrency);
            }}
            onRemoveFavorite={removeFavorite}
            onSelectFavorite={(fav) => {
              setFromCurrency(fav.from);
              setToCurrency(fav.to);
            }}
            showHistory={showHistory}
            onToggleHistory={() => setShowHistory(!showHistory)}
          />
        )
      }
    >
      {renderCurrentPage()}
    </ModernLayout>
  );
};
