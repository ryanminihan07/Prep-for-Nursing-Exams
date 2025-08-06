import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Image, X, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LogoUploaderProps {
  onUploadComplete?: (logoUrl: string) => void;
}

export default function LogoUploader({ onUploadComplete }: LogoUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    console.log('File selected:', file.name, file.type, file.size);

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File Type",
        description: "Please select an image file (PNG, JPG, SVG, etc.)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select an image smaller than 5MB",
        variant: "destructive",
      });
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      console.log('File read completed, setting preview');
      setPreview(e.target?.result as string);
    };
    reader.onerror = (e) => {
      console.error('FileReader error:', e);
      toast({
        title: "Preview Error",
        description: "Could not create preview of the image",
        variant: "destructive",
      });
    };
    reader.readAsDataURL(file);

    // Upload file
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('logo', file);

      console.log('Starting upload for file:', file.name);

      const response = await fetch('/api/upload-logo', {
        method: 'POST',
        body: formData,
      });

      console.log('Upload response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Upload failed with response:', errorText);
        throw new Error(`Upload failed: ${response.status} ${errorText}`);
      }

      const result = await response.json();
      console.log('Upload successful, result:', result);
      setUploadedUrl(result.logoUrl);
      onUploadComplete?.(result.logoUrl);

      toast({
        title: "Logo Uploaded Successfully",
        description: "Your logo has been uploaded and is ready to use",
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "There was an error uploading your logo. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    setUploadedUrl(null);
  };

  return (
    <Card className="w-full max-w-md mx-auto border-gray-200 shadow-lg">
      <CardHeader className="bg-gray-50 border-b border-gray-200">
        <CardTitle className="flex items-center gap-2 text-gray-800">
          <Image className="h-5 w-5 text-green-600" />
          Upload Logo
        </CardTitle>
        <CardDescription className="text-gray-600">
          Upload your organization's logo. Recommended: PNG or SVG format, max 5MB
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 bg-white">
        {!preview ? (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors bg-white">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              id="logo-upload"
              disabled={uploading}
            />
            <label
              htmlFor="logo-upload"
              className="cursor-pointer flex flex-col items-center gap-2"
            >
              <Upload className="h-8 w-8 text-gray-400" />
              <span className="text-sm font-medium text-gray-600">
                Click to upload logo
              </span>
              <span className="text-xs text-gray-500">
                PNG, JPG, SVG up to 5MB
              </span>
            </label>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative border-2 border-gray-200 rounded-lg p-6 bg-white shadow-sm">
              <button
                onClick={clearPreview}
                className="absolute top-2 right-2 p-1 bg-gray-100 rounded-full shadow-sm hover:bg-gray-200 transition-colors"
                disabled={uploading}
              >
                <X className="h-4 w-4 text-gray-600" />
              </button>
              <div className="flex items-center justify-center min-h-[120px]">
                <img
                  src={preview}
                  alt="Logo preview"
                  className="max-h-32 max-w-full object-contain"
                  style={{ 
                    filter: preview ? 'none' : 'brightness(0.5)',
                    transition: 'filter 0.3s ease'
                  }}
                />
              </div>
              <div className="mt-3 text-center">
                <p className="text-xs text-gray-500">Preview of your uploaded logo</p>
              </div>
            </div>
            
            {uploading && (
              <div className="flex items-center justify-center gap-2 text-green-600">
                <div className="animate-spin w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full"></div>
                <span className="text-sm">Uploading...</span>
              </div>
            )}
            
            {uploadedUrl && (
              <div className="flex items-center gap-2 text-green-600">
                <Check className="h-4 w-4" />
                <span className="text-sm">Upload complete!</span>
              </div>
            )}
          </div>
        )}

        <div className="text-xs text-gray-500 space-y-1">
          <p><strong>Recommended dimensions:</strong></p>
          <p>• Header logo: 200x60px</p>
          <p>• Social sharing: 1200x630px</p>
          <p>• SVG format preferred for scalability</p>
        </div>
      </CardContent>
    </Card>
  );
}