import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProgressRing from "./ProgressRing";
import AchievementBadge from "./AchievementBadge";
import { CheckCircle, Lock, ChevronRight } from "lucide-react";

interface Milestone {
  id: number;
  title: string;
  description: string;
  requiredPoints: number;
  requiredQuizzes: number;
  requiredScore: number;
  badgeIcon: string;
  badgeColor: string;
  order: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  progress: number; // 0-100
}

interface LearningPathProps {
  milestones: Milestone[];
  currentPoints: number;
  currentLevel: number;
  levelProgress: number; // 0-100
  onMilestoneClick: (milestone: Milestone) => void;
}

export default function LearningPath({
  milestones,
  currentPoints,
  currentLevel,
  levelProgress,
  onMilestoneClick
}: LearningPathProps) {
  const sortedMilestones = [...milestones].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      {/* Level Progress */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Level {currentLevel}</span>
            <Badge className="bg-white text-blue-600">
              {currentPoints} Points
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <ProgressRing
              progress={levelProgress}
              size={80}
              color="#FFFFFF"
              backgroundColor="rgba(255,255,255,0.3)"
            >
              <div className="text-center">
                <div className="text-lg font-bold">{levelProgress}%</div>
                <div className="text-xs">to Level {currentLevel + 1}</div>
              </div>
            </ProgressRing>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Your Progress</h3>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-300"
                  style={{ width: `${levelProgress}%` }}
                />
              </div>
              <p className="text-sm mt-2 opacity-90">
                Keep studying to reach the next level!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Learning Path */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>Learning Path</span>
            <Badge variant="secondary">
              {sortedMilestones.filter(m => m.isCompleted).length} / {sortedMilestones.length} Complete
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sortedMilestones.map((milestone, index) => (
              <div key={milestone.id} className="relative">
                {/* Connecting line */}
                {index < sortedMilestones.length - 1 && (
                  <div className="absolute left-6 top-16 w-0.5 h-16 bg-gray-200" />
                )}
                
                <div 
                  className={`
                    flex items-center space-x-4 p-4 rounded-lg border cursor-pointer
                    transition-all duration-200 hover:shadow-md
                    ${milestone.isCompleted 
                      ? 'bg-green-50 border-green-200' 
                      : milestone.isUnlocked 
                        ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' 
                        : 'bg-gray-50 border-gray-200 opacity-60'
                    }
                  `}
                  onClick={() => milestone.isUnlocked && onMilestoneClick(milestone)}
                >
                  {/* Status Icon */}
                  <div className="flex-shrink-0">
                    {milestone.isCompleted ? (
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-white" />
                      </div>
                    ) : milestone.isUnlocked ? (
                      <AchievementBadge
                        icon={milestone.badgeIcon}
                        color={milestone.badgeColor}
                        title=""
                        size="sm"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                        <Lock className="h-6 w-6 text-gray-500" />
                      </div>
                    )}
                  </div>

                  {/* Milestone Details */}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{milestone.title}</h4>
                    <p className="text-sm text-gray-600">{milestone.description}</p>
                    
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      {milestone.requiredPoints > 0 && (
                        <span>{milestone.requiredPoints} points required</span>
                      )}
                      {milestone.requiredQuizzes > 0 && (
                        <span>{milestone.requiredQuizzes} quizzes required</span>
                      )}
                      {milestone.requiredScore > 0 && (
                        <span>{milestone.requiredScore}% average score required</span>
                      )}
                    </div>

                    {milestone.isUnlocked && !milestone.isCompleted && milestone.progress > 0 && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${milestone.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 mt-1">
                          {milestone.progress}% complete
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Arrow */}
                  {milestone.isUnlocked && (
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}