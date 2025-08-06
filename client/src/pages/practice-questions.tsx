import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, ChevronLeft, ChevronRight, Bookmark, BookmarkCheck } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { ThemeSelector } from "@/components/ThemeSelector";
import { useTheme } from "@/contexts/ThemeContext";
import type { Question } from "@shared/schema";

interface QuestionWithProgress extends Question {
  userAnswer?: string;
  isAnswered?: boolean;
  isCorrect?: boolean;
  showExplanation?: boolean;
}

interface PassageGroup {
  passageId: string;
  passageText: string;
  questions: QuestionWithProgress[];
}

interface PracticeQuestionsProps {
  params: {
    topicId?: string;
    exam?: string;
  };
}

export default function PracticeQuestions({ params }: PracticeQuestionsProps) {
  const topicId = params?.topicId || 'ati-teas-7-mathematics';
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionsWithProgress, setQuestionsWithProgress] = useState<QuestionWithProgress[]>([]);
  const [passageGroups, setPassageGroups] = useState<PassageGroup[]>([]);
  const [currentPassageIndex, setCurrentPassageIndex] = useState(0);
  const [currentPassageQuestionIndex, setCurrentPassageQuestionIndex] = useState(0);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<number>>(new Set());
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { currentTheme } = useTheme();
  
  // Check if this is a reading practice (passage-based questions)
  const isReadingPractice = topicId.includes('reading-practice');

  // Fetch questions and progress
  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/questions', topicId],
    queryFn: async () => {
      const response = await apiRequest('GET', `/api/questions/${topicId}`);
      if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 401) {
          throw new Error('Authentication required');
        } else if (response.status === 403) {
          throw new Error(`Payment required: ${errorData.message}`);
        }
        throw new Error(errorData.message || 'Failed to load questions');
      }
      return response.json();
    },
  });

  // Submit answer mutation
  const submitAnswerMutation = useMutation({
    mutationFn: async ({ questionId, selectedAnswer }: { questionId: number; selectedAnswer: string }) => {
      const response = await apiRequest('POST', `/api/questions/${questionId}/answer`, {
        selectedAnswer,
      });
      return response.json();
    },
    onError: (error: Error) => {
      if (error.message.includes('Authentication required')) {
        toast({
          title: "Login Required",
          description: "Please log in to continue",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);
      } else if (error.message.includes('Payment required')) {
        toast({
          title: "Payment Required",
          description: "Please enroll in a course to access practice questions",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/register?package=3-month";
        }, 2000);
      } else {
        toast({
          title: "Error",
          description: "Failed to submit answer",
          variant: "destructive",
        });
      }
    },
  });

  // Mark explanation as viewed mutation
  const markExplanationViewedMutation = useMutation({
    mutationFn: async (questionId: number) => {
      const response = await apiRequest('POST', `/api/questions/${questionId}/explanation-viewed`);
      return response.json();
    },
  });

  // Toggle bookmark mutation
  const toggleBookmarkMutation = useMutation({
    mutationFn: async ({ questionId, notes }: { questionId: number; notes?: string }) => {
      const response = await apiRequest('POST', `/api/bookmarks/${questionId}`, { notes });
      return response.json();
    },
    onSuccess: (data, variables) => {
      setBookmarkedQuestions(prev => {
        const newSet = new Set(prev);
        if (newSet.has(variables.questionId)) {
          newSet.delete(variables.questionId);
          toast({
            title: "Bookmark removed",
            description: "Question removed from bookmarks",
          });
        } else {
          newSet.add(variables.questionId);
          toast({
            title: "Bookmark added",
            description: "Question saved to bookmarks",
          });
        }
        return newSet;
      });
    },
  });

  // Initialize questions with progress
  useEffect(() => {
    if (data?.questions) {
      const questionsWithDefaults = data.questions.map((q: Question) => ({
        ...q,
        userAnswer: undefined,
        isAnswered: false,
        isCorrect: undefined,
        showExplanation: false,
      }));
      
      setQuestionsWithProgress(questionsWithDefaults);
      
      // If this is reading practice, group questions by passage
      if (isReadingPractice) {
        const grouped = questionsWithDefaults.reduce((acc: { [key: string]: PassageGroup }, question: QuestionWithProgress) => {
          if (question.passageId && question.passageText) {
            if (!acc[question.passageId]) {
              acc[question.passageId] = {
                passageId: question.passageId,
                passageText: question.passageText,
                questions: []
              };
            }
            acc[question.passageId].questions.push(question);
          } else {
            // For questions without passages, create individual groups
            const individualId = `question-${question.id}`;
            acc[individualId] = {
              passageId: individualId,
              passageText: '',
              questions: [question]
            };
          }
          return acc;
        }, {});
        
        setPassageGroups(Object.values(grouped));
      }
      
      // Check bookmark status for all questions
      data.questions.forEach(async (q: Question) => {
        try {
          const response = await fetch(`/api/bookmarks/${q.id}/status`);
          const { isBookmarked } = await response.json();
          if (isBookmarked) {
            setBookmarkedQuestions(prev => new Set(Array.from(prev).concat([q.id])));
          }
        } catch (error) {
          console.error('Failed to check bookmark status:', error);
        }
      });
    }
  }, [data, isReadingPractice]);

  // Get current question based on whether it's reading practice or not
  const currentQuestion = isReadingPractice && passageGroups.length > 0 
    ? passageGroups[currentPassageIndex]?.questions[currentPassageQuestionIndex]
    : questionsWithProgress[currentQuestionIndex];
  
  const currentPassage = isReadingPractice && passageGroups.length > 0 
    ? passageGroups[currentPassageIndex]
    : null;

  const handleAnswerSelect = async (answer: string) => {
    if (!currentQuestion || currentQuestion.isAnswered) return;

    const startTime = Date.now();

    // Submit answer to server
    const result = await submitAnswerMutation.mutateAsync({
      questionId: currentQuestion.id,
      selectedAnswer: answer,
    });

    const timeSpent = Date.now() - startTime;

    // Update gamification progress
    try {
      await apiRequest('POST', '/api/gamification/question-progress', {
        isCorrect: result.isCorrect,
        timeSpent: timeSpent
      });
    } catch (error) {
      console.warn('Failed to update gamification progress:', error);
    }

    // Update local state
    const updatedQuestions = [...questionsWithProgress];
    const questionIndex = updatedQuestions.findIndex(q => q.id === currentQuestion.id);
    if (questionIndex !== -1) {
      updatedQuestions[questionIndex] = {
        ...currentQuestion,
        userAnswer: answer,
        isAnswered: true,
        isCorrect: result.isCorrect,
      };
      setQuestionsWithProgress(updatedQuestions);
    }

    // Update passage groups if reading practice
    if (isReadingPractice && passageGroups.length > 0) {
      const updatedPassageGroups = [...passageGroups];
      const passageGroup = updatedPassageGroups[currentPassageIndex];
      if (passageGroup) {
        const questionIndex = passageGroup.questions.findIndex(q => q.id === currentQuestion.id);
        if (questionIndex !== -1) {
          passageGroup.questions[questionIndex] = {
            ...currentQuestion,
            userAnswer: answer,
            isAnswered: true,
            isCorrect: result.isCorrect,
          };
          setPassageGroups(updatedPassageGroups);
        }
      }
    }
  };

  const handleShowExplanation = async () => {
    if (!currentQuestion || currentQuestion.showExplanation) return;

    // Mark explanation as viewed
    await markExplanationViewedMutation.mutateAsync(currentQuestion.id);

    // Update local state
    const updatedQuestions = [...questionsWithProgress];
    updatedQuestions[currentQuestionIndex] = {
      ...currentQuestion,
      showExplanation: true,
    };
    setQuestionsWithProgress(updatedQuestions);
  };

  const handleNextQuestion = () => {
    if (isReadingPractice && passageGroups.length > 0) {
      const currentPassageQuestions = passageGroups[currentPassageIndex]?.questions || [];
      if (currentPassageQuestionIndex < currentPassageQuestions.length - 1) {
        // Move to next question in same passage
        setCurrentPassageQuestionIndex(currentPassageQuestionIndex + 1);
      } else if (currentPassageIndex < passageGroups.length - 1) {
        // Move to first question of next passage
        setCurrentPassageIndex(currentPassageIndex + 1);
        setCurrentPassageQuestionIndex(0);
      }
    } else {
      if (currentQuestionIndex < questionsWithProgress.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }
    }
  };

  const handlePreviousQuestion = () => {
    if (isReadingPractice && passageGroups.length > 0) {
      if (currentPassageQuestionIndex > 0) {
        // Move to previous question in same passage
        setCurrentPassageQuestionIndex(currentPassageQuestionIndex - 1);
      } else if (currentPassageIndex > 0) {
        // Move to last question of previous passage
        setCurrentPassageIndex(currentPassageIndex - 1);
        setCurrentPassageQuestionIndex(passageGroups[currentPassageIndex - 1]?.questions.length - 1 || 0);
      }
    } else {
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(currentQuestionIndex - 1);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error || !data?.questions || data.questions.length === 0) {
    return (
      <div className="min-h-screen bg-slate-900 p-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">No Questions Available</h2>
              <p className="text-gray-400 mb-6">
                Questions for this topic haven't been uploaded yet. Please check back later.
              </p>
              <Button 
                onClick={() => window.history.back()}
                className="bg-teal-600 hover:bg-teal-700"
              >
                Go Back
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Calculate progress from local state when server progress is not available
  const getLocalProgress = () => {
    const attempted = questionsWithProgress.filter(q => q.isAnswered).length;
    const correct = questionsWithProgress.filter(q => q.isCorrect === true).length;
    const total = questionsWithProgress.length;
    
    // Use server progress if available, otherwise fall back to local tracking
    if (data?.progress && data.progress.attempted > 0) {
      return {
        attempted: data.progress.attempted,
        correct: data.progress.correct,
        total: data.progress.total
      };
    }
    
    return { attempted, correct, total };
  };
  
  const localProgress = getLocalProgress();
  const progressPercentage = localProgress.total > 0 ? (localProgress.attempted / localProgress.total) * 100 : 0;
  
  // Calculate current question position for display
  const getCurrentQuestionPosition = () => {
    if (isReadingPractice && passageGroups.length > 0) {
      let totalQuestions = 0;
      for (let i = 0; i < currentPassageIndex; i++) {
        totalQuestions += passageGroups[i]?.questions.length || 0;
      }
      return totalQuestions + currentPassageQuestionIndex + 1;
    }
    return currentQuestionIndex + 1;
  };

  return (
    <div 
      className={`min-h-screen p-4 ${currentTheme.spacing.compact ? 'compact-spacing' : ''}`}
      style={{ backgroundColor: currentTheme.colors.background }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold" style={{ color: currentTheme.colors.text }}>
              {isReadingPractice ? 'ATI TEAS 7 Reading' : 'ATI TEAS 7 Mathematics'}
            </h1>
            <ThemeSelector />
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-green-600 border-green-600">
              Question {getCurrentQuestionPosition()} of {questionsWithProgress.length}
            </Badge>
            {isReadingPractice && currentPassage && (
              <Badge variant="outline" className="text-green-600 border-green-600">
                Passage {currentPassageIndex + 1} - Question {currentPassageQuestionIndex + 1} of {currentPassage.questions.length}
              </Badge>
            )}
            <div className="flex-1">
              <Progress value={progressPercentage} className="h-2" />
              <p className="text-sm text-gray-400 mt-1">
                {localProgress.correct} correct out of {localProgress.attempted} attempted
              </p>
            </div>
          </div>
        </div>

        {/* Passage Card (for reading comprehension) */}
        {isReadingPractice && currentPassage && currentPassage.passageText && (
          <Card className="practice-question-card mb-6">
            <CardHeader>
              <CardTitle className="text-xl theme-text">
                Reading Passage {currentPassageIndex + 1}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="theme-text-secondary leading-relaxed whitespace-pre-line">
                {currentPassage.passageText}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Question Card */}
        {currentQuestion && (
          <Card className="practice-question-card mb-6">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl theme-text">
                    {isReadingPractice ? `Question ${currentPassageQuestionIndex + 1}` : `Question ${getCurrentQuestionPosition()}`}
                  </CardTitle>
                  <Badge className="w-fit mt-2" variant={
                    currentQuestion.difficulty === 'easy' ? 'default' :
                    currentQuestion.difficulty === 'medium' ? 'secondary' :
                    'destructive'
                  }>
                    {currentQuestion.difficulty}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleBookmarkMutation.mutate({ questionId: currentQuestion.id })}
                  disabled={toggleBookmarkMutation.isPending}
                  className="text-yellow-400 hover:text-yellow-300"
                >
                  {bookmarkedQuestions.has(currentQuestion.id) ? (
                    <BookmarkCheck className="h-5 w-5 fill-current" />
                  ) : (
                    <Bookmark className="h-5 w-5" />
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-lg theme-text mb-6">{currentQuestion.questionText}</p>

              {/* Options */}
              <div className="space-y-3">
                {(() => {
                  // Normalize answers for comparison - declare outside map
                  const normalizeAnswer = (answer: string) => {
                    if (answer.match(/^[A-D]$/i)) {
                      return String(answer.toUpperCase().charCodeAt(0) - 64); // A->1, B->2, etc.
                    }
                    if (answer.match(/^[0-3]$/)) {
                      return String(parseInt(answer) + 1); // 0->1, 1->2, etc.
                    }
                    return answer;
                  };
                  
                  const normalizedCorrectAnswer = normalizeAnswer(currentQuestion.correctAnswer);
                  const normalizedUserAnswer = currentQuestion.userAnswer ? normalizeAnswer(currentQuestion.userAnswer) : '';
                  
                  return (currentQuestion.options as string[]).map((optionText, index) => {
                    const optionIndex = index + 1; // Options are numbered 1, 2, 3, 4
                    
                    return (
                      <button
                        key={`option-${index}-${optionIndex}`}
                        onClick={() => handleAnswerSelect(optionIndex.toString())}
                        disabled={currentQuestion.isAnswered}
                        className={`practice-option w-full text-left p-4 rounded-lg transition-colors ${
                          !currentQuestion.isAnswered
                            ? ''
                            : normalizedUserAnswer === optionIndex.toString()
                            ? currentQuestion.isCorrect
                              ? 'correct'
                              : 'incorrect'
                            : normalizedCorrectAnswer === optionIndex.toString()
                            ? 'correct'
                            : ''
                        }${normalizedUserAnswer === optionIndex.toString() && !currentQuestion.isAnswered ? ' selected' : ''}`}
                      >
                        <div className="flex items-center justify-between">
                          <span>
                            <span className="font-semibold mr-2">{optionIndex}.</span>
                            {optionText}
                          </span>
                          {currentQuestion.isAnswered && (
                            <>
                              {normalizedUserAnswer === optionIndex.toString() && (
                                currentQuestion.isCorrect ? (
                                  <CheckCircle className="h-5 w-5 text-green-500" />
                                ) : (
                                  <XCircle className="h-5 w-5 text-red-500" />
                                )
                              )}
                              {normalizedCorrectAnswer === optionIndex.toString() && normalizedUserAnswer !== optionIndex.toString() && (
                                <CheckCircle className="h-5 w-5 text-green-500" />
                              )}
                            </>
                          )}
                        </div>
                      </button>
                    );
                  });
                })()}
              </div>

              {/* Result and Explanation */}
              {currentQuestion.isAnswered && (
                <div className="explanation-card mt-6 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    {currentQuestion.isCorrect ? (
                      <>
                        <CheckCircle className="h-6 w-6 theme-success" />
                        <span className="theme-success font-semibold">Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-6 w-6 theme-error" />
                        <span className="theme-error font-semibold">Incorrect</span>
                      </>
                    )}
                  </div>
                  <p className="theme-text mb-3">
                    {(() => {
                      const normalizeAnswer = (answer: string) => {
                        if (answer.match(/^[A-D]$/i)) {
                          return String(answer.toUpperCase().charCodeAt(0) - 64);
                        }
                        if (answer.match(/^[0-3]$/)) {
                          return String(parseInt(answer) + 1);
                        }
                        return answer;
                      };
                      const normalizedCorrectAnswer = normalizeAnswer(currentQuestion.correctAnswer);
                      return (
                        <>
                          The correct answer is: <strong>{normalizedCorrectAnswer}. {(currentQuestion.options as string[])[parseInt(normalizedCorrectAnswer) - 1]}</strong>
                        </>
                      );
                    })()}
                  </p>
                  
                  {!currentQuestion.showExplanation ? (
                    <Button
                      variant="link"
                      onClick={handleShowExplanation}
                      className="theme-info p-0"
                      style={{ color: currentTheme.colors.info }}
                    >
                      Show explanation
                    </Button>
                  ) : (
                    <div 
                      className="mt-3 p-3 rounded"
                      style={{ backgroundColor: currentTheme.colors.background }}
                    >
                      <p className="theme-text-secondary">{currentQuestion.explanation}</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            onClick={handlePreviousQuestion}
            disabled={isReadingPractice ? 
              (currentPassageIndex === 0 && currentPassageQuestionIndex === 0) : 
              currentQuestionIndex === 0
            }
            variant="outline"
            className="btn-secondary"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Previous
          </Button>
          <Button
            onClick={handleNextQuestion}
            disabled={isReadingPractice ? 
              (currentPassageIndex === passageGroups.length - 1 && 
               currentPassageQuestionIndex === (passageGroups[currentPassageIndex]?.questions.length || 1) - 1) :
              currentQuestionIndex === questionsWithProgress.length - 1
            }
            className="btn-primary"
          >
            Next
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}