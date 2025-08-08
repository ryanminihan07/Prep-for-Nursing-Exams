import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { CheckCircle, XCircle, ChevronRight, ChevronLeft, BookOpen, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface FreeTrialQuestion {
  id: number;
  questionText: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  category: string;
  difficulty: string;
}

export default function PracticeFreeTrial() {
  const [, navigate] = useLocation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<number, { answer: string; isCorrect: boolean }>>({});
  const [showResults, setShowResults] = useState(false);
  const [startTime] = useState(Date.now());

  // Check if user has access
  useEffect(() => {
    const email = sessionStorage.getItem("freeTrialEmail");
    if (!email) {
      toast({
        title: "Access Denied",
        description: "Please start a free trial to access practice questions.",
        variant: "destructive"
      });
      navigate("/free-trial");
    }
  }, [navigate]);

  const { data: questions, isLoading } = useQuery<FreeTrialQuestion[]>({
    queryKey: ["/api/free-trial/questions"],
    enabled: !!sessionStorage.getItem("freeTrialEmail"),
  });

  if (isLoading || !questions) {
    return (
      <div className="min-h-screen bg-brand-gray flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your free trial questions...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const totalAnswered = Object.keys(answeredQuestions).length;
  const correctAnswers = Object.values(answeredQuestions).filter(a => a.isCorrect).length;

  const handleAnswerSelect = async (answer: string) => {
    if (selectedAnswer) return; // Already answered

    setSelectedAnswer(answer);
    const isCorrect = answer === currentQuestion.correctAnswer;
    
    setAnsweredQuestions(prev => ({
      ...prev,
      [currentQuestion.id]: { answer, isCorrect }
    }));

    // Track progress
    await fetch("/api/free-trial/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: sessionStorage.getItem("freeTrialEmail"),
        questionId: currentQuestion.id,
        answer,
        isCorrect
      })
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      const prevAnswer = answeredQuestions[questions[currentQuestionIndex - 1].id];
      setSelectedAnswer(prevAnswer?.answer || null);
      setShowExplanation(false);
    }
  };

  const getTimeSpent = () => {
    const seconds = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Submit free trial results when quiz is complete
  useEffect(() => {
    if (showResults && questions?.length > 0) {
      const scorePercentage = Math.round((correctAnswers / questions.length) * 100);
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      
      const submitResults = async () => {
        try {
          await fetch("/api/free-trial/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: sessionStorage.getItem("freeTrialEmail"),
              score: scorePercentage,
              correctAnswers,
              totalQuestions: questions.length,
              timeSpent,
              completedAt: new Date().toISOString()
            })
          });
          console.log(`Free trial completed: ${correctAnswers}/${questions.length} correct (${scorePercentage}%)`);
        } catch (error) {
          console.error("Failed to submit free trial results:", error);
        }
      };
      submitResults();
    }
  }, [showResults, questions, correctAnswers, startTime]);

  if (showResults) {
    const scorePercentage = Math.round((correctAnswers / questions.length) * 100);
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="shadow-lg border-gray-200">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-gray-900">Free Trial Complete!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-green-600 mb-2">{scorePercentage}%</div>
                <p className="text-gray-600 text-lg font-medium">
                  You got {correctAnswers} out of {questions.length} questions correct
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Time Spent</span>
                  </div>
                  <div className="font-semibold text-gray-900">{getTimeSpent()}</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-sm">Questions</span>
                  </div>
                  <div className="font-semibold text-gray-900">{totalAnswered} / {questions.length}</div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Ready for More?</h3>
                <p className="text-gray-600 mb-4">
                  This was just a sample of our comprehensive question bank. Get access to over 10,000+ practice questions with detailed explanations.
                </p>
                
                <div className="space-y-3">
                  <Button 
                    onClick={() => navigate("/register?package=1-month")}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    Get Full Access - Starting at $39/month
                  </Button>
                  <Button 
                    onClick={() => navigate("/")}
                    variant="outline"
                    className="w-full"
                  >
                    Learn More About Our Platform
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Free Trial Practice</h1>
            <Badge className="bg-green-600 text-white">
              {totalAnswered} / {questions.length} Answered
            </Badge>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="shadow-lg border-gray-200 mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Question {currentQuestionIndex + 1} of {questions.length}</p>
                <div className="flex gap-2 mt-1">
                  <Badge variant="outline">{currentQuestion.category}</Badge>
                  <Badge variant="outline" className={
                    currentQuestion.difficulty === 'hard' ? 'border-red-500 text-red-600' :
                    currentQuestion.difficulty === 'medium' ? 'border-yellow-500 text-yellow-600' :
                    'border-green-500 text-green-600'
                  }>
                    {currentQuestion.difficulty}
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Time</p>
                <p className="font-mono text-gray-900">{getTimeSpent()}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg text-gray-900">{currentQuestion.questionText}</p>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const optionId = String(index);
                const isSelected = selectedAnswer === optionId;
                
                // Handle both string options and object options {id, text}
                const optionText = typeof option === 'string' ? option : option.text || option;
                
                // Normalize correctAnswer to handle different formats (A/B/C/D, 0/1/2/3, a/b/c/d)
                let normalizedCorrectAnswer = currentQuestion.correctAnswer.toString();
                if (normalizedCorrectAnswer.match(/^[A-D]$/i)) {
                  normalizedCorrectAnswer = String(normalizedCorrectAnswer.toUpperCase().charCodeAt(0) - 65);
                }
                
                const isCorrect = optionId === normalizedCorrectAnswer;
                const showResult = selectedAnswer !== null;

                return (
                  <button
                    key={`${currentQuestion.id}-option-${index}`}
                    onClick={() => handleAnswerSelect(optionId)}
                    disabled={selectedAnswer !== null}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      !showResult
                        ? isSelected
                          ? 'border-green-600 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        : isSelected
                          ? isCorrect
                            ? 'border-green-500 bg-green-50'
                            : 'border-red-500 bg-red-50'
                          : isCorrect
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-3">
                        <span className="font-semibold text-gray-900">{String.fromCharCode(65 + index)}.</span>
                        <span>{typeof optionText === 'string' ? optionText : (optionText as any).text}</span>
                      </span>
                      {showResult && (
                        <>
                          {isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                          {isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedAnswer && !showExplanation && (
              <div className="text-center pt-4">
                <Button
                  onClick={() => setShowExplanation(true)}
                  variant="link"
                  className="text-green-600"
                >
                  Show Explanation
                </Button>
              </div>
            )}

            {showExplanation && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-gray-900 mb-2">Explanation:</h4>
                <p className="text-gray-700">{currentQuestion.explanation}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            variant="outline"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!selectedAnswer}
            className="bg-brand-coral hover:bg-brand-coral-alt text-white"
          >
            {currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next'}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}