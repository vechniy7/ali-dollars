import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Palette, Globe } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";

interface SettingsPageProps {
  user?: any;
  onSignOut?: () => void;
}

export const SettingsPage = ({ user, onSignOut }: SettingsPageProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
          Настройки
        </h2>
        <p className="text-lg text-purple-200/70">
          Управление внешним видом приложения
        </p>
      </div>

      {/* Appearance */}
      <Card className="border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-purple-600/5 animate-pulse" />
        
        <CardHeader className="relative z-10">
          <CardTitle className="text-lg font-semibold text-purple-200 flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Внешний вид
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-purple-900/20 rounded-lg">
              <div>
                <p className="font-medium text-purple-200">Тема оформления</p>
                <p className="text-sm text-purple-200/60">Выберите светлую или темную тему</p>
              </div>
              <ThemeToggle />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-purple-900/20 rounded-lg">
              <div>
                <p className="font-medium text-purple-200">Язык интерфейса</p>
                <p className="text-sm text-purple-200/60">Выберите предпочитаемый язык</p>
              </div>
              <LanguageToggle />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
