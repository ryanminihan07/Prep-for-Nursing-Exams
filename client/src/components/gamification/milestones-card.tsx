import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Target, CheckCircle, Clock, Trophy } from "lucide-react";
import type { LearningMilestone } from "@shared/schema";

interface MilestonesCardProps {
  milestones: LearningMilestone[];
}

export default function MilestonesCard({ milestones }: MilestonesCardProps) {
  const activeMilestones = milestones.filter(m => !m.isCompleted);
  const completedMilestones = milestones.filter(m => m.isCompleted);

  return (
    <Card className="bg-white border-green-200">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
          <Target className="h-5 w-5 text-green-600" />
          Learning Milestones
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Active Milestones */}
        {activeMilestones.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-green-600" />
              Active Goals ({activeMilestones.length})
            </h4>
            <div className="space-y-3">
              {activeMilestones.map((milestone) => {
                const progress = Math.min(100, (milestone.currentValue / milestone.targetValue) * 100);
                const isOverdue = milestone.dueDate && new Date(milestone.dueDate) < new Date();
                
                return (
                  <div
                    key={milestone.id}
                    className={`p-4 border rounded-lg ${isOverdue ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-gray-900">{milestone.milestoneName}</h5>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        +{milestone.rewardPoints} pts
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">
                      {milestone.milestoneDescription}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">
                          {milestone.currentValue} / {milestone.targetValue}
                          {milestone.milestoneType === 'accuracy_target' && '%'}
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                    
                    {milestone.dueDate && (
                      <div className="mt-2 text-xs text-gray-500">
                        Due: {new Date(milestone.dueDate).toLocaleDateString()}
                        {isOverdue && <span className="text-red-600 ml-1">(Overdue)</span>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Completed Milestones */}
        {completedMilestones.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              Completed ({completedMilestones.length})
            </h4>
            <div className="space-y-2">
              {completedMilestones.slice(0, 3).map((milestone) => (
                <div
                  key={milestone.id}
                  className="p-3 border border-green-200 rounded-lg bg-white"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-gray-900 text-sm">
                        {milestone.milestoneName}
                      </span>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                      +{milestone.rewardPoints}
                    </Badge>
                  </div>
                  {milestone.completedAt && (
                    <div className="text-xs text-gray-500 mt-1 ml-6">
                      Completed {new Date(milestone.completedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              ))}
              
              {completedMilestones.length > 3 && (
                <div className="text-center text-sm text-gray-500 py-2">
                  +{completedMilestones.length - 3} more completed milestones
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty state */}
        {milestones.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Target className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No milestones yet!</p>
            <p className="text-sm">Daily goals will be created automatically.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}