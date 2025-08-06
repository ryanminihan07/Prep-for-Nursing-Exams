import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, Flame, Zap, Star, Calendar, Trophy, Crown, 
  Rocket, BookOpen, Target, Award, Diamond 
} from "lucide-react";
import type { UserAchievement } from "@shared/schema";

interface AchievementsGridProps {
  achievements: UserAchievement[];
}

const iconMap = {
  CheckCircle,
  Flame,
  Zap,
  Star,
  Calendar,
  Trophy,
  Crown,
  Rocket,
  BookOpen,
  Target,
  Award,
  Diamond
};

const colorMap = {
  green: "text-green-600 bg-green-100",
  orange: "text-orange-600 bg-orange-100",
  yellow: "text-yellow-600 bg-yellow-100",
  gold: "text-yellow-600 bg-yellow-200",
  blue: "text-blue-600 bg-blue-100",
  purple: "text-purple-600 bg-purple-100",
  red: "text-red-600 bg-red-100",
  teal: "text-teal-600 bg-teal-100"
};

export default function AchievementsGrid({ achievements }: AchievementsGridProps) {
  return (
    <Card className="bg-white border-green-200">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
          <Award className="h-5 w-5 text-green-600" />
          Achievements ({achievements.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {achievements.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Trophy className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No achievements yet!</p>
            <p className="text-sm">Start practicing to earn your first badge.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => {
              const IconComponent = iconMap[achievement.badgeIcon as keyof typeof iconMap] || Award;
              const colorClass = colorMap[achievement.badgeColor as keyof typeof colorMap] || "text-gray-600 bg-gray-100";
              
              return (
                <div
                  key={achievement.id}
                  className="p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${colorClass}`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm truncate">
                          {achievement.achievementName}
                        </h3>
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                          +{achievement.pointsAwarded}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">
                        {achievement.achievementDescription}
                      </p>
                      <div className="text-xs text-gray-500">
                        Unlocked {achievement.unlockedAt ? new Date(achievement.unlockedAt).toLocaleDateString() : 'Recently'}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}