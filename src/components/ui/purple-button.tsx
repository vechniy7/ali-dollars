import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { Loader2 } from "lucide-react";

interface PurpleButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

export const PurpleButton = ({
  children,
  onClick,
  disabled = false,
  loading = false,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  iconPosition = "left"
}: PurpleButtonProps) => {
  const baseClasses = "transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/25";
  
  const variantClasses = {
    primary: "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white border-purple-500/30",
    secondary: "bg-purple-600/20 hover:bg-purple-600/30 text-purple-100 border-purple-500/30",
    outline: "border-purple-500/30 hover:bg-purple-600/20 hover:border-purple-400 text-purple-100",
    ghost: "hover:bg-purple-600/20 text-purple-200 hover:text-purple-100"
  };
  
  const sizeClasses = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4",
    lg: "h-12 px-6 text-lg"
  };

  const renderIcon = () => {
    if (loading) return <Loader2 className="animate-spin" />;
    return icon;
  };

  const content = (
    <>
      {icon && iconPosition === "left" && (
        <span className="mr-2">{renderIcon()}</span>
      )}
      {children}
      {icon && iconPosition === "right" && (
        <span className="ml-2">{renderIcon()}</span>
      )}
    </>
  );

  return (
    <Button
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {content}
    </Button>
  );
};

export const PurpleIconButton = ({
  icon,
  onClick,
  disabled = false,
  loading = false,
  variant = "outline",
  size = "md",
  className = ""
}: {
  icon: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}) => (
  <PurpleButton
    onClick={onClick}
    disabled={disabled}
    loading={loading}
    variant={variant}
    size={size}
    className={cn("rounded-full", className)}
    icon={icon}
  >
    ""
  </PurpleButton>
);
