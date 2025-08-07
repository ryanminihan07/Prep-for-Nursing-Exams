import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, Award, TrendingUp, Lock } from "lucide-react";
import { useProductAccess } from "@/hooks/useProductAccess";

export default function TestBanks() {
  const { hasHesiAccess, hasTeasAccess, hasNclexAccess, isLoading } = useProductAccess();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Practice Test Banks</h1>
        <p className="text-gray-600">Comprehensive practice questions for HESI, TEAS, and NCLEX exams</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* HESI A2 Test Bank */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-green-600" />
              HESI A2
            </CardTitle>
            <CardDescription>
              Health Education Systems Inc. Admission Assessment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                Over 1,000 questions
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Award className="h-4 w-4" />
                Biology, Anatomy, Math, Grammar
              </div>
            </div>
            <div className="space-y-2">
              {hasHesiAccess ? (
                <Link href="/practice-topics?exam=hesi">
                  <Button className="w-full">Start HESI Practice</Button>
                </Link>
              ) : (
                <Link href="/pricing">
                  <Button variant="outline" className="w-full">
                    <Lock className="mr-2 h-4 w-4" />
                    Unlock HESI
                  </Button>
                </Link>
              )}
              <Link href="/performance?exam=hesi">
                <Button variant="outline" className="w-full">View Progress</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* ATI TEAS 7 Test Bank */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-green-600" />
              ATI TEAS 7
            </CardTitle>
            <CardDescription>
              Test of Essential Academic Skills
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                Over 800 questions
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Award className="h-4 w-4" />
                Reading, Math, Science, English
              </div>
            </div>
            <div className="space-y-2">
              {hasTeasAccess ? (
                <Link href="/practice-topics?exam=teas">
                  <Button className="w-full">Start TEAS Practice</Button>
                </Link>
              ) : (
                <Link href="/pricing">
                  <Button variant="outline" className="w-full">
                    <Lock className="mr-2 h-4 w-4" />
                    Unlock TEAS
                  </Button>
                </Link>
              )}
              <Link href="/performance?exam=teas">
                <Button variant="outline" className="w-full">View Progress</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* NCLEX Test Bank */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-green-600" />
              NCLEX
            </CardTitle>
            <CardDescription>
              National Council Licensure Examination
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                Over 1,500 questions
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Award className="h-4 w-4" />
                Safe Care, Health Promotion, Psychosocial
              </div>
            </div>
            <div className="space-y-2">
              {hasNclexAccess ? (
                <Link href="/practice-topics?exam=nclex">
                  <Button className="w-full">Start NCLEX Practice</Button>
                </Link>
              ) : (
                <Link href="/pricing">
                  <Button variant="outline" className="w-full">
                    <Lock className="mr-2 h-4 w-4" />
                    Unlock NCLEX
                  </Button>
                </Link>
              )}
              <Link href="/performance?exam=nclex">
                <Button variant="outline" className="w-full">View Progress</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Practice Statistics</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <BookOpen className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Questions</p>
                  <p className="text-2xl font-bold text-gray-900">3,300+</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Clock className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Study Time</p>
                  <p className="text-2xl font-bold text-gray-900">0hrs</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Award className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Avg Score</p>
                  <p className="text-2xl font-bold text-gray-900">-%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Study Recommendations */}
      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Recommended Study Plan</CardTitle>
            <CardDescription>Based on your exam goals and timeline</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Start with diagnostic tests</p>
                  <p className="text-sm text-gray-600">Identify your strong and weak areas</p>
                </div>
                <Button variant="outline" size="sm">
                  Begin
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Focus on weak subjects</p>
                  <p className="text-sm text-gray-600">Targeted practice in challenging areas</p>
                </div>
                <Button variant="outline" size="sm" disabled>
                  Next
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Take practice exams</p>
                  <p className="text-sm text-gray-600">Full-length timed practice tests</p>
                </div>
                <Button variant="outline" size="sm" disabled>
                  Final
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}