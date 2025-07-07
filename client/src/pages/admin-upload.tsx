import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Plus,
  Download,
  Database
} from "lucide-react";

interface QuestionFormat {
  topicId: string;
  topicName: string;
  category: string;
  questionText: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  difficulty: string;
  orderIndex?: number;
}

export default function AdminUpload() {
  const [uploadMode, setUploadMode] = useState<"single" | "bulk">("single");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStats, setUploadStats] = useState<{
    total: number;
    success: number;
    failed: number;
  } | null>(null);
  const { toast } = useToast();

  // Single question form state
  const [singleQuestion, setSingleQuestion] = useState<Partial<QuestionFormat>>({
    topicId: "",
    topicName: "",
    category: "",
    questionText: "",
    options: [
      { id: "a", text: "" },
      { id: "b", text: "" },
      { id: "c", text: "" },
      { id: "d", text: "" }
    ],
    correctAnswer: "",
    explanation: "",
    difficulty: "medium"
  });

  // Bulk upload state
  const [bulkData, setBulkData] = useState("");

  const practiceTopics = [
    { id: "ati-teas-7-math-practice-1", name: "ATI TEAS 7 Math Practice 1" },
    { id: "ati-teas-7-math-practice-2", name: "ATI TEAS 7 Math Practice 2" },
    { id: "ati-teas-7-math-practice-3", name: "ATI TEAS 7 Math Practice 3" },
    { id: "ati-teas-7-math-practice-4", name: "ATI TEAS 7 Math Practice 4" },
    { id: "ati-teas-7-math-practice-5", name: "ATI TEAS 7 Math Practice 5" },
    { id: "ati-teas-7-math-practice-6", name: "ATI TEAS 7 Math Practice 6" },
    { id: "ati-teas-7-math-practice-7", name: "ATI TEAS 7 Math Practice 7" },
    { id: "ati-teas-7-math-practice-8", name: "ATI TEAS 7 Math Practice 8" },
    { id: "ati-teas-7-math-practice-9", name: "ATI TEAS 7 Math Practice 9" },
    { id: "ati-teas-7-math-practice-10", name: "ATI TEAS 7 Math Practice 10" }
  ];

  const categories = [
    "Numbers and Operations",
    "Algebra", 
    "Geometry",
    "Statistics",
    "Probability",
    "Measurement"
  ];

  const difficulties = ["easy", "medium", "hard"];

  const handleSingleUpload = async () => {
    if (!singleQuestion.topicId || !singleQuestion.questionText || !singleQuestion.correctAnswer) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);
    try {
      const response = await fetch('/api/questions/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions: [singleQuestion] })
      });

      if (response.ok) {
        const result = await response.json();
        toast({
          title: "Question Uploaded",
          description: `Successfully uploaded 1 question`
        });
        // Reset form
        setSingleQuestion({
          topicId: "",
          topicName: "",
          category: "",
          questionText: "",
          options: [
            { id: "a", text: "" },
            { id: "b", text: "" },
            { id: "c", text: "" },
            { id: "d", text: "" }
          ],
          correctAnswer: "",
          explanation: "",
          difficulty: "medium"
        });
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload question",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleBulkUpload = async () => {
    if (!bulkData.trim()) {
      toast({
        title: "No Data",
        description: "Please paste your JSON question data",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);
    try {
      const questions = JSON.parse(bulkData);
      const response = await fetch('/api/questions/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions })
      });

      if (response.ok) {
        const result = await response.json();
        setUploadStats({
          total: questions.length,
          success: result.count,
          failed: questions.length - result.count
        });
        toast({
          title: "Bulk Upload Complete",
          description: `Successfully uploaded ${result.count} questions`
        });
        setBulkData("");
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to upload questions",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  const updateSingleQuestionOption = (index: number, text: string) => {
    const newOptions = [...(singleQuestion.options || [])];
    newOptions[index] = { ...newOptions[index], text };
    setSingleQuestion({ ...singleQuestion, options: newOptions });
  };

  const handleTopicChange = (topicId: string) => {
    const topic = practiceTopics.find(t => t.id === topicId);
    setSingleQuestion({
      ...singleQuestion,
      topicId,
      topicName: topic?.name || ""
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Upload Questions</h1>
          <p className="text-gray-400">Add new practice questions to the database</p>
        </div>

        {/* Upload Mode Toggle */}
        <div className="flex gap-4 mb-6">
          <Button
            variant={uploadMode === "single" ? "default" : "outline"}
            onClick={() => setUploadMode("single")}
            className={uploadMode === "single" ? "bg-teal-600 hover:bg-teal-700" : "border-slate-600 text-white"}
          >
            <Plus className="mr-2 h-4 w-4" />
            Single Question
          </Button>
          <Button
            variant={uploadMode === "bulk" ? "default" : "outline"}
            onClick={() => setUploadMode("bulk")}
            className={uploadMode === "bulk" ? "bg-teal-600 hover:bg-teal-700" : "border-slate-600 text-white"}
          >
            <Upload className="mr-2 h-4 w-4" />
            Bulk Upload
          </Button>
        </div>

        {uploadMode === "single" ? (
          /* Single Question Form */
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Single Question
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Topic and Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Practice Topic *</label>
                  <Select value={singleQuestion.topicId} onValueChange={handleTopicChange}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue placeholder="Select practice topic" />
                    </SelectTrigger>
                    <SelectContent>
                      {practiceTopics.map(topic => (
                        <SelectItem key={topic.id} value={topic.id}>{topic.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category *</label>
                  <Select value={singleQuestion.category} onValueChange={(value) => setSingleQuestion({...singleQuestion, category: value})}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Question Text */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Question Text *</label>
                <Textarea
                  value={singleQuestion.questionText}
                  onChange={(e) => setSingleQuestion({...singleQuestion, questionText: e.target.value})}
                  placeholder="Enter the question text..."
                  className="bg-slate-700 border-slate-600 text-white"
                  rows={3}
                />
              </div>

              {/* Options */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Answer Options *</label>
                <div className="space-y-3">
                  {singleQuestion.options?.map((option, index) => (
                    <div key={option.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-white font-medium">
                        {option.id.toUpperCase()}
                      </div>
                      <Input
                        value={option.text}
                        onChange={(e) => updateSingleQuestionOption(index, e.target.value)}
                        placeholder={`Option ${option.id.toUpperCase()}`}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Correct Answer and Difficulty */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Correct Answer *</label>
                  <Select value={singleQuestion.correctAnswer} onValueChange={(value) => setSingleQuestion({...singleQuestion, correctAnswer: value})}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue placeholder="Select correct answer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="a">A</SelectItem>
                      <SelectItem value="b">B</SelectItem>
                      <SelectItem value="c">C</SelectItem>
                      <SelectItem value="d">D</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Difficulty</label>
                  <Select value={singleQuestion.difficulty} onValueChange={(value) => setSingleQuestion({...singleQuestion, difficulty: value})}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {difficulties.map(difficulty => (
                        <SelectItem key={difficulty} value={difficulty}>
                          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Explanation */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Explanation *</label>
                <Textarea
                  value={singleQuestion.explanation}
                  onChange={(e) => setSingleQuestion({...singleQuestion, explanation: e.target.value})}
                  placeholder="Provide a detailed explanation for the correct answer..."
                  className="bg-slate-700 border-slate-600 text-white"
                  rows={3}
                />
              </div>

              <Button 
                onClick={handleSingleUpload}
                disabled={isUploading}
                className="w-full bg-teal-600 hover:bg-teal-700"
              >
                {isUploading ? "Uploading..." : "Upload Question"}
              </Button>
            </CardContent>
          </Card>
        ) : (
          /* Bulk Upload */
          <div className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Bulk Upload Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">JSON Question Data</label>
                  <Textarea
                    value={bulkData}
                    onChange={(e) => setBulkData(e.target.value)}
                    placeholder="Paste your JSON question array here..."
                    className="bg-slate-700 border-slate-600 text-white font-mono"
                    rows={15}
                  />
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    onClick={handleBulkUpload}
                    disabled={isUploading}
                    className="bg-teal-600 hover:bg-teal-700"
                  >
                    {isUploading ? "Uploading..." : "Upload Questions"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      const sampleData = [{
                        topicId: "ati-teas-7-math-practice-1",
                        topicName: "ATI TEAS 7 Math Practice 1",
                        category: "Numbers and Operations",
                        questionText: "What is 25% of 80?",
                        options: [
                          { id: "a", text: "15" },
                          { id: "b", text: "20" },
                          { id: "c", text: "25" },
                          { id: "d", text: "30" }
                        ],
                        correctAnswer: "b",
                        explanation: "25% of 80 = 0.25 × 80 = 20",
                        difficulty: "easy",
                        orderIndex: 1
                      }];
                      setBulkData(JSON.stringify(sampleData, null, 2));
                    }}
                    className="border-slate-600 text-white"
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    Load Sample
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Upload Stats */}
            {uploadStats && (
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    Upload Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{uploadStats.total}</div>
                      <div className="text-sm text-gray-400">Total</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{uploadStats.success}</div>
                      <div className="text-sm text-gray-400">Success</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-400">{uploadStats.failed}</div>
                      <div className="text-sm text-gray-400">Failed</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}