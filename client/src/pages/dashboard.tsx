import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProgressBar from "@/components/progress-bar";
import { BookOpen, Clock, TrendingUp, Award, Flame, Calendar, ChevronRight, BarChart3, Target, Bookmark, Mail, Star, Users, Copy, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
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
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: enrollments = [], isLoading: enrollmentsLoading } = useQuery<(Enrollment & { course: Course })[]>({
    queryKey: ["/api/enrollments"],
  });

  const { data: quizAttempts = [], isLoading: attemptsLoading } = useQuery<(QuizAttempt & { quiz: any })[]>({
    queryKey: ["/api/quiz-attempts"],
  });

  const { data: referralCode } = useQuery<{ code: string; isActive: boolean }>({
    queryKey: ["/api/referrals/my-code"],
  });

  const recentQuizzes = quizAttempts.slice(0, 3);

  const copyReferralCode = () => {
    if (referralCode?.code) {
      navigator.clipboard.writeText(referralCode.code);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Referral code copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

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
          <Card className="theme-card hover:shadow-lg transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium theme-text-secondary">Courses Enrolled</p>
                  <p className="text-2xl font-bold theme-text">{stats?.coursesEnrolled || 0}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-full shadow-md">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="theme-card hover:shadow-lg transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium theme-text-secondary">Study Hours</p>
                  <p className="text-2xl font-bold theme-text">{Math.round(stats?.studyHours || 0)}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-full shadow-md">
                  <Clock className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="theme-card hover:shadow-lg transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium theme-text-secondary">Quiz Average</p>
                  <p className="text-2xl font-bold theme-text">{stats?.averageQuizScore || 0}%</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-full shadow-md">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="theme-card hover:shadow-lg transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium theme-text-secondary">Certificates</p>
                  <p className="text-2xl font-bold theme-text">{stats?.certificates || 0}</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-orange-600 p-3 rounded-full shadow-md">
                  <Award className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievement Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="theme-card border-2 border-yellow-400 hover:shadow-lg transition-all">
            <CardContent className="p-6 text-center">
              <img 
                src="/achievement-badge.svg" 
                alt="Achievement Badge" 
                className="h-32 w-auto mx-auto mb-4 drop-shadow-lg"
              />
              <h3 className="text-lg font-bold theme-text">Master Achiever</h3>
              <p className="text-sm theme-text-secondary mt-2">Complete 5 practice tests</p>
            </CardContent>
          </Card>
          
          <Card className="theme-card border-2 border-orange-400 hover:shadow-lg transition-all">
            <CardContent className="p-6 text-center">
              <img 
                src="/study-streak.svg" 
                alt="Study Streak" 
                className="h-32 w-auto mx-auto mb-4 drop-shadow-lg"
              />
              <h3 className="text-lg font-bold theme-text">Study Streak</h3>
              <p className="text-sm theme-text-secondary mt-2">7 days of consistent learning!</p>
            </CardContent>
          </Card>
          
          <Card className="theme-card border-2 border-green-400 hover:shadow-lg transition-all">
            <CardContent className="p-6 text-center">
              <img 
                src="/quiz-success.svg" 
                alt="Quiz Success" 
                className="h-32 w-auto mx-auto mb-4 drop-shadow-lg"
              />
              <h3 className="text-lg font-bold theme-text">Quiz Master</h3>
              <p className="text-sm theme-text-secondary mt-2">Score 90%+ on 3 quizzes</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link href="/performance">
            <Card className="theme-card hover:shadow-lg transition-all cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg theme-text">Performance Analytics</CardTitle>
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm theme-text-secondary mb-3">View detailed insights into your progress</p>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                  View Analytics
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/practice-topics">
            <Card className="theme-card hover:shadow-lg transition-all cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg theme-text">Practice Questions</CardTitle>
                  <Target className="h-5 w-5 text-teal-500" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm theme-text-secondary mb-3">Access thousands of practice questions</p>
                <Button className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white">
                  Start Practicing
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/bookmarks">
            <Card className="theme-card hover:shadow-lg transition-all cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg theme-text">Bookmarked Questions</CardTitle>
                  <Bookmark className="h-5 w-5 text-yellow-500" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm theme-text-secondary mb-3">Review your saved questions</p>
                <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white">
                  View Bookmarks
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/referrals">
            <Card className="theme-card hover:shadow-lg transition-all cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg theme-text">Referral Program</CardTitle>
                  <Users className="h-5 w-5 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm theme-text-secondary mb-3">Earn 15% off by referring friends</p>
                <Button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white">
                  Get Referral Code
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Referral Code Section */}
        {referralCode?.code && (
          <div className="mb-8">
            <Card className="theme-card shadow-xl bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-2xl theme-text flex items-center gap-2">
                  <Users className="h-6 w-6 text-green-600" />
                  Your Referral Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-white rounded-lg border-2 border-green-200">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Share this code with friends:</p>
                    <p className="text-2xl font-bold text-green-600 font-mono">{referralCode.code}</p>
                    <p className="text-sm text-gray-500 mt-1">They get 15% off, you get 15% off your next renewal!</p>
                  </div>
                  <Button 
                    onClick={copyReferralCode}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 mr-2" />
                        Copy Code
                      </>
                    )}
                  </Button>
                </div>
                <div className="mt-4 flex justify-center">
                  <Link href="/referrals">
                    <Button variant="outline" className="text-green-600 border-green-600 hover:bg-green-50">
                      View Referral Dashboard
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Practice Questions Section */}
        <div className="mb-8">
          <Card className="theme-card shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl theme-text">Practice Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Link href="/practice-topics" className="block">
                  <Card className="theme-card hover:shadow-lg transition-all cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <img src="/math-icon.svg" alt="Math" className="h-10 w-10" />
                        <CardTitle className="text-lg theme-text">ATI TEAS 7 Mathematics</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="theme-text-secondary text-sm mb-2">10 comprehensive practice tests covering all math concepts</p>
                      <Button className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white">
                        View Practice Tests
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
                
                <Link href="/free-trial" className="block">
                  <Card className="theme-card hover:shadow-lg transition-all cursor-pointer">
                    <CardHeader>
                      <CardTitle className="text-lg theme-text">Free Trial Questions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="theme-text-secondary text-sm mb-2">Try 10 sample questions - No credit card required</p>
                      <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
                        Start Free Trial
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
                
                {/* Placeholder for more topics */}
                <Card className="theme-card opacity-60">
                  <CardHeader>
                    <CardTitle className="text-lg theme-text-secondary">More Topics Coming Soon</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="theme-text-secondary text-sm">Additional practice topics will be added regularly</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Courses */}
          <div className="lg:col-span-2">
            <Card className="theme-card">
              <CardHeader>
                <CardTitle className="theme-text">Current Courses</CardTitle>
              </CardHeader>
              <CardContent>
                {enrollments.length === 0 ? (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold theme-text mb-2">No courses enrolled</h3>
                    <p className="theme-text-secondary mb-4">Start your learning journey by enrolling in a course.</p>
                    <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">Browse Courses</Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {enrollments.map((enrollment) => (
                      <div key={enrollment.id} className="flex items-center justify-between p-4 theme-border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                            <BookOpen className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold theme-text">{enrollment.course.title}</h3>
                            <p className="text-sm theme-text-secondary">{enrollment.course.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-2">
                            <ProgressBar progress={enrollment.progress} className="w-32" />
                            <span className="text-sm font-medium theme-text-secondary">{enrollment.progress}%</span>
                          </div>
                          <Button size="sm" variant="ghost" className="theme-text hover:text-blue-600">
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
              <Card className="mt-8 theme-card">
                <CardHeader>
                  <CardTitle className="theme-text">Recent Quiz Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentQuizzes.map((attempt) => (
                      <div key={attempt.id} className="flex items-center justify-between p-3 theme-card-hover rounded-lg">
                        <div>
                          <h3 className="font-medium theme-text">{attempt.quiz?.title || "Quiz"}</h3>
                          <p className="text-sm theme-text-secondary">
                            Completed {new Date(attempt.completedAt!).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className={`text-lg font-bold ${
                            attempt.score >= 80 ? 'text-green-500' : 
                            attempt.score >= 60 ? 'text-yellow-500' : 'text-red-500'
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
            <Card className="theme-card hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold theme-text">Study Streak</h3>
                  <Flame className="h-6 w-6 text-orange-500 animate-pulse" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500 mb-2">7</div>
                  <p className="text-sm theme-text-secondary">days in a row</p>
                </div>
                <div className="mt-4 grid grid-cols-7 gap-1">
                  {Array.from({ length: 7 }, (_, i) => (
                    <div key={i} className="w-6 h-6 bg-gradient-to-br from-orange-400 to-orange-500 rounded-sm shadow-sm" />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card className="theme-card hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold theme-text mb-4">Upcoming Deadlines</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div>
                      <p className="font-medium theme-text text-sm">Module 3 Quiz</p>
                      <p className="text-xs theme-text-secondary">NCLEX-RN Prep</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-red-600 dark:text-red-400">Due Tomorrow</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <div>
                      <p className="font-medium theme-text text-sm">Case Study</p>
                      <p className="text-xs theme-text-secondary">Critical Care</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Due in 3 days</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Study Goals */}
            <Card className="theme-card hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold theme-text mb-4">This Week's Goals</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium theme-text">Study Hours</span>
                      <span className="text-sm font-medium theme-text-secondary">8/10</span>
                    </div>
                    <ProgressBar progress={80} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium theme-text">Quiz Completion</span>
                      <span className="text-sm font-medium theme-text-secondary">3/5</span>
                    </div>
                    <ProgressBar progress={60} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium theme-text">Practice Questions</span>
                      <span className="text-sm font-medium theme-text-secondary">45/50</span>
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
