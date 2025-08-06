import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, Clock, Target, CheckCircle2, Plus, BookOpen, Brain } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";

interface StudyPlan {
  id: number;
  title: string;
  examType: string;
  duration: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
}

interface StudyPlanTask {
  id: number;
  studyPlanId: number;
  day: number;
  topicId: string;
  taskType: string;
  targetQuestions: number;
  completedQuestions: number;
  isCompleted: boolean;
  completedAt: string | null;
}

export default function StudyPlans() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedPlan, setSelectedPlan] = useState<StudyPlan | null>(null);

  const { data: studyPlans = [], isLoading } = useQuery({
    queryKey: ['/api/study-plans'],
    enabled: !!user,
  });

  const { data: activePlan } = useQuery({
    queryKey: ['/api/study-plans/active'],
    enabled: !!user,
  });

  const { data: planTasks = [] } = useQuery({
    queryKey: ['/api/study-plans', selectedPlan?.id, 'tasks'],
    enabled: !!selectedPlan,
  });

  const createPlanMutation = useMutation({
    mutationFn: (planData: any) => apiRequest('POST', '/api/study-plans', planData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/study-plans'] });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ taskId, progress }: { taskId: number; progress: any }) => 
      apiRequest('PATCH', `/api/study-plans/tasks/${taskId}`, progress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/study-plans', selectedPlan?.id, 'tasks'] });
    },
  });

  const handleCreatePlan = (examType: string, duration: number) => {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + duration);

    const planData = {
      title: `${examType} Study Plan - ${duration} Days`,
      examType,
      duration,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      userId: user?.id,
    };

    createPlanMutation.mutate(planData);
  };

  const markTaskCompleted = (taskId: number) => {
    updateTaskMutation.mutate({
      taskId,
      progress: {
        isCompleted: true,
        completedAt: new Date().toISOString(),
      },
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Study Plans</h1>
          <p className="text-gray-600">Create and manage personalized study schedules for your nursing exams</p>
        </div>

        {/* Active Study Plan */}
        {activePlan && typeof activePlan === 'object' && (activePlan as any) && (
          <Card className="mb-8 border-teal-200 bg-teal-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-teal-800">Active Study Plan</CardTitle>
                  <CardDescription className="text-teal-600">{(activePlan as any)?.title}</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-teal-100 text-teal-800">
                  {(activePlan as any)?.examType}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-teal-600" />
                  <span className="text-sm text-gray-600">
                    {new Date((activePlan as any)?.startDate).toLocaleDateString()} - {new Date((activePlan as any)?.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-teal-600" />
                  <span className="text-sm text-gray-600">{(activePlan as any)?.duration} days</span>
                </div>
              </div>
              <Button 
                onClick={() => setSelectedPlan(activePlan as StudyPlan)}
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                View Details
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Create New Plan */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New Study Plan
            </CardTitle>
            <CardDescription>
              Choose an exam type and duration to create a personalized study schedule
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* NCLEX Plans */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">NCLEX-RN</h3>
                <div className="space-y-2">
                  <Button 
                    onClick={() => handleCreatePlan('NCLEX', 30)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={createPlanMutation.isPending}
                  >
                    30-Day Plan
                  </Button>
                  <Button 
                    onClick={() => handleCreatePlan('NCLEX', 60)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={createPlanMutation.isPending}
                  >
                    60-Day Plan
                  </Button>
                </div>
              </div>

              {/* TEAS Plans */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">TEAS</h3>
                <div className="space-y-2">
                  <Button 
                    onClick={() => handleCreatePlan('TEAS', 14)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    disabled={createPlanMutation.isPending}
                  >
                    14-Day Plan
                  </Button>
                  <Button 
                    onClick={() => handleCreatePlan('TEAS', 30)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    disabled={createPlanMutation.isPending}
                  >
                    30-Day Plan
                  </Button>
                </div>
              </div>

              {/* HESI Plans */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">HESI A2</h3>
                <div className="space-y-2">
                  <Button 
                    onClick={() => handleCreatePlan('HESI', 21)}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                    disabled={createPlanMutation.isPending}
                  >
                    21-Day Plan
                  </Button>
                  <Button 
                    onClick={() => handleCreatePlan('HESI', 45)}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                    disabled={createPlanMutation.isPending}
                  >
                    45-Day Plan
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Study Plan Details */}
        {selectedPlan && (
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{selectedPlan.title}</CardTitle>
                  <CardDescription>
                    {new Date(selectedPlan.startDate).toLocaleDateString()} - {new Date(selectedPlan.endDate).toLocaleDateString()}
                  </CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedPlan(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {((planTasks as any) || []).map((task: StudyPlanTask) => (
                  <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-teal-800">
                          {task.day}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{task.topicId}</p>
                        <p className="text-sm text-gray-600">
                          {task.taskType} - {task.targetQuestions} questions
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress 
                        value={(task.completedQuestions / task.targetQuestions) * 100} 
                        className="w-24"
                      />
                      {task.isCompleted ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <Button 
                          size="sm" 
                          onClick={() => markTaskCompleted(task.id)}
                          disabled={updateTaskMutation.isPending}
                        >
                          Mark Complete
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* All Study Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {((studyPlans as any) || []).map((plan: StudyPlan) => (
            <Card key={plan.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{plan.title}</CardTitle>
                  <Badge variant={plan.isActive ? "default" : "secondary"}>
                    {plan.isActive ? "Active" : "Completed"}
                  </Badge>
                </div>
                <CardDescription>{plan.examType}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      {new Date(plan.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{plan.duration} days</span>
                  </div>
                  <Button 
                    onClick={() => setSelectedPlan(plan)}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                  >
                    View Plan
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {((studyPlans as any) || []).length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Study Plans Yet</h3>
              <p className="text-gray-600 mb-4">
                Create your first study plan to get started with structured learning
              </p>
              <Link href="/dashboard">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                  Go to Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}