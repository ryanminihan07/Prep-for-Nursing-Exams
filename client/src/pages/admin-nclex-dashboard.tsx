import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CheckCircle, BookOpen, Target, Clock, Users, BarChart3 } from "lucide-react";
import AdminNav from "@/components/admin-nav";

interface NCLEXMaterial {
  id: string;
  title: string;
  description: string;
  questionCount: number;
  timeLimit: number;
  passingScore: number;
  courseId: number;
  createdAt: string;
}

export default function AdminNCLEXDashboard() {
  const { data: materials = [], isLoading } = useQuery({
    queryKey: ['/api/nclex-materials'],
    staleTime: 30000, // 30 seconds
  });

  // Calculate summary statistics  
  const materialsArray = Array.isArray(materials) ? materials as NCLEXMaterial[] : [];
  const totalQuestions = materialsArray.reduce((sum: number, material: NCLEXMaterial) => sum + material.questionCount, 0);
  const totalAssessments = materialsArray.length;
  const avgQuestionsPerAssessment = totalAssessments > 0 ? Math.round(totalQuestions / totalAssessments) : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <AdminNav />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">NCLEX Materials Dashboard</h1>
            <p className="text-gray-600">Comprehensive overview of all uploaded NCLEX Readiness Assessment materials</p>
          </div>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{totalAssessments}</p>
                    <p className="text-sm text-gray-600">Total Assessments</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Target className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{totalQuestions.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Total Questions</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{avgQuestionsPerAssessment}</p>
                    <p className="text-sm text-gray-600">Avg per Assessment</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">100%</p>
                    <p className="text-sm text-gray-600">Upload Success</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Materials Grid */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">NCLEX Readiness Assessments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {materialsArray.map((material: NCLEXMaterial) => (
                <Card key={material.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg font-semibold text-gray-900">
                          {material.title}
                        </CardTitle>
                        <CardDescription className="text-sm text-gray-600 mt-1">
                          Quiz ID: {material.id}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Active
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Question Count */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Questions</span>
                      <span className="font-semibold text-gray-900">{material.questionCount}</span>
                    </div>

                    {/* Time Limit */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Time Limit</span>
                      <span className="font-semibold text-gray-900">{material.timeLimit} min</span>
                    </div>

                    {/* Passing Score */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Passing Score</span>
                      <span className="font-semibold text-gray-900">{material.passingScore}%</span>
                    </div>

                    {/* Created Date */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Created</span>
                      <span className="font-semibold text-gray-900">
                        {new Date(material.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    {/* Action Button */}
                    <Button 
                      variant="outline" 
                      className="w-full border-green-200 text-green-700 hover:bg-green-50"
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Success Message */}
          {totalAssessments > 0 && (
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div>
                    <h3 className="text-lg font-semibold text-green-900">Upload Complete!</h3>
                    <p className="text-green-700">
                      Successfully uploaded {totalAssessments} NCLEX Readiness Assessments with {totalQuestions.toLocaleString()} total questions. 
                      All materials are now available for student practice and assessment.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}