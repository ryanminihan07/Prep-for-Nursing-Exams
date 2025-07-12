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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Plus, Edit, Trash2, ArrowLeft, FileText, Upload, Download } from "lucide-react";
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
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [parsedQuestions, setParsedQuestions] = useState<any[]>([]);
  const [uploadMethod, setUploadMethod] = useState<'manual' | 'file'>('manual');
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

  // File upload and parsing functions
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadedFile(file);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      try {
        parseFileContent(content, file.type);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to parse the uploaded file. Please check the format.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
  };

  const parseFileContent = (content: string, fileType: string) => {
    let questions: any[] = [];
    
    if (fileType === 'application/json' || content.trim().startsWith('{') || content.trim().startsWith('[')) {
      // JSON format
      questions = JSON.parse(content);
    } else if (fileType === 'text/csv' || content.includes(',')) {
      // CSV format
      questions = parseCSV(content);
    } else {
      // Text format
      questions = parseTextFormat(content);
    }
    
    setParsedQuestions(questions);
    form.setValue("questions", JSON.stringify(questions, null, 2));
    form.setValue("questionCount", questions.length);
    
    toast({
      title: "Success",
      description: `Parsed ${questions.length} questions from file`,
    });
  };

  const parseCSV = (content: string) => {
    const lines = content.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    
    return lines.slice(1).map((line, index) => {
      const values = line.split(',').map(v => v.trim());
      const question = values[0];
      const optionA = values[1];
      const optionB = values[2];
      const optionC = values[3];
      const optionD = values[4];
      const correctAnswer = values[5]?.toLowerCase();
      const rationale = values[6] || "No explanation provided";
      
      return {
        id: index + 1,
        question: question,
        options: [
          { id: "a", text: optionA, explanation: correctAnswer === "a" ? "Correct answer" : "Incorrect" },
          { id: "b", text: optionB, explanation: correctAnswer === "b" ? "Correct answer" : "Incorrect" },
          { id: "c", text: optionC, explanation: correctAnswer === "c" ? "Correct answer" : "Incorrect" },
          { id: "d", text: optionD, explanation: correctAnswer === "d" ? "Correct answer" : "Incorrect" }
        ],
        correctAnswer: correctAnswer,
        rationale: rationale
      };
    });
  };

  const parseTextFormat = (content: string) => {
    const sections = content.split(/\n\s*\n/).filter(section => section.trim());
    
    return sections.map((section, index) => {
      const lines = section.split('\n').filter(line => line.trim());
      const question = lines[0];
      
      const options = [];
      const optionLines = lines.slice(1).filter(line => /^[A-D][\.\)]/.test(line.trim()));
      
      optionLines.forEach(line => {
        const match = line.match(/^([A-D])[\.\)]\s*(.+)$/);
        if (match) {
          options.push({
            id: match[1].toLowerCase(),
            text: match[2].trim(),
            explanation: "Standard explanation"
          });
        }
      });
      
      const correctLine = lines.find(line => line.toLowerCase().includes('correct') || line.toLowerCase().includes('answer'));
      const correctAnswer = correctLine ? correctLine.match(/[A-D]/i)?.[0]?.toLowerCase() : "a";
      
      return {
        id: index + 1,
        question: question,
        options: options,
        correctAnswer: correctAnswer,
        rationale: "Please add detailed explanation"
      };
    });
  };

  const downloadTemplate = (format: 'csv' | 'json' | 'txt') => {
    let content = '';
    let filename = '';
    let mimeType = '';
    
    if (format === 'csv') {
      content = 'Question,Option A,Option B,Option C,Option D,Correct Answer,Rationale\n';
      content += '"What is the normal range for adult heart rate?","40-60 bpm","60-100 bpm","100-120 bpm","120-140 bpm","b","The normal resting heart rate for adults is 60-100 beats per minute."\n';
      content += '"Which nursing intervention is priority for a patient with pneumonia?","Monitor vital signs","Encourage fluid intake","Maintain airway patency","Administer antibiotics","c","Using the ABC priority framework, maintaining airway patency is always the first priority."';
      filename = 'quiz_template.csv';
      mimeType = 'text/csv';
    } else if (format === 'json') {
      content = JSON.stringify(sampleQuestions, null, 2);
      filename = 'quiz_template.json';
      mimeType = 'application/json';
    } else if (format === 'txt') {
      content = `What is the normal range for adult heart rate?
A. 40-60 bpm
B. 60-100 bpm
C. 100-120 bpm
D. 120-140 bpm
Correct Answer: B
Rationale: The normal resting heart rate for adults is 60-100 beats per minute.

Which nursing intervention is priority for a patient with pneumonia?
A. Monitor vital signs
B. Encourage fluid intake
C. Maintain airway patency
D. Administer antibiotics
Correct Answer: C
Rationale: Using the ABC priority framework, maintaining airway patency is always the first priority.`;
      filename = 'quiz_template.txt';
      mimeType = 'text/plain';
    }
    
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sampleQuestions = [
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
  ];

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
            <Button onClick={() => {
              setIsCreateDialogOpen(true);
              setUploadMethod('manual');
            }}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Quiz
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50 shadow-2xl border-0">
            <DialogHeader>
              <DialogTitle className="text-brand-navy">
                {editingQuiz ? "Edit Quiz" : "Create New Quiz"}
              </DialogTitle>
              <DialogDescription className="text-brand-navy opacity-75">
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

                <div className="space-y-4">
                  <FormLabel>Questions</FormLabel>
                  <Tabs value={uploadMethod} onValueChange={(value) => setUploadMethod(value as 'manual' | 'file')}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="manual">Manual Entry</TabsTrigger>
                      <TabsTrigger value="file">File Upload</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="manual" className="space-y-4">
                      <FormField
                        control={form.control}
                        name="questions"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Questions (JSON Format)</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Enter questions in JSON format..."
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
                                onClick={() => form.setValue("questions", JSON.stringify(sampleQuestions, null, 2))}
                              >
                                Use sample format
                              </Button>
                            </div>
                          </FormItem>
                        )}
                      />
                    </TabsContent>
                    
                    <TabsContent value="file" className="space-y-4">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Upload Questions File</p>
                            <p className="text-xs text-brand-navy opacity-60">
                              Supported formats: JSON, CSV, TXT
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => downloadTemplate('csv')}
                            >
                              <Download className="h-4 w-4 mr-1" />
                              CSV
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => downloadTemplate('json')}
                            >
                              <Download className="h-4 w-4 mr-1" />
                              JSON
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => downloadTemplate('txt')}
                            >
                              <Download className="h-4 w-4 mr-1" />
                              TXT
                            </Button>
                          </div>
                        </div>
                        
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <div className="space-y-2">
                            <p className="text-sm font-medium">Choose a file or drag and drop</p>
                            <p className="text-xs text-gray-500">JSON, CSV, or TXT files accepted</p>
                          </div>
                          <input
                            type="file"
                            accept=".json,.csv,.txt"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="file-upload"
                          />
                          <label
                            htmlFor="file-upload"
                            className="inline-block mt-4 px-4 py-2 bg-brand-teal text-white rounded-md cursor-pointer hover:bg-brand-teal/90 transition-colors"
                          >
                            Select File
                          </label>
                        </div>
                        
                        {uploadedFile && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-green-600" />
                              <span className="text-sm font-medium text-green-800">
                                {uploadedFile.name}
                              </span>
                            </div>
                            {parsedQuestions.length > 0 && (
                              <p className="text-sm text-green-700 mt-1">
                                Successfully parsed {parsedQuestions.length} questions
                              </p>
                            )}
                          </div>
                        )}
                        
                        <FormField
                          control={form.control}
                          name="questions"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preview (Auto-generated from file)</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Upload a file to see the preview..."
                                  className="min-h-[200px] font-mono text-sm"
                                  {...field}
                                  readOnly
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                <div className="flex justify-end space-x-2 pt-6 border-t border-gray-200">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setIsCreateDialogOpen(false);
                      setEditingQuiz(null);
                      setUploadedFile(null);
                      setParsedQuestions([]);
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

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Card className="bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-brand-navy">File Upload Formats</CardTitle>
            <CardDescription>Supported file formats for bulk question upload</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm space-y-3">
              <div>
                <p><strong className="text-brand-navy">CSV Format:</strong></p>
                <p className="text-brand-navy opacity-75">Question,Option A,Option B,Option C,Option D,Correct Answer,Rationale</p>
                <p className="text-xs text-brand-navy opacity-60">Download template above to see example</p>
              </div>
              <div>
                <p><strong className="text-brand-navy">Text Format:</strong></p>
                <p className="text-brand-navy opacity-75">Question followed by A. B. C. D. options, then "Correct Answer: X"</p>
                <p className="text-xs text-brand-navy opacity-60">Separate each question with blank lines</p>
              </div>
              <div>
                <p><strong className="text-brand-navy">JSON Format:</strong></p>
                <p className="text-brand-navy opacity-75">Complete structured format with detailed explanations</p>
                <p className="text-xs text-brand-navy opacity-60">Best for detailed questions with explanations</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-brand-navy">Upload Instructions</CardTitle>
            <CardDescription>How to prepare your question files</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm space-y-3">
              <div>
                <p><strong className="text-brand-navy">Step 1:</strong></p>
                <p className="text-brand-navy opacity-75">Download a template file using the buttons above</p>
              </div>
              <div>
                <p><strong className="text-brand-navy">Step 2:</strong></p>
                <p className="text-brand-navy opacity-75">Fill in your questions following the exact format</p>
              </div>
              <div>
                <p><strong className="text-brand-navy">Step 3:</strong></p>
                <p className="text-brand-navy opacity-75">Upload the file using the File Upload tab</p>
              </div>
              <div>
                <p><strong className="text-brand-navy">Step 4:</strong></p>
                <p className="text-brand-navy opacity-75">Review the auto-generated preview and create your quiz</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}