import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileText, AlertCircle, CheckCircle, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import AdminNav from "@/components/admin-nav";

interface NCLEXMaterial {
  assessmentNumber: string;
  title: string;
  description: string;
  file: File | null;
  category: string;
  difficulty: string;
}

const ASSESSMENT_NUMBERS = [
  { value: "1", label: "NCLEX Readiness Assessment 1" },
  { value: "2", label: "NCLEX Readiness Assessment 2" },
  { value: "3", label: "NCLEX Readiness Assessment 3" },
  { value: "4", label: "NCLEX Readiness Assessment 4" },
  { value: "5", label: "NCLEX Readiness Assessment 5" },
  { value: "6", label: "NCLEX Readiness Assessment 6" },
  { value: "7", label: "NCLEX Readiness Assessment 7" },
  { value: "8", label: "NCLEX Readiness Assessment 8" },
  { value: "9", label: "NCLEX Readiness Assessment 9" }
];

const CATEGORIES = [
  { value: "safe-effective-care", label: "Safe and Effective Care Environment" },
  { value: "health-promotion", label: "Health Promotion and Maintenance" },
  { value: "psychosocial-integrity", label: "Psychosocial Integrity" },
  { value: "physiological-integrity", label: "Physiological Integrity" },
  { value: "pharmacological", label: "Pharmacological and Parenteral Therapies" },
  { value: "reduction-risk", label: "Reduction of Risk Potential" },
  { value: "basic-care", label: "Basic Care and Comfort" }
];

const DIFFICULTY_LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
  { value: "expert", label: "Expert" }
];

export default function AdminNCLEXUpload() {
  const [material, setMaterial] = useState<NCLEXMaterial>({
    assessmentNumber: "",
    title: "",
    description: "",
    file: null,
    category: "",
    difficulty: ""
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/admin/nclex-materials/upload", data);
    },
    onSuccess: () => {
      toast({
        title: "Upload Successful",
        description: "NCLEX material has been uploaded successfully",
      });
      // Reset form
      setMaterial({
        assessmentNumber: "",
        title: "",
        description: "",
        file: null,
        category: "",
        difficulty: ""
      });
      // Clear file input
      const fileInput = document.getElementById("file-upload") as HTMLInputElement;
      if (fileInput) fileInput.value = "";
      
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['/api/nclex-materials'] });
    },
    onError: (error) => {
      toast({
        title: "Upload Failed",
        description: error.message || "There was an error uploading the material",
        variant: "destructive",
      });
    },
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setMaterial(prev => ({ ...prev, file }));
    }
  };

  const handleInputChange = (field: keyof NCLEXMaterial, value: string) => {
    setMaterial(prev => ({ ...prev, [field]: value }));
  };

  const handleUpload = async () => {
    if (!material.file || !material.assessmentNumber || !material.title || !material.category || !material.difficulty) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields and select a file",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append('file', material.file);
    formData.append('assessmentNumber', material.assessmentNumber);
    formData.append('title', material.title);
    formData.append('description', material.description);
    formData.append('category', material.category);
    formData.append('difficulty', material.difficulty);
    formData.append('productType', 'nclex');

    uploadMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-green-600" />
                Upload NCLEX Readiness Assessment Materials
              </CardTitle>
              <CardDescription>
                Upload NCLEX Readiness Assessment materials (1-9) with proper categorization and metadata
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Assessment Number Selection */}
              <div className="space-y-2">
                <Label htmlFor="assessment-number">Assessment Number *</Label>
                <Select
                  value={material.assessmentNumber}
                  onValueChange={(value) => handleInputChange('assessmentNumber', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select readiness assessment number" />
                  </SelectTrigger>
                  <SelectContent>
                    {ASSESSMENT_NUMBERS.map((assessment) => (
                      <SelectItem key={assessment.value} value={assessment.value}>
                        {assessment.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={material.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., NCLEX-RN Readiness Assessment 1"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">NCLEX Category *</Label>
                <Select
                  value={material.category}
                  onValueChange={(value) => handleInputChange('category', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select NCLEX category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Difficulty Level */}
              <div className="space-y-2">
                <Label htmlFor="difficulty">Difficulty Level *</Label>
                <Select
                  value={material.difficulty}
                  onValueChange={(value) => handleInputChange('difficulty', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select difficulty level" />
                  </SelectTrigger>
                  <SelectContent>
                    {DIFFICULTY_LEVELS.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={material.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Enter a description of this readiness assessment material..."
                  rows={3}
                />
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <Label htmlFor="file-upload">Upload Material File *</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="file-upload"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt,.json"
                    onChange={handleFileUpload}
                    className="flex-1"
                  />
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <FileText className="h-4 w-4" />
                    <span>PDF, DOC, TXT, JSON</span>
                  </div>
                </div>
                {material.file && (
                  <div className="flex items-center space-x-2 text-sm text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <span>{material.file.name}</span>
                  </div>
                )}
              </div>

              {/* Upload Instructions */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Upload Guidelines
                </h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Ensure materials are properly formatted and proofread</li>
                  <li>• Include answer explanations and rationales where applicable</li>
                  <li>• Use consistent question numbering and format</li>
                  <li>• Verify that content aligns with current NCLEX test plan</li>
                  <li>• Maximum file size: 50MB</li>
                </ul>
              </div>

              {/* Upload Button */}
              <Button 
                onClick={handleUpload} 
                disabled={uploadMutation.isPending}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {uploadMutation.isPending ? (
                  <>
                    <Upload className="mr-2 h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload NCLEX Material
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Upload History/Status */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Recently Uploaded Materials</CardTitle>
              <CardDescription>
                View and manage uploaded NCLEX readiness assessment materials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No materials uploaded yet. Upload your first NCLEX readiness assessment above.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}