import { useState, useEffect, useCallback } from "react";
import { getCurrencyName } from "@/data/currencyNames";
import { Language } from "@/lib/translations";

export interface Currency {
  code: string;
  name: string;
}

interface ExchangeRates {
  [key: string]: number;
}

interface ConversionResult {
  fromAmount: string;
  toAmount: string;
  fromCurrency: string;
  toCurrency: string;
  rate: number;
  timestamp: Date;
}

export const useCurrencyConverter = (language: Language = "en") => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const API_BASE = "https://api.exchangerate-api.com/v4/latest";

  const fetchExchangeRates = useCallback(async (baseCurrency: string = "USD") => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE}/${baseCurrency}`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch exchange rates");
      }

      const data = await response.json();
      setExchangeRates(data.rates);
      setLastUpdate(new Date(data.date));

      // Create currency list from all rates (160+ currencies)
      const currencyList: Currency[] = Object.keys(data.rates)
        .map(code => ({
          code,
          name: getCurrencyName(code, language),
        }))
        .sort((a, b) => a.code.localeCompare(b.code));

      setCurrencies(currencyList);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
    }
  }, [language]);

  useEffect(() => {
    fetchExchangeRates();
  }, [fetchExchangeRates]);

  const convert = useCallback(
    (amount: string, from: string, to: string): ConversionResult | null => {
      const numAmount = parseFloat(amount);
      
      if (isNaN(numAmount) || !exchangeRates[from] || !exchangeRates[to]) {
        return null;
      }

      // Convert to USD first, then to target currency
      const amountInUSD = numAmount / exchangeRates[from];
      const convertedAmount = amountInUSD * exchangeRates[to];
      const rate = exchangeRates[to] / exchangeRates[from];

      return {
        fromAmount: amount,
        toAmount: convertedAmount.toFixed(2),
        fromCurrency: from,
        toCurrency: to,
        rate: parseFloat(rate.toFixed(6)),
        timestamp: new Date(),
      };
    },
    [exchangeRates]
  );

  const refresh = useCallback(() => {
    fetchExchangeRates();
  }, [fetchExchangeRates]);

  return {
    currencies,
    exchangeRates,
    loading,
    error,
    lastUpdate,
    convert,
    refresh,
  };
};
