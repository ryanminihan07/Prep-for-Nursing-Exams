import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProgressBar from "@/components/progress-bar";
import { BookOpen, Clock, TrendingUp, Award, Flame, Calendar, ChevronRight, BarChart3, Target, Bookmark, Mail, Star } from "lucide-react";
import { Link } from "wouter";
import { ThemeSelector } from "@/components/ThemeSelector";
import { useTheme } from "@/contexts/ThemeContext";
import type { Course, Enrollment, QuizAttempt } from "@shared/schema";

interface DashboardStats {
  coursesEnrolled: number;
  studyHours: number;
  averageQuizScore: number;
  certificates: number;
}

export default function Dashboard() {
  const { currentTheme } = useTheme();
  
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: enrollments = [], isLoading: enrollmentsLoading } = useQuery<(Enrollment & { course: Course })[]>({
    queryKey: ["/api/enrollments"],
  });

  const { data: quizAttempts = [], isLoading: attemptsLoading } = useQuery<(QuizAttempt & { quiz: any })[]>({
    queryKey: ["/api/quiz-attempts"],
  });

  const recentQuizzes = quizAttempts.slice(0, 3);

  if (statsLoading || enrollmentsLoading || attemptsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-coral"></div>
      </div>
    );
  }

  return (
    <div 
      className={`min-h-screen ${currentTheme.spacing.compact ? 'compact-spacing' : ''}`}
      style={{ backgroundColor: currentTheme.colors.background }}
    >
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden" style={{ backgroundColor: currentTheme.colors.surface }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <h1 className="text-4xl font-bold theme-text mr-4">
                My Learning <span style={{ color: currentTheme.colors.accent }}>Dashboard</span>
              </h1>
              <ThemeSelector />
            </div>
            <p className="text-xl theme-text-secondary mb-8">
              Track your progress and continue your nursing education journey
            </p>
            <img 
              src="/images/study-dashboard.svg" 
              alt="Study Progress Dashboard" 
              className="mx-auto h-64 w-auto"
            />
          </div>
        </div>
      </section>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Courses Enrolled</p>
                  <p className="text-2xl font-bold text-neutral-dark">{stats?.coursesEnrolled || 0}</p>
                </div>
                <div className="bg-medical-blue/10 p-3 rounded-full">
                  <BookOpen className="h-6 w-6 text-medical-blue" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Study Hours</p>
                  <p className="text-2xl font-bold text-neutral-dark">{Math.round(stats?.studyHours || 0)}</p>
                </div>
                <div className="bg-success-green/10 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-success-green" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Quiz Average</p>
                  <p className="text-2xl font-bold text-neutral-dark">{stats?.averageQuizScore || 0}%</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Certificates</p>
                  <p className="text-2xl font-bold text-neutral-dark">{stats?.certificates || 0}</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-full">
                  <Award className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievement Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-2 border-yellow-400 bg-yellow-50">
            <CardContent className="p-6 text-center">
              <img 
                src="/achievement-badge.svg" 
                alt="Achievement Badge" 
                className="h-32 w-auto mx-auto mb-4"
              />
              <h3 className="text-lg font-bold text-brand-navy">Master Achiever</h3>
              <p className="text-sm text-gray-600 mt-2">Complete 5 practice tests</p>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-orange-400 bg-orange-50">
            <CardContent className="p-6 text-center">
              <img 
                src="/study-streak.svg" 
                alt="Study Streak" 
                className="h-32 w-auto mx-auto mb-4"
              />
              <h3 className="text-lg font-bold text-brand-navy">Study Streak</h3>
              <p className="text-sm text-gray-600 mt-2">7 days of consistent learning!</p>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-green-400 bg-green-50">
            <CardContent className="p-6 text-center">
              <img 
                src="/quiz-success.svg" 
                alt="Quiz Success" 
                className="h-32 w-auto mx-auto mb-4"
              />
              <h3 className="text-lg font-bold text-brand-navy">Quiz Master</h3>
              <p className="text-sm text-gray-600 mt-2">Score 90%+ on 3 quizzes</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link href="/performance">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-brand-navy">Performance Analytics</CardTitle>
                  <BarChart3 className="h-5 w-5 text-brand-blue" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-3">View detailed insights into your progress</p>
                <Button className="w-full bg-brand-blue hover:bg-brand-blue-alt text-white">
                  View Analytics
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/practice-topics">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-brand-navy">Practice Questions</CardTitle>
                  <Target className="h-5 w-5 text-brand-teal" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-3">Access thousands of practice questions</p>
                <Button className="w-full bg-brand-teal hover:bg-brand-teal-alt text-white">
                  Start Practicing
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/bookmarks">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-brand-navy">Bookmarked Questions</CardTitle>
                  <Bookmark className="h-5 w-5 text-yellow-500" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-3">Review your saved questions</p>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                  View Bookmarks
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Practice Questions Section */}
        <div className="mb-8">
          <Card className="bg-brand-gray border-gray-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-brand-navy">Practice Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Link href="/practice-topics" className="block">
                  <Card className="bg-white border-gray-200 hover:border-brand-teal transition-colors cursor-pointer shadow-md">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <img src="/math-icon.svg" alt="Math" className="h-10 w-10" />
                        <CardTitle className="text-lg text-brand-navy">ATI TEAS 7 Mathematics</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 text-sm mb-2">10 comprehensive practice tests covering all math concepts</p>
                      <Button className="w-full bg-brand-teal hover:bg-brand-teal-alt text-white">
                        View Practice Tests
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/free-trial" className="block">
                  <Card className="bg-white border-gray-200 hover:border-brand-coral transition-colors cursor-pointer shadow-md">
                    <CardHeader>
                      <CardTitle className="text-lg text-brand-navy">Free Trial Questions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 text-sm mb-2">Try 10 sample questions - No credit card required</p>
                      <Button className="w-full bg-brand-coral hover:bg-brand-coral-alt text-white">
                        Start Free Trial
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
                
                {/* Placeholder for more topics */}
                <Card className="bg-gray-100 border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg text-gray-500">More Topics Coming Soon</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-500 text-sm">Additional practice topics will be added regularly</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Courses */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Current Courses</CardTitle>
              </CardHeader>
              <CardContent>
                {enrollments.length === 0 ? (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">No courses enrolled</h3>
                    <p className="text-gray-500 mb-4">Start your learning journey by enrolling in a course.</p>
                    <Button className="bg-medical-blue hover:bg-deep-blue">Browse Courses</Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {enrollments.map((enrollment) => (
                      <div key={enrollment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-medical-blue rounded-lg flex items-center justify-center">
                            <BookOpen className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-neutral-dark">{enrollment.course.title}</h3>
                            <p className="text-sm text-gray-600">{enrollment.course.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-2">
                            <ProgressBar progress={enrollment.progress} className="w-32" />
                            <span className="text-sm font-medium text-gray-600">{enrollment.progress}%</span>
                          </div>
                          <Button size="sm" variant="ghost" className="text-medical-blue hover:text-deep-blue">
                            Continue →
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Quiz Results */}
            {recentQuizzes.length > 0 && (
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Recent Quiz Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentQuizzes.map((attempt) => (
                      <div key={attempt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h3 className="font-medium text-neutral-dark">{attempt.quiz?.title || "Quiz"}</h3>
                          <p className="text-sm text-gray-600">
                            Completed {new Date(attempt.completedAt!).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className={`text-lg font-bold ${
                            attempt.score >= 80 ? 'text-success-green' : 
                            attempt.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {attempt.score}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Study Streak */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-neutral-dark">Study Streak</h3>
                  <Flame className="h-6 w-6 text-orange-500" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500 mb-2">7</div>
                  <p className="text-sm text-gray-600">days in a row</p>
                </div>
                <div className="mt-4 grid grid-cols-7 gap-1">
                  {Array.from({ length: 7 }, (_, i) => (
                    <div key={i} className="w-6 h-6 bg-orange-500 rounded-sm" />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-neutral-dark mb-4">Upcoming Deadlines</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div>
                      <p className="font-medium text-neutral-dark text-sm">Module 3 Quiz</p>
                      <p className="text-xs text-gray-600">NCLEX-RN Prep</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-red-600">Due Tomorrow</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <p className="font-medium text-neutral-dark text-sm">Case Study</p>
                      <p className="text-xs text-gray-600">Critical Care</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-yellow-600">Due in 3 days</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Study Goals */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-neutral-dark mb-4">This Week's Goals</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Study Hours</span>
                      <span className="text-sm font-medium text-gray-600">8/10</span>
                    </div>
                    <ProgressBar progress={80} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Quiz Completion</span>
                      <span className="text-sm font-medium text-gray-600">3/5</span>
                    </div>
                    <ProgressBar progress={60} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Practice Questions</span>
                      <span className="text-sm font-medium text-gray-600">45/50</span>
                    </div>
                    <ProgressBar progress={90} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
