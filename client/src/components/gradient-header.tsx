import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface GradientHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  children?: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function GradientHeader({ 
  title, 
  subtitle, 
  showBack, 
  onBack, 
  children, 
  variant = 'primary',
  className 
}: GradientHeaderProps) {
  return (
    <div className={cn(
      "p-6 text-white",
      variant === 'primary' ? "gradient-header" : "gradient-header-secondary",
      className
    )}>
      {showBack && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="mb-4 text-white hover:bg-white/20 p-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
      )}
      
      <div className="text-center">
        <h1 className="text-xl font-semibold mb-1">{title}</h1>
        {subtitle && (
          <p className={cn(
            "text-sm",
            variant === 'primary' ? "text-blue-100" : "text-purple-100"
          )}>
            {subtitle}
          </p>
        )}
      </div>
      
      {children}
    </div>
  );
}
