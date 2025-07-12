import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Plus, Edit, Trash2, ArrowLeft, FileText } from "lucide-react";
import { Link } from "wouter";
import type { Course, Quiz, InsertQuiz } from "@shared/schema";

const quizFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  courseId: z.number().nullable(),
  timeLimit: z.number().min(1, "Time limit must be at least 1 minute").nullable(),
  questionCount: z.number().min(1, "Must have at least 1 question"),
  passingScore: z.number().min(1).max(100, "Passing score must be between 1-100"),
  questions: z.string().min(1, "Questions JSON is required"),
});

type QuizFormData = z.infer<typeof quizFormSchema>;

export default function AdminQuizzes() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState<Quiz | null>(null);
  const { toast } = useToast();

  const { data: quizzes = [], isLoading: quizzesLoading } = useQuery<Quiz[]>({
    queryKey: ["/api/admin/quizzes"],
  });

  const { data: courses = [] } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const createQuizMutation = useMutation({
    mutationFn: async (data: QuizFormData) => {
      let parsedQuestions;
      try {
        parsedQuestions = JSON.parse(data.questions);
      } catch (error) {
        throw new Error("Invalid JSON format for questions");
      }

      const quizData: InsertQuiz = {
        title: data.title,
        description: data.description,
        courseId: data.courseId,
        timeLimit: data.timeLimit,
        questionCount: data.questionCount,
        passingScore: data.passingScore,
        questions: parsedQuestions,
      };

      return await apiRequest("POST", "/api/admin/quizzes", quizData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/quizzes"] });
      setIsCreateDialogOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Quiz created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create quiz",
        variant: "destructive",
      });
    },
  });

  const updateQuizMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<QuizFormData> }) => {
      let processedData = { ...data };
      if (data.questions) {
        try {
          processedData.questions = JSON.parse(data.questions);
        } catch (error) {
          throw new Error("Invalid JSON format for questions");
        }
      }

      return await apiRequest("PUT", `/api/admin/quizzes/${id}`, processedData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/quizzes"] });
      setEditingQuiz(null);
      form.reset();
      toast({
        title: "Success",
        description: "Quiz updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update quiz",
        variant: "destructive",
      });
    },
  });

  const deleteQuizMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("DELETE", `/api/admin/quizzes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/quizzes"] });
      toast({
        title: "Success",
        description: "Quiz deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete quiz",
        variant: "destructive",
      });
    },
  });

  const form = useForm<QuizFormData>({
    resolver: zodResolver(quizFormSchema),
    defaultValues: {
      title: "",
      description: "",
      courseId: null,
      timeLimit: 60,
      questionCount: 10,
      passingScore: 75,
      questions: "",
    },
  });

  const onSubmit = (data: QuizFormData) => {
    if (editingQuiz) {
      updateQuizMutation.mutate({ id: editingQuiz.id, data });
    } else {
      createQuizMutation.mutate(data);
    }
  };

  const handleEdit = (quiz: Quiz) => {
    setEditingQuiz(quiz);
    form.reset({
      title: quiz.title,
      description: quiz.description,
      courseId: quiz.courseId,
      timeLimit: quiz.timeLimit,
      questionCount: quiz.questionCount,
      passingScore: quiz.passingScore,
      questions: JSON.stringify(quiz.questions, null, 2),
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this quiz?")) {
      deleteQuizMutation.mutate(id);
    }
  };

  const sampleQuestions = JSON.stringify([
    {
      id: 1,
      question: "What is the normal range for adult heart rate?",
      options: [
        { id: "a", text: "40-60 bpm", explanation: "This is too low for a normal adult heart rate" },
        { id: "b", text: "60-100 bpm", explanation: "Correct! This is the normal resting heart rate range for adults" },
        { id: "c", text: "100-120 bpm", explanation: "This is considered tachycardia" },
        { id: "d", text: "120-140 bpm", explanation: "This is significantly elevated" }
      ],
      correctAnswer: "b",
      rationale: "The normal resting heart rate for adults is 60-100 beats per minute. Rates below 60 may indicate bradycardia, while rates above 100 may indicate tachycardia."
    },
    {
      id: 2,
      question: "Which nursing intervention is priority for a patient with pneumonia?",
      options: [
        { id: "a", text: "Monitor vital signs", explanation: "Important but not the priority" },
        { id: "b", text: "Encourage fluid intake", explanation: "Important for thinning secretions but not priority" },
        { id: "c", text: "Maintain airway patency", explanation: "Correct! Airway is always the priority in ABC (Airway, Breathing, Circulation)" },
        { id: "d", text: "Administer antibiotics", explanation: "Important treatment but airway comes first" }
      ],
      correctAnswer: "c",
      rationale: "Using the ABC priority framework (Airway, Breathing, Circulation), maintaining airway patency is always the first priority for any respiratory condition."
    }
  ], null, 2);

  if (quizzesLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-teal-100 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Link href="/admin">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Admin
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-brand-navy mb-2">Quiz Management</h1>
          <p className="text-brand-navy opacity-75">Upload and manage practice tests and exams</p>
        </div>
        
        <Dialog open={isCreateDialogOpen || !!editingQuiz} onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false);
            setEditingQuiz(null);
            form.reset();
          }
        }}>
          <DialogTrigger asChild>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Quiz
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-white shadow-2xl border-0">
            <DialogHeader>
              <DialogTitle>
                {editingQuiz ? "Edit Quiz" : "Create New Quiz"}
              </DialogTitle>
              <DialogDescription>
                {editingQuiz ? "Update quiz information and questions." : "Create a new practice quiz with questions and settings."}
              </DialogDescription>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quiz Title</FormLabel>
                      <FormControl>
                        <Input placeholder="NCLEX-RN Practice Test #1" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Comprehensive practice test covering..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="courseId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Associated Course (Optional)</FormLabel>
                        <Select onValueChange={(value) => field.onChange(value === "none" ? null : Number(value))} value={field.value?.toString() || "none"}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select course" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="none">No Course</SelectItem>
                            {courses.map((course) => (
                              <SelectItem key={course.id} value={course.id.toString()}>
                                {course.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="timeLimit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Time Limit (minutes)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="60"
                            {...field} 
                            onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : null)}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="questionCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Number of Questions</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            {...field} 
                            onChange={(e) => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="passingScore"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Passing Score (%)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            {...field} 
                            onChange={(e) => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="questions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Questions (JSON Format)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder={`Enter questions in JSON format...`}
                          className="min-h-[300px] font-mono text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                      <div className="text-xs text-brand-navy opacity-60 mt-2">
                        <Button
                          type="button"
                          variant="link"
                          className="p-0 h-auto text-xs"
                          onClick={() => form.setValue("questions", sampleQuestions)}
                        >
                          Use sample format
                        </Button>
                      </div>
                    </FormItem>
                  )}
                />

                <div className="flex justify-end space-x-2 pt-6 border-t border-gray-200">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setIsCreateDialogOpen(false);
                      setEditingQuiz(null);
                      form.reset();
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={createQuizMutation.isPending || updateQuizMutation.isPending}
                    className="bg-brand-teal hover:bg-brand-teal/90"
                  >
                    {editingQuiz ? "Update Quiz" : "Create Quiz"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6">
        {quizzes.map((quiz) => (
          <Card key={quiz.id} className="hover:shadow-lg transition-shadow bg-white border-gray-200">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2 flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    {quiz.title}
                  </CardTitle>
                  <CardDescription className="mb-4">{quiz.description}</CardDescription>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">{quiz.questionCount} Questions</Badge>
                    <Badge variant="outline">{quiz.passingScore}% to Pass</Badge>
                    {quiz.timeLimit && <Badge variant="outline">{quiz.timeLimit} min</Badge>}
                    {quiz.courseId && (
                      <Badge variant="outline">
                        Course: {courses.find(c => c.id === quiz.courseId)?.title || "Unknown"}
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(quiz)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(quiz.id)}
                    disabled={deleteQuizMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}

        {quizzes.length === 0 && (
          <Card className="bg-white border-gray-200">
            <CardContent className="text-center py-12">
              <FileText className="h-12 w-12 text-brand-teal opacity-60 mx-auto mb-4" />
              <p className="text-brand-navy opacity-60 mb-4">No quizzes found</p>
              <Button onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Quiz
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="mt-12">
        <Card className="bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-brand-navy">Quiz Upload Instructions</CardTitle>
            <CardDescription>How to format your quiz questions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm space-y-2">
              <p><strong className="text-brand-navy">Required JSON Structure:</strong></p>
              <ul className="list-disc list-inside space-y-1 text-brand-navy opacity-75">
                <li>Each question must have: id, question, options array, correctAnswer, rationale</li>
                <li>Each option must have: id, text, explanation</li>
                <li>correctAnswer should match one of the option ids</li>
                <li>Use the "Use sample format" button to see a complete example</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}