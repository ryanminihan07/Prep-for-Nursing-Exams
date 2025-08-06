import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Trophy, TrendingUp, Target, BookOpen, Clock, Brain } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function PerformanceTracking() {
  const { user } = useAuth();
  const [selectedExam, setSelectedExam] = useState("all");
  const [timeRange, setTimeRange] = useState("week");

  // Fetch performance data
  const { data: performanceData, isLoading } = useQuery({
    queryKey: ["/api/performance", selectedExam, timeRange],
    enabled: !!user,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-brand-gray flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your performance data...</p>
        </div>
      </div>
    );
  }

  // Mock data for demonstration
  const mockPerformanceData = {
    overallScore: 78,
    improvement: 12,
    totalQuestions: 456,
    correctAnswers: 356,
    studyTime: 1240, // minutes
    strongCategories: ["Anatomy", "Pharmacology", "Medical Terminology"],
    weakCategories: ["Chemistry", "Physics", "Statistics"],
    progressData: [
      { date: "Mon", score: 65 },
      { date: "Tue", score: 68 },
      { date: "Wed", score: 72 },
      { date: "Thu", score: 70 },
      { date: "Fri", score: 75 },
      { date: "Sat", score: 78 },
      { date: "Sun", score: 78 },
    ],
    categoryPerformance: [
      { name: "Anatomy", score: 85, questions: 80 },
      { name: "Physiology", score: 82, questions: 75 },
      { name: "Chemistry", score: 65, questions: 60 },
      { name: "Biology", score: 78, questions: 70 },
      { name: "Mathematics", score: 72, questions: 55 },
      { name: "English", score: 88, questions: 65 },
    ],
    recentActivity: [
      { date: "2024-01-07", type: "Practice Test", score: 82, duration: 45 },
      { date: "2024-01-06", type: "Topic Review", score: 78, duration: 30 },
      { date: "2024-01-05", type: "Practice Test", score: 75, duration: 40 },
      { date: "2024-01-04", type: "Quick Quiz", score: 85, duration: 15 },
    ]
  };

  const data = performanceData || mockPerformanceData;

  const COLORS = ['#2C7BE5', '#00BFA6', '#FF6B6B', '#FFA500', '#8B5CF6'];

  return (
    <div className="min-h-screen bg-brand-gray py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-navy mb-2">Performance Analytics</h1>
          <p className="text-gray-600">Track your progress and identify areas for improvement</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Overall Score</p>
                  <p className="text-3xl font-bold text-brand-navy">{(data as any).overallScore}%</p>
                  <p className="text-sm text-brand-teal mt-1">+{(data as any).improvement}% this week</p>
                </div>
                <Trophy className="w-12 h-12 text-brand-coral" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Questions Answered</p>
                  <p className="text-3xl font-bold text-brand-navy">{(data as any).totalQuestions}</p>
                  <p className="text-sm text-gray-500 mt-1">{(data as any).correctAnswers} correct</p>
                </div>
                <Target className="w-12 h-12 text-brand-blue" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Study Time</p>
                  <p className="text-3xl font-bold text-brand-navy">{Math.floor((data as any).studyTime / 60)}h</p>
                  <p className="text-sm text-gray-500 mt-1">{(data as any).studyTime % 60}m this week</p>
                </div>
                <Clock className="w-12 h-12 text-brand-teal" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Accuracy Rate</p>
                  <p className="text-3xl font-bold text-brand-navy">
                    {Math.round(((data as any).correctAnswers / (data as any).totalQuestions) * 100)}%
                  </p>
                  <p className="text-sm text-gray-500 mt-1">Keep it up!</p>
                </div>
                <Brain className="w-12 h-12 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Progress Chart */}
          <Card className="shadow-lg border-gray-200">
            <CardHeader>
              <CardTitle className="text-brand-navy">Weekly Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={(data as any).progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" stroke="#1B2A41" />
                  <YAxis stroke="#1B2A41" />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#2C7BE5" 
                    strokeWidth={3}
                    dot={{ fill: '#2C7BE5', r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Performance */}
          <Card className="shadow-lg border-gray-200">
            <CardHeader>
              <CardTitle className="text-brand-navy">Performance by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={(data as any).categoryPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} stroke="#1B2A41" />
                  <YAxis stroke="#1B2A41" />
                  <Tooltip />
                  <Bar dataKey="score" fill="#00BFA6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Strengths and Weaknesses */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="shadow-lg border-gray-200">
            <CardHeader>
              <CardTitle className="text-brand-navy flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-brand-teal" />
                Your Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {((data as any).strongCategories || []).map((category: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium text-brand-navy">{category}</span>
                    <span className="text-green-600 font-semibold">Strong</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-gray-200">
            <CardHeader>
              <CardTitle className="text-brand-navy flex items-center gap-2">
                <Target className="w-5 h-5 text-brand-coral" />
                Areas for Improvement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {((data as any).weakCategories || []).map((category: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <span className="font-medium text-brand-navy">{category}</span>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="text-brand-coral border-brand-coral hover:bg-brand-coral hover:text-white"
                    >
                      Practice
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="shadow-lg border-gray-200 mt-8">
          <CardHeader>
            <CardTitle className="text-brand-navy">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {((data as any).recentActivity || []).map((activity: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <BookOpen className="w-5 h-5 text-brand-blue" />
                    <div>
                      <p className="font-medium text-brand-navy">{activity.type}</p>
                      <p className="text-sm text-gray-600">{activity.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-brand-navy">{activity.score}%</p>
                    <p className="text-sm text-gray-600">{activity.duration} min</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}