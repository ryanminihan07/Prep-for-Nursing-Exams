import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, BookOpen, Award } from "lucide-react";
import { useLocation } from "wouter";
import { apiRequest } from '@/lib/queryClient';

interface FreeTrialCompleteProps {
  correctAnswers: number;
  totalQuestions: number;
  timeSpent: number;
  questionsData?: any[];
}

export default function FreeTrialComplete({ 
  correctAnswers = 0, 
  totalQuestions = 5, 
  timeSpent = 0,
  questionsData = []
}: FreeTrialCompleteProps) {
  const [, navigate] = useLocation();
  const scorePercentage = Math.round((correctAnswers / totalQuestions) * 100);
  const passed = scorePercentage >= 70; // 70% passing threshold

  useEffect(() => {
    // Submit free trial completion data
    const submitFreeTrialResults = async () => {
      try {
        await apiRequest('POST', '/api/free-trial/complete', {
          score: scorePercentage,
          correctAnswers,
          totalQuestions,
          timeSpent,
          completedAt: new Date().toISOString()
        });
      } catch (error) {
        console.error("Failed to submit free trial results:", error);
      }
    };

    submitFreeTrialResults();
  }, [scorePercentage, correctAnswers, totalQuestions, timeSpent]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="shadow-xl border-gray-200">
          <CardHeader className="text-center bg-gradient-to-r from-green-50 to-blue-50">
            <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
              passed ? 'bg-green-500' : 'bg-yellow-500'
            }`}>
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <CardTitle className="text-3xl text-gray-900">
              Free Trial Complete!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-8">
            {/* Score Display */}
            <div className="text-center">
              <div className={`text-6xl font-bold mb-2 ${
                passed ? 'text-green-600' : 'text-yellow-600'
              }`}>
                {scorePercentage}%
              </div>
              <p className="text-xl text-gray-700 font-medium">
                You got {correctAnswers} out of {totalQuestions} questions correct
              </p>
              {passed ? (
                <Badge className="mt-2 bg-green-100 text-green-800">
                  Great job! You're ready to excel
                </Badge>
              ) : (
                <Badge className="mt-2 bg-yellow-100 text-yellow-800">
                  Keep practicing to improve
                </Badge>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <Award className="w-4 h-4" />
                  <span className="text-sm">Score</span>
                </div>
                <div className="font-bold text-xl text-gray-900">{scorePercentage}%</div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">Time</span>
                </div>
                <div className="font-bold text-xl text-gray-900">{formatTime(timeSpent)}</div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-sm">Accuracy</span>
                </div>
                <div className="font-bold text-xl text-gray-900">
                  {correctAnswers}/{totalQuestions}
                </div>
              </div>
            </div>

            {/* Performance Analysis */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Your Performance Analysis</h3>
              {passed ? (
                <p className="text-gray-700">
                  Excellent work! Your score of {scorePercentage}% shows strong understanding. 
                  With our full platform, you'll have access to detailed explanations, 
                  progress tracking, and personalized study plans to achieve even better results.
                </p>
              ) : (
                <p className="text-gray-700">
                  You scored {scorePercentage}%. Don't worry! Our comprehensive platform includes 
                  detailed explanations, step-by-step solutions, and adaptive learning to help 
                  you master every topic and boost your scores.
                </p>
              )}
            </div>

            {/* Call to Action */}
            <div className="border-t pt-6">
              <h3 className="font-bold text-xl text-gray-900 mb-3">
                Ready to Unlock Your Full Potential?
              </h3>
              <p className="text-gray-600 mb-4">
                Join thousands of successful nursing students. Get instant access to:
              </p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Over 10,000+ practice questions with detailed explanations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Personalized performance tracking and analytics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>AI-powered study recommendations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Unlimited practice tests and mock exams</span>
                </li>
              </ul>
              
              <div className="space-y-3">
                <Button 
                  onClick={() => navigate("/register?package=1-month")}
                  className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                >
                  Start Your Journey - Only $39/month
                </Button>
                <Button 
                  onClick={() => navigate("/packages")}
                  variant="outline"
                  className="w-full"
                >
                  View All Pricing Options
                </Button>
                <Button 
                  onClick={() => navigate("/")}
                  variant="ghost"
                  className="w-full text-gray-600"
                >
                  Return to Homepage
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}