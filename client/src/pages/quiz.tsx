import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProgressBar from "@/components/progress-bar";
import QuizQuestion from "@/components/quiz-question";
import { Clock, CheckCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Quiz } from "@shared/schema";

export default function QuizPage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const { data: quiz, isLoading, error } = useQuery<Quiz>({
    queryKey: [`/api/quizzes/${id}`],
  });

  const submitQuizMutation = useMutation({
    mutationFn: async (data: { 
      quizId: number; 
      answers: Record<number, string>; 
      score: number;
      correctAnswers?: number;
      totalQuestions?: number;
      completedAt?: string;
    }) => {
      return await apiRequest("POST", "/api/quiz-attempts", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quiz-attempts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      setIsCompleted(true);
    },
  });

  useEffect(() => {
    if (quiz?.timeLimit) {
      setTimeRemaining(quiz.timeLimit * 60); // Convert minutes to seconds
    }
  }, [quiz]);

  useEffect(() => {
    if (timeRemaining > 0 && !isCompleted) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [timeRemaining, isCompleted]);

  const handleAnswerQuestion = (answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: answer
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < (quiz?.questions as any[])?.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmitQuiz = () => {
    if (!quiz) return;

    // Calculate score
    const questions = quiz.questions as any[];
    let correctCount = 0;
    
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / questions.length) * 100);

    // Submit the quiz attempt with full details
    submitQuizMutation.mutate({
      quizId: quiz.id,
      answers,
      score,
      correctAnswers: correctCount,
      totalQuestions: questions.length,
      completedAt: new Date().toISOString()
    });
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-medical-blue"></div>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Quiz Not Found</h2>
          <p className="text-gray-600 mb-4">The quiz you're looking for doesn't exist.</p>
          <Button onClick={() => setLocation("/dashboard")}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  if (isCompleted) {
    const questions = quiz.questions as any[];
    let correctCount = 0;
    
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / questions.length) * 100);
    const passed = finalScore >= quiz.passingScore;

    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center ${
            passed ? 'bg-success-green' : 'bg-red-500'
          }`}>
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-neutral-dark mb-4">
            Quiz {passed ? 'Completed!' : 'Completed'}
          </h1>
          
          <div className="mb-6">
            <div className={`text-6xl font-bold mb-2 ${
              passed ? 'text-success-green' : 'text-red-500'
            }`}>
              {finalScore}%
            </div>
            <p className="text-gray-600">
              You answered {correctCount} out of {questions.length} questions correctly
            </p>
          </div>

          {passed ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-medium">
                Congratulations! You passed the quiz with a score of {finalScore}%.
              </p>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 font-medium">
                You didn't pass this time. The passing score is {quiz.passingScore}%. 
                Keep studying and try again!
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => setLocation("/dashboard")} variant="outline">
              Back to Dashboard
            </Button>
            <Button onClick={() => window.location.reload()} className="bg-medical-blue hover:bg-deep-blue">
              Retake Quiz
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const questions = quiz.questions as any[];
  const currentQuestionData = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quiz Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-neutral-dark">{quiz.title}</h1>
              <p className="text-gray-600">{quiz.description}</p>
            </div>
            {quiz.timeLimit && (
              <div className="text-right">
                <div className="text-sm text-gray-600">Time Remaining</div>
                <div className={`text-xl font-bold ${timeRemaining < 300 ? 'text-red-600' : 'text-neutral-dark'}`}>
                  {formatTime(timeRemaining)}
                </div>
              </div>
            )}
          </div>
          
          <ProgressBar progress={progress} showLabel />
          
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
        </div>

        {/* Quiz Question */}
        <QuizQuestion
          question={currentQuestionData}
          onAnswer={handleAnswerQuestion}
          onNext={handleNextQuestion}
          onPrevious={handlePreviousQuestion}
          showPrevious={currentQuestion > 0}
          isLastQuestion={currentQuestion === questions.length - 1}
        />

        {/* Quiz Navigation */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="font-semibold text-neutral-dark mb-4">Question Navigator</h3>
            <div className="grid grid-cols-10 gap-2">
              {questions.map((_, index) => (
                <Button
                  key={index}
                  size="sm"
                  variant={
                    index === currentQuestion ? "default" :
                    answers[index] ? "secondary" : "outline"
                  }
                  className={`w-8 h-8 p-0 ${
                    index === currentQuestion ? "bg-medical-blue" :
                    answers[index] ? "bg-success-green text-white" : ""
                  }`}
                  onClick={() => setCurrentQuestion(index)}
                >
                  {index + 1}
                </Button>
              ))}
            </div>
            <div className="flex items-center space-x-6 mt-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-success-green rounded"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-medical-blue rounded"></div>
                <span>Current</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border border-gray-300 rounded"></div>
                <span>Unanswered</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
