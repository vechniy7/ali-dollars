import { useState, useCallback } from "react";

export interface HistoricalDataPoint {
  date: string;
  rate: number;
}

export const useHistoricalRates = () => {
  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistoricalRates = useCallback(
    async (fromCurrency: string, toCurrency: string, days: number = 30) => {
      try {
        setLoading(true);
        setError(null);

        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        const formatDate = (date: Date) => {
          return date.toISOString().split("T")[0];
        };

        // Using Frankfurter API for historical data (free, no key required)
        const response = await fetch(
          `https://api.frankfurter.app/${formatDate(startDate)}..${formatDate(
            endDate
          )}?from=${fromCurrency}&to=${toCurrency}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch historical rates");
        }

        const data = await response.json();

        // Transform data into array format for chart
        const dataPoints: HistoricalDataPoint[] = Object.entries(data.rates || {}).map(
          ([date, rates]: [string, any]) => ({
            date,
            rate: rates[toCurrency] || 0,
          })
        );

        // Sort by date
        dataPoints.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        setHistoricalData(dataPoints);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
        setHistoricalData([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    historicalData,
    loading,
    error,
    fetchHistoricalRates,
  };
};
