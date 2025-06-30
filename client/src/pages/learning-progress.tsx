import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LearningPath from "@/components/gamification/LearningPath";
import StudyStreak from "@/components/gamification/StudyStreak";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Trophy, Target } from "lucide-react";
import type { Enrollment, Course, QuizAttempt, Quiz } from "@shared/schema";

export default function LearningProgress() {
  const { data: enrollments = [], isLoading: enrollmentsLoading } = useQuery<(Enrollment & { course: Course })[]>({
    queryKey: ['/api/enrollments'],
  });

  const { data: quizAttempts = [], isLoading: attemptsLoading } = useQuery<(QuizAttempt & { quiz: Quiz })[]>({
    queryKey: ['/api/quiz-attempts'],
  });

  if (enrollmentsLoading || attemptsLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading your progress...</div>
        </div>
      </div>
    );
  }

  // Calculate overall progress metrics
  const totalCourses = enrollments.length;
  const completedCourses = enrollments.filter(e => e.progress === 100).length;
  const totalStudyTime = enrollments.reduce((sum, e) => {
    const modules = Array.isArray(e.completedModules) ? e.completedModules : [];
    return sum + modules.length * 30; // Estimate 30 min per module
  }, 0);
  const averageQuizScore = quizAttempts.length > 0 
    ? quizAttempts.reduce((sum, attempt) => sum + attempt.score, 0) / quizAttempts.length 
    : 0;

  // Mock data for gamification components (in a real app, this would come from the API)
  const mockLearningPathData = {
    courseName: enrollments[0]?.course?.title || "NCLEX-RN Preparation",
    totalModules: 12,
    completedModules: Math.floor((enrollments[0]?.progress || 0) / 100 * 12),
    currentModule: "Pharmacology Fundamentals",
    achievements: ["First Quiz Completed", "7-Day Streak", "Module Master"],
    nextMilestone: {
      name: "Complete 5 Quizzes",
      progress: quizAttempts.length,
      target: 5
    }
  };

  const mockStreakData = {
    currentStreak: 5,
    longestStreak: 12,
    studyGoal: 60,
    todayStudied: true,
    weeklyData: [
      { day: "Mon", studied: true, minutes: 45 },
      { day: "Tue", studied: true, minutes: 60 },
      { day: "Wed", studied: false, minutes: 0 },
      { day: "Thu", studied: true, minutes: 75 },
      { day: "Fri", studied: true, minutes: 55 },
      { day: "Sat", studied: true, minutes: 40 },
      { day: "Sun", studied: false, minutes: 0 },
    ],
    streakMilestones: [
      { days: 3, reward: "Bronze Badge", achieved: true },
      { days: 7, reward: "Silver Badge", achieved: true },
      { days: 14, reward: "Gold Badge", achieved: false },
      { days: 30, reward: "Platinum Badge", achieved: false },
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Learning Progress</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your study progress, streaks, and achievements
          </p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Courses Enrolled</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCourses}</div>
              <p className="text-xs text-muted-foreground">
                {completedCourses} completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Study Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(totalStudyTime / 60)}h</div>
              <p className="text-xs text-muted-foreground">
                Total hours studied
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quiz Average</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(averageQuizScore)}%</div>
              <p className="text-xs text-muted-foreground">
                Across {quizAttempts.length} attempts
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Achievements</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                Badges earned
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Progress Tabs */}
        <Tabs defaultValue="learning-path" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="learning-path">Learning Path</TabsTrigger>
            <TabsTrigger value="study-streak">Study Streak</TabsTrigger>
            <TabsTrigger value="course-progress">Course Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="learning-path" className="space-y-6">
            <LearningPath {...mockLearningPathData} />
          </TabsContent>

          <TabsContent value="study-streak" className="space-y-6">
            <StudyStreak {...mockStreakData} />
          </TabsContent>

          <TabsContent value="course-progress" className="space-y-6">
            <div className="grid gap-6">
              {enrollments.map((enrollment) => (
                <Card key={enrollment.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{enrollment.course.title}</CardTitle>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {enrollment.course.category}
                        </p>
                      </div>
                      <Badge variant={enrollment.progress === 100 ? "default" : "secondary"}>
                        {enrollment.progress === 100 ? "Completed" : "In Progress"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{enrollment.progress}%</span>
                      </div>
                      <Progress value={enrollment.progress} className="h-2" />
                    </div>
                    
                    {(() => {
                      const modules = enrollment.completedModules;
                      if (Array.isArray(modules) && modules.length > 0) {
                        return (
                          <div>
                            <p className="text-sm font-medium mb-2">Completed Modules:</p>
                            <div className="flex flex-wrap gap-2">
                              {modules.map((module: any, index: number) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {String(module)}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })()}
                    
                    <div className="text-xs text-gray-500">
                      Enrolled on {enrollment.createdAt ? new Date(enrollment.createdAt).toLocaleDateString() : 'Unknown'}
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {enrollments.length === 0 && (
                <Card>
                  <CardContent className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No Courses Enrolled</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Start your learning journey by enrolling in a course.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}