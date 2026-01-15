import { useEffect, useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useHistoricalRates } from "@/hooks/useHistoricalRates";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { Calendar, TrendingUp, TrendingDown, Loader2, Download, FileDown, Image } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import html2canvas from "html2canvas";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CurrencyChartProps {
  fromCurrency: string;
  toCurrency: string;
}

type Period = 7 | 14 | 30;

export const CurrencyChart = ({ fromCurrency, toCurrency }: CurrencyChartProps) => {
  const [period, setPeriod] = useState<Period>(30);
  const { historicalData, loading, error, fetchHistoricalRates } = useHistoricalRates();
  const { toast } = useToast();
  const { t, language } = useLanguage();
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (fromCurrency && toCurrency) {
      fetchHistoricalRates(fromCurrency, toCurrency, period);
    }
  }, [fromCurrency, toCurrency, period, fetchHistoricalRates]);

  useEffect(() => {
    // Полностью отключаем toast уведомления для графика - ошибки обрабатываются в UI
    // Это предотвращает появление всплывающих ошибок в правом углу
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const locale = language === "ru" ? "ru-RU" : "en-US";
    return date.toLocaleDateString(locale, { day: "2-digit", month: "2-digit" });
  };

  const calculateChange = () => {
    if (historicalData.length < 2) return null;
    const firstRate = historicalData[0].rate;
    const lastRate = historicalData[historicalData.length - 1].rate;
    const change = ((lastRate - firstRate) / firstRate) * 100;
    return {
      value: change,
      isPositive: change >= 0,
    };
  };

  const change = calculateChange();

  const exportToCSV = () => {
    const csvContent = [
      ["Date", "Rate", "Currency Pair"],
      ...historicalData.map((item) => [
        item.date,
        item.rate.toFixed(6),
        `${fromCurrency}/${toCurrency}`,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${fromCurrency}_${toCurrency}_${period}days.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: t.exportComplete,
      description: t.dataSavedCSV,
    });
  };

  const exportToPNG = async () => {
    if (!chartRef.current) return;

    try {
      const canvas = await html2canvas(chartRef.current, {
        backgroundColor: null,
        scale: 2,
      });

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.download = `${fromCurrency}_${toCurrency}_chart.png`;
          link.href = url;
          link.click();
          URL.revokeObjectURL(url);

          toast({
            title: t.exportComplete,
            description: t.chartSavedPNG,
          });
        }
      });
    } catch (error) {
      toast({
        title: t.exportError,
        description: t.couldNotSaveChart,
        variant: "destructive",
      });
    }
  };

  const exportToSVG = () => {
    if (!chartRef.current) return;

    const svgElement = chartRef.current.querySelector("svg");
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `${fromCurrency}_${toCurrency}_chart.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);

    toast({
      title: t.exportComplete,
      description: t.chartSavedSVG,
    });
  };

  const customTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium">{formatDate(payload[0].payload.date)}</p>
          <p className="text-lg font-bold text-primary">
            {payload[0].value.toFixed(4)} {toCurrency}
          </p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
        
        <div className="relative z-10 p-6">
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
              <Loader2 className="h-8 w-8 animate-spin text-purple-400 mx-auto" />
              <p className="text-sm text-purple-200/60">{t.loadingChart}</p>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (error || historicalData.length === 0) {
    return (
      <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
        
        <div className="relative z-10 p-6">
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-purple-200/30 mx-auto mb-3" />
            <p className="text-purple-200/50">
              График недоступен для этой пары валют
            </p>
            <p className="text-xs text-purple-200/30 mt-2">
              Попробуйте выбрать другую валютную пару
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
      
      <div className="relative z-10 p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              {t.chartTitle} {fromCurrency}/{toCurrency}
            </h3>
            {change && (
              <div className="flex items-center gap-2 mt-2">
                {change.isPositive ? (
                  <TrendingUp className="h-4 w-4 text-accent" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    change.isPositive ? "text-accent" : "text-destructive"
                  }`}
                >
                  {change.isPositive ? "+" : ""}
                  {change.value.toFixed(2)}% {t.forPeriod} {period} {t.daysShort}
                </span>
              </div>
            )}
          </div>

          {/* Period Selector and Export */}
          <div className="flex gap-2">
            {([7, 14, 30] as Period[]).map((days) => (
              <Button
                key={days}
                onClick={() => setPeriod(days)}
                variant={period === days ? "default" : "outline"}
                size="sm"
                className="transition-all hover:scale-105"
              >
                {days === 7 ? t.days7 : days === 14 ? t.days14 : t.days30}
              </Button>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 hover:scale-105 transition-all">
                  <Download className="h-4 w-4" />
                  {t.export}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={exportToPNG} className="gap-2">
                  <Image className="h-4 w-4" />
                  {t.exportPNG}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportToSVG} className="gap-2">
                  <Image className="h-4 w-4" />
                  {t.exportSVG}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportToCSV} className="gap-2">
                  <FileDown className="h-4 w-4" />
                  {t.exportCSV}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          </div>
        </div>

        {/* Chart */}
        <div ref={chartRef} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={historicalData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                domain={["auto", "auto"]}
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                tickFormatter={(value) => value.toFixed(4)}
              />
              <Tooltip content={customTooltip} />
              <Area
                type="monotone"
                dataKey="rate"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fill="url(#colorRate)"
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-xs text-purple-200/50 pt-2 border-t border-purple-500/20">
          <span>
            Данные за последние {period} дней
          </span>
          <span>
            Источник: Frankfurter API
          </span>
        </div>
      </div>
    </Card>
  );
};
