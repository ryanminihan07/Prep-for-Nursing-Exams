import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Calendar, Target, TrendingUp } from "lucide-react";

interface StudyStreakProps {
  currentStreak: number;
  longestStreak: number;
  studyGoal: number;
  todayStudied: boolean;
  weeklyData: {
    day: string;
    studied: boolean;
    minutes: number;
  }[];
  streakMilestones: {
    days: number;
    reward: string;
    achieved: boolean;
  }[];
}

export default function StudyStreak({
  currentStreak,
  longestStreak,
  studyGoal,
  todayStudied,
  weeklyData,
  streakMilestones
}: StudyStreakProps) {
  const totalWeeklyMinutes = weeklyData.reduce((sum, day) => sum + day.minutes, 0);
  const studyDaysThisWeek = weeklyData.filter(day => day.studied).length;

  return (
    <div className="space-y-6">
      {/* Main Streak Display */}
      <Card className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-6 w-6 text-orange-500" />
            Study Streak
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-600 dark:text-orange-400">
              {currentStreak}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Days in a row
            </div>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
            <div className="text-center">
              <div className="text-lg font-semibold">{longestStreak}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Best Streak</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold">{studyGoal}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Daily Goal (min)</div>
            </div>
            {todayStudied ? (
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                ✅ Today
              </Badge>
            ) : (
              <Badge variant="outline" className="text-orange-600 border-orange-600">
                Study Today!
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Calendar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-500" />
            This Week's Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-7 gap-2">
            {weeklyData.map((day, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg text-center transition-colors ${
                  day.studied
                    ? "bg-green-100 border-2 border-green-300 dark:bg-green-900/20 dark:border-green-700"
                    : "bg-gray-100 border-2 border-gray-200 dark:bg-gray-800 dark:border-gray-700"
                }`}
              >
                <div className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  {day.day}
                </div>
                <div className={`text-sm font-bold mt-1 ${
                  day.studied ? "text-green-700 dark:text-green-300" : "text-gray-400"
                }`}>
                  {day.studied ? "✓" : "—"}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {day.minutes}m
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Study days: {studyDaysThisWeek}/7</span>
            <span>Total time: {totalWeeklyMinutes} minutes</span>
          </div>
        </CardContent>
      </Card>

      {/* Streak Milestones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-purple-500" />
            Streak Milestones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {streakMilestones.map((milestone, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  milestone.achieved
                    ? "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800"
                    : currentStreak >= milestone.days
                    ? "bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800"
                    : "bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    milestone.achieved
                      ? "bg-green-500 text-white"
                      : currentStreak >= milestone.days
                      ? "bg-yellow-500 text-white"
                      : "bg-gray-300 text-gray-600 dark:bg-gray-600 dark:text-gray-300"
                  }`}>
                    {milestone.days}
                  </div>
                  <div>
                    <div className="font-medium">{milestone.days} Day Streak</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {milestone.reward}
                    </div>
                  </div>
                </div>
                {milestone.achieved && (
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                    Earned!
                  </Badge>
                )}
                {!milestone.achieved && currentStreak >= milestone.days && (
                  <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">
                    Ready!
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Study Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-500" />
            Study Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {Math.round(totalWeeklyMinutes / 7)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Avg. minutes/day
              </div>
            </div>
            <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {Math.round((studyDaysThisWeek / 7) * 100)}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Consistency rate
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}