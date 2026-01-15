import { useState } from "react";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  History, 
  Star, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Home,
  BarChart3
} from "lucide-react";

interface ModernLayoutProps {
  children: ReactNode;
  sidebarContent?: ReactNode;
  user?: any;
  onSignOut?: () => void;
  currentPage?: string;
  onPageChange?: (page: string) => void;
}

export const ModernLayout = ({ 
  children, 
  sidebarContent, 
  user, 
  onSignOut,
  currentPage = 'home',
  onPageChange
}: ModernLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: "Главная", active: currentPage === 'home', onClick: () => onPageChange?.('home') },
    { icon: BarChart3, label: "Статистика", active: currentPage === 'stats', onClick: () => onPageChange?.('stats') },
    { icon: History, label: "История", active: currentPage === 'history', onClick: () => onPageChange?.('history') },
    { icon: Star, label: "Избранное", active: currentPage === 'favorites', onClick: () => onPageChange?.('favorites') },
    { icon: Settings, label: "Настройки", active: currentPage === 'settings', onClick: () => onPageChange?.('settings') },
  ];

  return (
    <div className="min-h-screen bg-background flex relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-purple-900/10" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden bg-purple-600/20 border-purple-500/30"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Sidebar */}
      <div className={cn(
        "fixed lg:static inset-y-0 left-0 z-40 w-80 bg-black/60 backdrop-blur-xl border-r border-purple-500/20 transition-transform duration-300 ease-in-out",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-purple-500/20">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl blur opacity-30 animate-pulse" />
              </div>
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
                  Ali-Dollars
                </h2>
                <p className="text-xs text-purple-200/60">Валютный обменник</p>
              </div>
            </div>
          </div>

          {/* User Info */}
          {user && (
            <div className="p-4 border-b border-purple-500/20">
              <div className="flex items-center gap-3 p-3 bg-purple-600/10 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    {user.email?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-purple-200 truncate">
                    {user.email}
                  </p>
                  <p className="text-xs text-purple-200/60">Премиум аккаунт</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <Button
                  key={index}
                  variant={item.active ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-12 text-purple-200/80 hover:text-purple-100",
                    item.active && "bg-purple-600/20 text-purple-100 border-purple-500/30"
                  )}
                  onClick={item.onClick}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Button>
              ))}
            </div>
            
            {/* Sidebar Content - Immediately after navigation */}
            <div className="mt-2">
              {sidebarContent}
            </div>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Top Bar */}
        <div className="h-16 bg-black/40 backdrop-blur-xl border-b border-purple-500/20 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-purple-200">
              {currentPage === 'home' && 'Обмен валют'}
              {currentPage === 'stats' && 'Статистика'}
              {currentPage === 'history' && 'История'}
              {currentPage === 'favorites' && 'Избранное'}
              {currentPage === 'settings' && 'Настройки'}
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Sign Out Button - Top Right Corner */}
            {onSignOut && (
              <Button
                variant="outline"
                size="sm"
                className="border-red-500/30 hover:bg-red-500/10 hover:border-red-400 text-red-400/80 hover:text-red-300 transition-all"
                onClick={onSignOut}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Выйти
              </Button>
            )}
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-6 overflow-auto">
          {children}
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};
