import { useState, useEffect } from "react";

export interface ConversionHistoryItem {
  id: string;
  fromAmount: string;
  toAmount: string;
  fromCurrency: string;
  toCurrency: string;
  rate: number;
  timestamp: Date;
}

const STORAGE_KEY = "conversion-history";
const MAX_HISTORY_ITEMS = 10;

export const useConversionHistory = () => {
  const [history, setHistory] = useState<ConversionHistoryItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Convert timestamp strings back to Date objects and filter invalid items
        const withDates = parsed
          .map((item: any) => {
            const date = new Date(item.timestamp);
            return {
              ...item,
              timestamp: isNaN(date.getTime()) ? new Date() : date,
            };
          })
          .filter((item: any) => 
            item.id && 
            item.fromAmount && 
            item.toAmount && 
            item.fromCurrency && 
            item.toCurrency
          );
        setHistory(withDates);
      } catch (e) {
        console.error("Failed to parse history", e);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const addToHistory = (item: Omit<ConversionHistoryItem, "id">) => {
    const newItem: ConversionHistoryItem = {
      ...item,
      id: Date.now().toString(),
    };

    setHistory((prev) => {
      const newHistory = [newItem, ...prev].slice(0, MAX_HISTORY_ITEMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const removeFromHistory = (id: string) => {
    setHistory((prev) => {
      const newHistory = prev.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  };

  return {
    history,
    addToHistory,
    clearHistory,
    removeFromHistory,
  };
};
