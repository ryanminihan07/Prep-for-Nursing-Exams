import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Trophy, Zap, Target, Clock } from "lucide-react";
import type { UserProgress } from "@shared/schema";

interface ProgressCardProps {
  progress: UserProgress & {
    accuracy: number;
    progressToNextLevel: number;
  };
}

export default function ProgressCard({ progress }: ProgressCardProps) {
  return (
    <Card className="bg-white border-green-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
          <Trophy className="h-5 w-5 text-green-600" />
          Your Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Level and Points */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-green-600">Level {progress.currentLevel}</div>
            <div className="text-sm text-gray-600">{progress.totalPoints} total points</div>
          </div>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            <Zap className="h-3 w-3 mr-1" />
            {progress.progressToNextLevel}% to next level
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Level Progress</span>
            <span>{progress.progressToNextLevel}%</span>
          </div>
          <Progress value={progress.progressToNextLevel} className="h-2" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <Target className="h-5 w-5 text-green-600 mx-auto mb-1" />
            <div className="text-lg font-semibold text-green-600">{progress.accuracy}%</div>
            <div className="text-xs text-gray-600">Accuracy</div>
          </div>
          
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-lg font-semibold text-green-600">{progress.currentStreak}</div>
            <div className="text-xs text-gray-600">Current Streak</div>
          </div>
          
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-lg font-semibold text-green-600">{progress.correctAnswers}</div>
            <div className="text-xs text-gray-600">Correct Answers</div>
          </div>
          
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <Clock className="h-4 w-4 text-green-600 mx-auto mb-1" />
            <div className="text-lg font-semibold text-green-600">{Math.round(progress.studyTimeMinutes / 60)}h</div>
            <div className="text-xs text-gray-600">Study Time</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}