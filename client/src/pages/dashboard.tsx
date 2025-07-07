import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProgressBar from "@/components/progress-bar";
import { BookOpen, Clock, TrendingUp, Award, Flame, Calendar } from "lucide-react";
import type { Course, Enrollment, QuizAttempt } from "@shared/schema";

interface DashboardStats {
  coursesEnrolled: number;
  studyHours: number;
  averageQuizScore: number;
  certificates: number;
}

export default function Dashboard() {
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
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-medical-blue"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section - Naxlex Style */}
      <section className="mesh-background-div relative py-16 overflow-hidden">
        <div className="mesh-hero-gradient h-100">
          <div className="container-lg d-flex flex-row gap-4" style={{ marginTop: '50px' }}>
            <div className="col-lg-12 d-flex flex-column d-lg-flex align-items-center justify-content-center h-100 my-3 text-center">
              <h1 className="mesh-page-title animate__slideDownSlightly text-white text-4xl">
                My Learning <span className="text-warning text-lowercase">Dashboard</span>
              </h1>
              <p className="mesh-page-description my-2 animate__slideUpSlightly text-white">
                Track your progress and continue your nursing education journey
              </p>
            </div>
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

        {/* Practice Questions Section */}
        <div className="mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Practice Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Link href="/practice/ati-teas-7-mathematics" className="block">
                  <Card className="bg-slate-700 border-slate-600 hover:border-teal-500 transition-colors cursor-pointer">
                    <CardHeader>
                      <CardTitle className="text-lg text-white">ATI TEAS 7 Mathematics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-400 text-sm mb-2">Practice your math skills with targeted questions</p>
                      <Button className="w-full bg-teal-600 hover:bg-teal-700">
                        Start Practice
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
                {/* Placeholder for more topics */}
                <Card className="bg-slate-700 border-slate-600 opacity-50">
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
