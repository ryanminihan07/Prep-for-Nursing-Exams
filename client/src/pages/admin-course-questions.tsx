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
import { Plus, Edit, Trash2, ArrowLeft, BookOpen, Upload, Download, FileText } from "lucide-react";
import { Link } from "wouter";
import type { Course, Question, InsertQuestion } from "@shared/schema";

const questionFormSchema = z.object({
  topicId: z.string().min(1, "Topic ID is required"),
  topicName: z.string().min(1, "Topic name is required"),
  category: z.string().min(1, "Category is required"),
  difficulty: z.enum(["easy", "medium", "hard"]),
  questionText: z.string().min(1, "Question text is required"),
  optionA: z.string().min(1, "Option A is required"),
  optionB: z.string().min(1, "Option B is required"),
  optionC: z.string().min(1, "Option C is required"),
  optionD: z.string().min(1, "Option D is required"),
  correctAnswer: z.enum(["a", "b", "c", "d"]),
  explanation: z.string().min(1, "Explanation is required"),
  orderIndex: z.number().min(0).default(0),
});

type QuestionFormData = z.infer<typeof questionFormSchema>;

export default function AdminCourseQuestions() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedPractice, setSelectedPractice] = useState<string | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [parsedQuestions, setParsedQuestions] = useState<any[]>([]);
  const [uploadMethod, setUploadMethod] = useState<'manual' | 'bulk'>('manual');
  const { toast } = useToast();

  const { data: courses = [] } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const { data: questions = [], isLoading: questionsLoading } = useQuery<Question[]>({
    queryKey: ["/api/questions"],
    enabled: !!selectedCourse,
  });

  const form = useForm<QuestionFormData>({
    resolver: zodResolver(questionFormSchema),
    defaultValues: {
      topicId: "",
      topicName: "",
      category: "",
      difficulty: "medium",
      questionText: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "a",
      explanation: "",
      orderIndex: 0,
    },
  });

  const createQuestionMutation = useMutation({
    mutationFn: async (data: QuestionFormData) => {
      const questionData: InsertQuestion = {
        ...data,
        product: selectedCourse?.category === "HESI A2 Entrance Exam Prep" ? "HESI" : 
                selectedCourse?.category === "ATI TEAS 7 Test Preparation" ? "TEAS" : "NCLEX",
        options: [
          { id: "a", text: data.optionA },
          { id: "b", text: data.optionB },
          { id: "c", text: data.optionC },
          { id: "d", text: data.optionD },
        ],
      };
      return await apiRequest("POST", "/api/questions", questionData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/questions"] });
      setIsCreateDialogOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Question created successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create question",
        variant: "destructive",
      });
    },
  });

  const updateQuestionMutation = useMutation({
    mutationFn: async (data: QuestionFormData) => {
      if (!editingQuestion) return;
      const questionData: Partial<InsertQuestion> = {
        ...data,
        options: [
          { id: "a", text: data.optionA },
          { id: "b", text: data.optionB },
          { id: "c", text: data.optionC },
          { id: "d", text: data.optionD },
        ],
      };
      return await apiRequest("PUT", `/api/questions/${editingQuestion.id}`, questionData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/questions"] });
      setEditingQuestion(null);
      form.reset();
      toast({
        title: "Success",
        description: "Question updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update question",
        variant: "destructive",
      });
    },
  });

  const deleteQuestionMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("DELETE", `/api/questions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/questions"] });
      toast({
        title: "Success",
        description: "Question deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete question",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: QuestionFormData) => {
    if (editingQuestion) {
      updateQuestionMutation.mutate(data);
    } else {
      createQuestionMutation.mutate(data);
    }
  };

  const handleEdit = (question: Question) => {
    setEditingQuestion(question);
    const options = question.options as any[];
    form.reset({
      topicId: question.topicId,
      topicName: question.topicName,
      category: question.category,
      difficulty: question.difficulty as "easy" | "medium" | "hard",
      questionText: question.questionText,
      optionA: options.find(o => o.id === "a")?.text || "",
      optionB: options.find(o => o.id === "b")?.text || "",
      optionC: options.find(o => o.id === "c")?.text || "",
      optionD: options.find(o => o.id === "d")?.text || "",
      correctAnswer: question.correctAnswer as "a" | "b" | "c" | "d",
      explanation: question.explanation,
      orderIndex: question.orderIndex,
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this question?")) {
      deleteQuestionMutation.mutate(id);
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
      questions = JSON.parse(content);
    } else if (fileType === 'text/csv' || content.includes(',')) {
      questions = parseCSV(content);
    } else {
      questions = parseTextFormat(content);
    }
    
    setParsedQuestions(questions);
    
    toast({
      title: "Success",
      description: `Parsed ${questions.length} questions from file`,
    });
  };

  const parseCSV = (content: string) => {
    const lines = content.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    
    return lines.slice(1).map((line, index) => {
      const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''));
      return {
        topicId: selectedCourse?.title.toLowerCase().replace(/\s+/g, '-') || 'general',
        topicName: selectedCourse?.title || 'General',
        category: selectedCourse?.category || 'nursing',
        difficulty: 'medium',
        questionText: values[0] || '',
        optionA: values[1] || '',
        optionB: values[2] || '',
        optionC: values[3] || '',
        optionD: values[4] || '',
        correctAnswer: values[5]?.toLowerCase() || 'a',
        explanation: values[6] || 'No explanation provided',
        orderIndex: index
      };
    });
  };

  const parseTextFormat = (content: string) => {
    const sections = content.split(/\n\s*\n/).filter(section => section.trim());
    
    return sections.map((section, index) => {
      const lines = section.split('\n').filter(line => line.trim());
      const questionText = lines[0];
      
      const options = ['', '', '', ''];
      const optionLines = lines.slice(1).filter(line => /^[A-D][\.\)]/.test(line.trim()));
      
      optionLines.forEach(line => {
        const match = line.match(/^([A-D])[\.\)]\s*(.+)$/);
        if (match) {
          const optionIndex = match[1].charCodeAt(0) - 'A'.charCodeAt(0);
          options[optionIndex] = match[2].trim();
        }
      });
      
      const correctLine = lines.find(line => line.toLowerCase().includes('correct') || line.toLowerCase().includes('answer'));
      const correctAnswer = correctLine ? correctLine.match(/[A-D]/i)?.[0]?.toLowerCase() : 'a';
      
      return {
        topicId: selectedCourse?.title.toLowerCase().replace(/\s+/g, '-') || 'general',
        topicName: selectedCourse?.title || 'General',
        category: selectedCourse?.category || 'nursing',
        difficulty: 'medium',
        questionText: questionText,
        optionA: options[0],
        optionB: options[1],
        optionC: options[2],
        optionD: options[3],
        correctAnswer: correctAnswer,
        explanation: 'Please add detailed explanation',
        orderIndex: index
      };
    });
  };

  const downloadTemplate = (format: 'csv' | 'json' | 'txt') => {
    let content = '';
    let filename = '';
    let mimeType = '';
    
    if (format === 'csv') {
      content = 'Question,Option A,Option B,Option C,Option D,Correct Answer,Explanation\n';
      content += '"What is the normal range for adult heart rate?","40-60 bpm","60-100 bpm","100-120 bpm","120-140 bpm","b","The normal resting heart rate for adults is 60-100 beats per minute."\n';
      content += '"Which nursing intervention is priority for a patient with pneumonia?","Monitor vital signs","Encourage fluid intake","Maintain airway patency","Administer antibiotics","c","Using the ABC priority framework, maintaining airway patency is always the first priority."';
      filename = 'questions_template.csv';
      mimeType = 'text/csv';
    } else if (format === 'json') {
      const sampleData = [
        {
          topicId: "sample-topic",
          topicName: "Sample Topic",
          category: "nursing",
          difficulty: "medium",
          questionText: "What is the normal range for adult heart rate?",
          optionA: "40-60 bpm",
          optionB: "60-100 bpm",
          optionC: "100-120 bpm",
          optionD: "120-140 bpm",
          correctAnswer: "b",
          explanation: "The normal resting heart rate for adults is 60-100 beats per minute.",
          orderIndex: 0
        }
      ];
      content = JSON.stringify(sampleData, null, 2);
      filename = 'questions_template.json';
      mimeType = 'application/json';
    } else if (format === 'txt') {
      content = `What is the normal range for adult heart rate?
A. 40-60 bpm
B. 60-100 bpm
C. 100-120 bpm
D. 120-140 bpm
Correct Answer: B
Explanation: The normal resting heart rate for adults is 60-100 beats per minute.

Which nursing intervention is priority for a patient with pneumonia?
A. Monitor vital signs
B. Encourage fluid intake
C. Maintain airway patency
D. Administer antibiotics
Correct Answer: C
Explanation: Using the ABC priority framework, maintaining airway patency is always the first priority.`;
      filename = 'questions_template.txt';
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

  const bulkCreateQuestions = async () => {
    if (parsedQuestions.length === 0) {
      toast({
        title: "Error",
        description: "No questions to upload. Please upload a file first.",
        variant: "destructive",
      });
      return;
    }

    try {
      const questionsToCreate = parsedQuestions.map(q => ({
        ...q,
        options: [
          { id: "a", text: q.optionA },
          { id: "b", text: q.optionB },
          { id: "c", text: q.optionC },
          { id: "d", text: q.optionD },
        ],
      }));

      const response = await apiRequest("POST", "/api/questions/bulk", { questions: questionsToCreate });
      
      queryClient.invalidateQueries({ queryKey: ["/api/questions"] });
      setIsCreateDialogOpen(false);
      setUploadedFile(null);
      setParsedQuestions([]);
      setUploadMethod('manual');
      
      toast({
        title: "Success",
        description: `Successfully uploaded ${parsedQuestions.length} questions`,
      });
    } catch (error: any) {
      console.error("Bulk upload error:", error);
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to upload questions. Check your file format and try again.",
        variant: "destructive",
      });
    }
  };

  const courseQuestions = selectedCourse ? questions.filter(q => {
    const courseTopicPrefixes = {
      "ATI TEAS 7 Test Preparation": ["teas-", "ati-teas-"],
      "NCLEX-RN Comprehensive Review": ["nclex-"],
      "HESI A2 Entrance Exam Prep": ["hesi-"],
      "NCLEX-PN Preparation Course": ["nclex-"],
      "Nursing Fundamentals Bootcamp": ["fundamentals-", "nursing-"]
    };
    const prefixes = courseTopicPrefixes[selectedCourse.title as keyof typeof courseTopicPrefixes] || [];
    const match = prefixes.some(prefix => q.topicId.startsWith(prefix));
    
    // Debug logging
    if (selectedCourse.title === "ATI TEAS 7 Test Preparation") {
      console.log(`Question topicId: ${q.topicId}, matches: ${match}`);
    }
    
    return match;
  }) : [];

  // Extract subjects and practice sessions from questions
  const subjects = selectedCourse ? Array.from(new Set(
    courseQuestions.map(q => {
      if (selectedCourse.title === "HESI A2 Entrance Exam Prep") {
        // HESI A2 subjects: anatomy, biology, mathematics, grammar, reading, vocabulary
        const match = q.topicId.match(/hesi-a2-(\w+)-practice-\d+/);
        return match ? match[1] : 'unknown';
      } else {
        // TEAS subjects: math, etc.
        const match = q.topicId.match(/ati-teas-7-(\w+)-practice-\d+/);
        return match ? match[1] : 'unknown';
      }
    })
  )).filter(subject => subject !== 'unknown').sort() : [];

  const practiceSessionsForSubject = selectedSubject ? Array.from(new Set(
    courseQuestions
      .filter(q => q.topicId.includes(`-${selectedSubject}-practice-`))
      .map(q => {
        const match = q.topicId.match(/practice-(\d+)/);
        return match ? `Practice ${match[1]}` : 'Unknown';
      })
  )).sort((a, b) => {
    const aNum = parseInt(a.split(' ')[1]);
    const bNum = parseInt(b.split(' ')[1]);
    return aNum - bNum;
  }) : [];

  const questionsForPractice = selectedPractice ? courseQuestions.filter(q => 
    q.topicId.includes(`-${selectedSubject}-practice-${selectedPractice.split(' ')[1]}`)
  ) : [];

  // Subject display names
  const getSubjectDisplayName = (subject: string) => {
    const displayNames: Record<string, string> = {
      'math': 'Mathematics',
      'mathematics': 'Mathematics',
      'reading': 'Reading',
      'english': 'English and Language Usage',
      'science': 'Science',
      'anatomy': 'Anatomy and Physiology',
      'biology': 'Biology',
      'grammar': 'Grammar',
      'vocabulary': 'Vocabulary'
    };
    return displayNames[subject] || subject.charAt(0).toUpperCase() + subject.slice(1);
  };

  // Course Selection View
  if (!selectedCourse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Link href="/admin">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Admin
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-brand-navy mb-2">Course Questions Management</h1>
            <p className="text-brand-navy opacity-75">Select a course to manage its questions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow cursor-pointer bg-white border-gray-200" onClick={() => setSelectedCourse(course)}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-brand-blue" />
                    {course.title}
                  </CardTitle>
                  <CardDescription>{course.shortDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{course.category}</Badge>
                    <span className="text-sm text-brand-navy opacity-60">{course.level}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Subject Selection View
  if (!selectedSubject) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Button variant="ghost" className="mb-4" onClick={() => setSelectedCourse(null)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Course Selection
            </Button>
            <h1 className="text-3xl font-bold text-brand-navy mb-2">
              {selectedCourse.title} - Subjects
            </h1>
            <p className="text-brand-navy opacity-75">Select a subject to view practice sessions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => (
              <Card key={subject} className="hover:shadow-lg transition-shadow cursor-pointer bg-white border-gray-200" onClick={() => setSelectedSubject(subject)}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-brand-blue" />
                    {getSubjectDisplayName(subject)}
                  </CardTitle>
                  <CardDescription>
                    {Array.from(new Set(
                      courseQuestions
                        .filter(q => q.topicId.includes(`-${subject}-practice-`))
                        .map(q => {
                          const match = q.topicId.match(/practice-(\d+)/);
                          return match ? match[1] : null;
                        })
                        .filter(Boolean)
                    )).length} practice sessions available
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{subject}</Badge>
                    <span className="text-sm text-brand-navy opacity-60">
                      {courseQuestions.filter(q => q.topicId.includes(`-${subject}-practice-`)).length} questions
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Practice Sessions View
  if (!selectedPractice) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Button variant="ghost" className="mb-4" onClick={() => setSelectedSubject(null)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Subject Selection
            </Button>
            <h1 className="text-3xl font-bold text-brand-navy mb-2">
              {selectedCourse.title} - {getSubjectDisplayName(selectedSubject)} Practice Sessions
            </h1>
            <p className="text-brand-navy opacity-75">Select a practice session to manage questions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {practiceSessionsForSubject.map((practice) => {
              const practiceQuestions = courseQuestions.filter(q => 
                q.topicId.includes(`-${selectedSubject}-practice-${practice.split(' ')[1]}`)
              );
              return (
                <Card key={practice} className="hover:shadow-lg transition-shadow cursor-pointer bg-white border-gray-200" onClick={() => setSelectedPractice(practice)}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-brand-blue" />
                      {practice}
                    </CardTitle>
                    <CardDescription>
                      {practiceQuestions.length} questions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{selectedSubject}</Badge>
                      <span className="text-sm text-brand-navy opacity-60">
                        {practiceQuestions.length} questions
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Questions Management View
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Button variant="ghost" className="mb-4" onClick={() => setSelectedPractice(null)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Practice Sessions
            </Button>
            <h1 className="text-3xl font-bold text-brand-navy mb-2">
              {selectedCourse.title} - {getSubjectDisplayName(selectedSubject)} - {selectedPractice}
            </h1>
            <p className="text-brand-navy opacity-75">
              {questionsForPractice.length} questions in this practice session
            </p>
          </div>
        
          <Dialog open={isCreateDialogOpen || !!editingQuestion} onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false);
            setEditingQuestion(null);
            form.reset();
          }
        }}>
          <DialogTrigger asChild>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50 shadow-2xl border-0">
            <DialogHeader>
              <DialogTitle className="text-brand-navy">
                {editingQuestion ? "Edit Question" : "Add New Question"}
              </DialogTitle>
              <DialogDescription className="text-brand-navy opacity-75">
                {editingQuestion ? "Update question details and options." : "Create a new question for this course."}
              </DialogDescription>
            </DialogHeader>
            
            <Tabs value={uploadMethod} onValueChange={(value) => setUploadMethod(value as 'manual' | 'bulk')}>
              <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm">
                <TabsTrigger value="manual" className="text-brand-navy">Manual Entry</TabsTrigger>
                <TabsTrigger value="bulk" className="text-brand-navy">Bulk Upload</TabsTrigger>
              </TabsList>
              
              <TabsContent value="manual" className="bg-white/80 backdrop-blur-sm rounded-lg p-6 mt-4">
                <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="topicId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Topic ID</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., teas-mathematics" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="topicName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Topic Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., TEAS Mathematics" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Algebra" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="difficulty"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Difficulty</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select difficulty" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="easy">Easy</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="hard">Hard</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="orderIndex"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Order Index</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} onChange={(e) => field.onChange(parseInt(e.target.value) || 0)} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="questionText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Question Text</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter your question here..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="optionA"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Option A</FormLabel>
                        <FormControl>
                          <Input placeholder="Option A text" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="optionB"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Option B</FormLabel>
                        <FormControl>
                          <Input placeholder="Option B text" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="optionC"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Option C</FormLabel>
                        <FormControl>
                          <Input placeholder="Option C text" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="optionD"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Option D</FormLabel>
                        <FormControl>
                          <Input placeholder="Option D text" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="correctAnswer"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Correct Answer</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select correct answer" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="a">Option A</SelectItem>
                          <SelectItem value="b">Option B</SelectItem>
                          <SelectItem value="c">Option C</SelectItem>
                          <SelectItem value="d">Option D</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="explanation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Explanation</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Explain why this answer is correct..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end space-x-2 pt-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setIsCreateDialogOpen(false);
                      setEditingQuestion(null);
                      form.reset();
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={createQuestionMutation.isPending || updateQuestionMutation.isPending}
                  >
                    {editingQuestion ? "Update Question" : "Create Question"}
                  </Button>
                </div>
              </form>
            </Form>
          </TabsContent>
          
          <TabsContent value="bulk" className="bg-white/80 backdrop-blur-sm rounded-lg p-6 mt-4">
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
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setIsCreateDialogOpen(false);
                    setUploadedFile(null);
                    setParsedQuestions([]);
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  type="button" 
                  onClick={bulkCreateQuestions}
                  disabled={parsedQuestions.length === 0}
                  className="bg-brand-teal hover:bg-brand-teal/90"
                >
                  Upload {parsedQuestions.length} Questions
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {questionsLoading ? (
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        ) : questionsForPractice.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500 mb-4">No questions found for this practice session</p>
              <Button onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Question
              </Button>
            </CardContent>
          </Card>
        ) : (
          questionsForPractice.map((question) => (
            <Card key={question.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{question.questionText}</CardTitle>
                    <CardDescription className="mt-2">
                      Topic: {question.topicName} | Category: {question.category}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={question.difficulty === 'easy' ? 'default' : question.difficulty === 'medium' ? 'secondary' : 'destructive'}>
                      {question.difficulty}
                    </Badge>
                    <Button size="sm" variant="outline" onClick={() => handleEdit(question)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDelete(question.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {(question.options as any[]).map((option, index) => {
                    const optionId = String.fromCharCode(65 + index); // A, B, C, D
                    const optionText = typeof option === 'string' ? option : option.text;
                    return (
                      <div key={index} className={`p-2 rounded ${optionId === question.correctAnswer ? 'bg-green-100 border border-green-300' : 'bg-gray-50'}`}>
                        <span className="font-medium">{optionId}.</span> {optionText}
                        {optionId === question.correctAnswer && <span className="text-green-600 ml-2">✓ Correct</span>}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 p-3 bg-blue-50 rounded">
                  <p className="text-sm"><strong>Explanation:</strong> {question.explanation}</p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
      </div>
    </div>
  );
}