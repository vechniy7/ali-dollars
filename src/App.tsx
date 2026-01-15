import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { CurrencyConverter } from "@/components/CurrencyConverter";
import Auth from "./pages/Auth";
import { Loader2 } from "lucide-react";
import type { User, Session } from "@supabase/supabase-js";
import { AnimatedBackground } from "@/components/ui/animated-background";
import dollarImg from "@/assets/dollar.webp";
import euroImg from "@/assets/euro.webp";
import yuanImg from "@/assets/yuan.webp";
import rubleImg from "@/assets/ruble.webp";

const queryClient = new QueryClient();

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'TOKEN_REFRESHED' || event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
          setSession(session);
          setUser(session?.user ?? null);
        } else {
          setSession(session);
          setUser(session?.user ?? null);
        }
      }
    );

    // Check for existing session with error handling
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        // Clear invalid session data
        console.warn('Session error, clearing auth state:', error.message);
        supabase.auth.signOut();
        setSession(null);
        setUser(null);
      } else {
        setSession(session);
        setUser(session?.user ?? null);
      }
      setLoading(false);
    }).catch((err) => {
      console.warn('Failed to get session:', err);
      setSession(null);
      setUser(null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AnimatedBackground className="min-h-screen flex items-center justify-center">
            <div className="text-center space-y-4 animate-fade-in">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center shadow-lg mx-auto">
                  <Loader2 className="w-8 h-8 text-white animate-spin" />
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl blur opacity-30 animate-pulse" />
              </div>
              <p className="text-lg text-purple-200/70 animate-pulse">Loading...</p>
            </div>
          </AnimatedBackground>
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          
          {/* Falling money banknotes - только для основного приложения */}
          {user && (
            <>
              <div className="falling-money" style={{ left: '5%', animationDuration: '12s', animationDelay: '0s', '--drift-x': '50px' } as any}>
                <img src={dollarImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '20%', animationDuration: '15s', animationDelay: '3s', '--drift-x': '-40px' } as any}>
                <img src={euroImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '35%', animationDuration: '13s', animationDelay: '6s', '--drift-x': '60px' } as any}>
                <img src={yuanImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '50%', animationDuration: '14s', animationDelay: '2s', '--drift-x': '-30px' } as any}>
                <img src={rubleImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '65%', animationDuration: '16s', animationDelay: '5s', '--drift-x': '45px' } as any}>
                <img src={dollarImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '80%', animationDuration: '12s', animationDelay: '8s', '--drift-x': '-50px' } as any}>
                <img src={euroImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '15%', animationDuration: '15s', animationDelay: '10s', '--drift-x': '35px' } as any}>
                <img src={yuanImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '70%', animationDuration: '13s', animationDelay: '7s', '--drift-x': '-45px' } as any}>
                <img src={rubleImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '90%', animationDuration: '14s', animationDelay: '4s', '--drift-x': '40px' } as any}>
                <img src={dollarImg} alt="" />
              </div>
              <div className="falling-money" style={{ left: '40%', animationDuration: '16s', animationDelay: '9s', '--drift-x': '-35px' } as any}>
                <img src={euroImg} alt="" />
              </div>
            </>
          )}
          
          {/* Currency shapes - только для основного приложения */}
          {user && (
            <>
              <div className="currency-shape"></div>
              <div className="currency-shape"></div>
              <div className="currency-shape"></div>
              <div className="currency-shape"></div>
              <div className="currency-shape"></div>
            </>
          )}
          
          {user ? <CurrencyConverter user={user} /> : <Auth />}
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
};

export default App;
