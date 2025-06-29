import React from "react";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Star, 
  Target, 
  Zap, 
  Crown,
  Medal,
  Award,
  TrendingUp,
  BookOpen,
  Clock
} from "lucide-react";

interface AchievementBadgeProps {
  icon: string;
  color: string;
  title: string;
  description?: string;
  points?: number;
  size?: "sm" | "md" | "lg";
  isUnlocked?: boolean;
  showAnimation?: boolean;
  onClick?: () => void;
}

const iconMap = {
  trophy: Trophy,
  star: Star,
  target: Target,
  zap: Zap,
  crown: Crown,
  medal: Medal,
  award: Award,
  trending: TrendingUp,
  book: BookOpen,
  clock: Clock
};

const sizeClasses = {
  sm: {
    container: "w-16 h-16",
    icon: "h-6 w-6",
    text: "text-xs"
  },
  md: {
    container: "w-20 h-20",
    icon: "h-8 w-8", 
    text: "text-sm"
  },
  lg: {
    container: "w-24 h-24",
    icon: "h-10 w-10",
    text: "text-base"
  }
};

const colorClasses = {
  gold: "bg-gradient-to-br from-yellow-400 to-yellow-600 text-yellow-900",
  silver: "bg-gradient-to-br from-gray-300 to-gray-500 text-gray-800",
  bronze: "bg-gradient-to-br from-amber-600 to-amber-800 text-amber-100",
  blue: "bg-gradient-to-br from-blue-400 to-blue-600 text-blue-900",
  green: "bg-gradient-to-br from-green-400 to-green-600 text-green-900",
  purple: "bg-gradient-to-br from-purple-400 to-purple-600 text-purple-900",
  red: "bg-gradient-to-br from-red-400 to-red-600 text-red-900"
};

export default function AchievementBadge({
  icon,
  color,
  title,
  description,
  points,
  size = "md",
  isUnlocked = true,
  showAnimation = false,
  onClick
}: AchievementBadgeProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Trophy;
  const sizeClass = sizeClasses[size];
  const colorClass = colorClasses[color as keyof typeof colorClasses] || colorClasses.blue;

  return (
    <div 
      className="flex flex-col items-center space-y-2 cursor-pointer group"
      onClick={onClick}
    >
      <div
        className={`
          ${sizeClass.container} 
          ${isUnlocked ? colorClass : "bg-gray-200 text-gray-400"}
          rounded-full flex items-center justify-center shadow-lg
          transition-all duration-300 group-hover:scale-105
          ${showAnimation ? "animate-bounce" : ""}
          ${!isUnlocked ? "opacity-50" : ""}
        `}
      >
        <IconComponent className={sizeClass.icon} />
      </div>
      
      <div className="text-center">
        <div className={`font-semibold ${sizeClass.text} text-gray-900`}>
          {title}
        </div>
        {description && (
          <div className="text-xs text-gray-600 max-w-20 leading-tight">
            {description}
          </div>
        )}
        {points && (
          <Badge variant="secondary" className="text-xs mt-1">
            +{points} pts
          </Badge>
        )}
      </div>
    </div>
  );
}