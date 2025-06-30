import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Star, Target, Clock, BookOpen, Zap } from "lucide-react";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  earned: boolean;
  earnedDate?: Date;
  progress?: number;
  target?: number;
}

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: "small" | "medium" | "large";
}

const iconMap = {
  trophy: Trophy,
  star: Star,
  target: Target,
  clock: Clock,
  book: BookOpen,
  zap: Zap,
};

const colorMap = {
  gold: "text-yellow-500 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800",
  silver: "text-gray-500 bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700",
  bronze: "text-orange-500 bg-orange-50 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800",
  blue: "text-blue-500 bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800",
  green: "text-green-500 bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800",
  purple: "text-purple-500 bg-purple-50 border-purple-200 dark:bg-purple-900/20 dark:border-purple-800",
};

export default function AchievementBadge({ achievement, size = "medium" }: AchievementBadgeProps) {
  const IconComponent = iconMap[achievement.icon as keyof typeof iconMap] || Trophy;
  const colorClass = colorMap[achievement.color as keyof typeof colorMap] || colorMap.gold;
  
  const sizeClasses = {
    small: {
      card: "p-2",
      icon: "h-4 w-4",
      title: "text-xs font-medium",
      description: "text-xs",
    },
    medium: {
      card: "p-4",
      icon: "h-6 w-6",
      title: "text-sm font-semibold",
      description: "text-xs",
    },
    large: {
      card: "p-6",
      icon: "h-8 w-8",
      title: "text-base font-bold",
      description: "text-sm",
    },
  };

  const classes = sizeClasses[size];

  if (size === "small") {
    return (
      <div className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
        achievement.earned ? colorClass : "bg-gray-100 border-gray-200 dark:bg-gray-800 dark:border-gray-700"
      } ${achievement.earned ? "opacity-100" : "opacity-50"}`}>
        <IconComponent className={`${classes.icon} ${achievement.earned ? "" : "text-gray-400"}`} />
        <div className="flex-1 min-w-0">
          <div className={`${classes.title} truncate ${achievement.earned ? "" : "text-gray-500"}`}>
            {achievement.name}
          </div>
        </div>
        {achievement.earned && (
          <Badge variant="secondary" className="text-xs">
            ✓
          </Badge>
        )}
      </div>
    );
  }

  return (
    <Card className={`border-2 transition-all hover:shadow-md ${
      achievement.earned ? colorClass : "bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700"
    } ${achievement.earned ? "opacity-100" : "opacity-60"}`}>
      <CardContent className={classes.card}>
        <div className="flex items-start gap-3">
          <div className={`rounded-full p-2 ${achievement.earned ? "bg-white/50" : "bg-gray-200 dark:bg-gray-700"}`}>
            <IconComponent className={`${classes.icon} ${
              achievement.earned ? "" : "text-gray-400"
            }`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className={`${classes.title} ${achievement.earned ? "" : "text-gray-500"}`}>
                {achievement.name}
              </h3>
              {achievement.earned && (
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                  Earned
                </Badge>
              )}
            </div>
            
            <p className={`${classes.description} text-gray-600 dark:text-gray-400 mb-2`}>
              {achievement.description}
            </p>
            
            {achievement.earned && achievement.earnedDate && (
              <p className="text-xs text-gray-500">
                Earned on {achievement.earnedDate.toLocaleDateString()}
              </p>
            )}
            
            {!achievement.earned && achievement.progress !== undefined && achievement.target !== undefined && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                  <span>Progress</span>
                  <span>{achievement.progress}/{achievement.target}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((achievement.progress / achievement.target) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}