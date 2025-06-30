import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Circle, Trophy, Star } from "lucide-react";

interface LearningPathProps {
  courseName: string;
  totalModules: number;
  completedModules: number;
  currentModule: string;
  achievements: string[];
  nextMilestone: {
    name: string;
    progress: number;
    target: number;
  };
}

export default function LearningPath({
  courseName,
  totalModules,
  completedModules,
  currentModule,
  achievements,
  nextMilestone
}: LearningPathProps) {
  const progressPercentage = (completedModules / totalModules) * 100;
  
  // Generate path steps based on modules
  const pathSteps = Array.from({ length: totalModules }, (_, index) => ({
    id: index + 1,
    name: `Module ${index + 1}`,
    completed: index < completedModules,
    current: index === completedModules,
  }));

  return (
    <div className="space-y-6">
      {/* Course Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            {courseName} Learning Path
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>Progress: {completedModules} of {totalModules} modules</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <Progress value={progressPercentage} className="h-3" />
          
          {currentModule && (
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                Currently studying: {currentModule}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Learning Path Visual */}
      <Card>
        <CardHeader>
          <CardTitle>Module Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {pathSteps.map((step) => (
              <div
                key={step.id}
                className={`flex flex-col items-center p-3 rounded-lg border transition-colors ${
                  step.completed
                    ? "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800"
                    : step.current
                    ? "bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800"
                    : "bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700"
                }`}
              >
                {step.completed ? (
                  <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
                ) : (
                  <Circle className={`h-8 w-8 mb-2 ${
                    step.current ? "text-blue-500" : "text-gray-400"
                  }`} />
                )}
                <span className={`text-xs font-medium text-center ${
                  step.completed
                    ? "text-green-700 dark:text-green-300"
                    : step.current
                    ? "text-blue-700 dark:text-blue-300"
                    : "text-gray-500"
                }`}>
                  {step.name}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Next Milestone */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-purple-500" />
            Next Milestone
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-medium">{nextMilestone.name}</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {nextMilestone.progress}/{nextMilestone.target}
            </span>
          </div>
          <Progress 
            value={(nextMilestone.progress / nextMilestone.target) * 100} 
            className="h-2"
          />
        </CardContent>
      </Card>

      {/* Achievements */}
      {achievements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {achievements.map((achievement, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
                >
                  🏆 {achievement}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}