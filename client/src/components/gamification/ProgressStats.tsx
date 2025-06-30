import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, BookOpen, Clock, Target, Trophy } from "lucide-react";

interface ProgressStatsProps {
  stats: {
    totalCourses: number;
    completedCourses: number;
    inProgressCourses: number;
    totalStudyTime: number; // in minutes
    averageScore: number;
    currentStreak: number;
    totalQuizzes: number;
    passedQuizzes: number;
    weeklyGoal: number; // in minutes
    weeklyProgress: number; // in minutes
  };
  weeklyData?: {
    day: string;
    minutes: number;
    completed: boolean;
  }[];
  trends?: {
    studyTime: number; // percentage change
    averageScore: number; // percentage change
    streak: number; // change in days
  };
}

export default function ProgressStats({ stats, weeklyData = [], trends }: ProgressStatsProps) {
  const completionRate = stats.totalCourses > 0 ? (stats.completedCourses / stats.totalCourses) * 100 : 0;
  const quizPassRate = stats.totalQuizzes > 0 ? (stats.passedQuizzes / stats.totalQuizzes) * 100 : 0;
  const weeklyGoalProgress = stats.weeklyGoal > 0 ? (stats.weeklyProgress / stats.weeklyGoal) * 100 : 0;

  const getTrendIcon = (value: number) => {
    if (value > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (value < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-gray-400" />;
  };

  const getTrendText = (value: number) => {
    if (value > 0) return `+${value}%`;
    if (value < 0) return `${value}%`;
    return "No change";
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Course Progress</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(completionRate)}%</div>
            <p className="text-xs text-muted-foreground">
              {stats.completedCourses} of {stats.totalCourses} completed
            </p>
            <Progress value={completionRate} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Study Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatTime(stats.totalStudyTime)}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>Total time</span>
              {trends && (
                <>
                  {getTrendIcon(trends.studyTime)}
                  <span>{getTrendText(trends.studyTime)}</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quiz Performance</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(stats.averageScore)}%</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>Average score</span>
              {trends && (
                <>
                  {getTrendIcon(trends.averageScore)}
                  <span>{getTrendText(trends.averageScore)}</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.currentStreak}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>Days</span>
              {trends && trends.streak !== 0 && (
                <Badge variant={trends.streak > 0 ? "default" : "destructive"} className="text-xs">
                  {trends.streak > 0 ? `+${trends.streak}` : trends.streak}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Progress Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Goal Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Weekly Study Goal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {formatTime(stats.weeklyProgress)} / {formatTime(stats.weeklyGoal)}
              </span>
            </div>
            <Progress value={Math.min(weeklyGoalProgress, 100)} className="h-3" />
            
            <div className="flex justify-between text-xs text-gray-500">
              <span>{Math.round(weeklyGoalProgress)}% complete</span>
              <span>
                {stats.weeklyGoal - stats.weeklyProgress > 0 
                  ? `${formatTime(stats.weeklyGoal - stats.weeklyProgress)} remaining`
                  : "Goal achieved!"
                }
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Quiz Success Rate */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quiz Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {stats.passedQuizzes}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Passed</div>
              </div>
              <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {stats.totalQuizzes - stats.passedQuizzes}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Failed</div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Pass Rate</span>
                <span>{Math.round(quizPassRate)}%</span>
              </div>
              <Progress value={quizPassRate} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Activity Chart */}
      {weeklyData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">This Week's Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {weeklyData.map((day, index) => (
                <div key={index} className="text-center">
                  <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                    {day.day}
                  </div>
                  <div className={`h-16 rounded-lg border-2 flex items-end justify-center pb-1 ${
                    day.completed 
                      ? "bg-blue-100 border-blue-300 dark:bg-blue-900/20 dark:border-blue-700" 
                      : "bg-gray-100 border-gray-200 dark:bg-gray-800 dark:border-gray-700"
                  }`}>
                    <div className="text-xs font-bold">
                      {day.minutes > 0 ? `${day.minutes}m` : "—"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex justify-between text-xs text-gray-500">
              <span>
                Active days: {weeklyData.filter(d => d.completed).length}/7
              </span>
              <span>
                Total: {formatTime(weeklyData.reduce((sum, d) => sum + d.minutes, 0))}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Course Status Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Course Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {stats.completedCourses}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
            </div>
            
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {stats.inProgressCourses}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">In Progress</div>
            </div>
            
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-3xl font-bold text-gray-600 dark:text-gray-400">
                {stats.totalCourses - stats.completedCourses - stats.inProgressCourses}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Not Started</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}