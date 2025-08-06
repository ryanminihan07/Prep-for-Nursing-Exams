import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings, Image, Eye, Download, Trash2 } from "lucide-react";
import LogoUploader from "@/components/LogoUploader";
import { useToast } from "@/hooks/use-toast";

interface LogoSettings {
  headerLogo?: string;
  socialLogo?: string;
  favicon?: string;
  lastUpdated?: string;
}

export default function AdminLogo() {
  const [logoSettings, setLogoSettings] = useState<LogoSettings>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchLogoSettings();
  }, []);

  const fetchLogoSettings = async () => {
    try {
      const response = await fetch('/api/admin/logo-settings');
      if (response.ok) {
        const data = await response.json();
        setLogoSettings(data);
      }
    } catch (error) {
      console.error('Error fetching logo settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogoUpload = async (logoUrl: string) => {
    try {
      const response = await fetch('/api/admin/set-header-logo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ logoUrl }),
      });

      if (response.ok) {
        await fetchLogoSettings();
        toast({
          title: "Logo Updated",
          description: "Header logo has been updated successfully",
        });
      }
    } catch (error) {
      console.error('Error setting logo:', error);
      toast({
        title: "Update Failed",
        description: "Failed to update logo settings",
        variant: "destructive",
      });
    }
  };

  const removeHeaderLogo = async () => {
    try {
      const response = await fetch('/api/admin/remove-header-logo', {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchLogoSettings();
        toast({
          title: "Logo Removed",
          description: "Header logo has been removed",
        });
      }
    } catch (error) {
      console.error('Error removing logo:', error);
      toast({
        title: "Remove Failed",
        description: "Failed to remove logo",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <Settings className="h-8 w-8 text-green-600" />
          Logo Management
        </h1>
        <p className="text-gray-600">Upload and manage logos for your platform</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Upload Section */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upload New Logo</CardTitle>
              <CardDescription>
                Upload a new logo to use across the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LogoUploader onUploadComplete={handleLogoUpload} />
            </CardContent>
          </Card>
        </div>

        {/* Current Settings */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Current Logo Settings
              </CardTitle>
              <CardDescription>
                View and manage currently active logos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Header Logo */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Header Logo</h3>
                  <Badge variant={logoSettings.headerLogo ? "default" : "secondary"}>
                    {logoSettings.headerLogo ? "Active" : "None"}
                  </Badge>
                </div>
                
                {logoSettings.headerLogo ? (
                  <div className="space-y-3">
                    <div className="bg-gray-50 p-4 rounded border flex items-center justify-center">
                      <img
                        src={logoSettings.headerLogo}
                        alt="Header logo"
                        className="max-h-16 object-contain"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" asChild>
                        <a href={logoSettings.headerLogo} target="_blank" rel="noopener noreferrer">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </a>
                      </Button>
                      <Button size="sm" variant="outline" onClick={removeHeaderLogo}>
                        <Trash2 className="h-4 w-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No header logo set</p>
                )}
              </div>

              {/* Social Logo */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Social Media Logo</h3>
                  <Badge variant={logoSettings.socialLogo ? "default" : "secondary"}>
                    {logoSettings.socialLogo ? "Active" : "None"}
                  </Badge>
                </div>
                
                {logoSettings.socialLogo ? (
                  <div className="space-y-3">
                    <div className="bg-gray-50 p-4 rounded border flex items-center justify-center">
                      <img
                        src={logoSettings.socialLogo}
                        alt="Social logo"
                        className="max-h-16 object-contain"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">Uses header logo as fallback</p>
                )}
              </div>

              {logoSettings.lastUpdated && (
                <div className="text-xs text-gray-500 pt-2 border-t">
                  Last updated: {new Date(logoSettings.lastUpdated).toLocaleDateString()}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Logo Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-gray-600">
              <p><strong>Recommended formats:</strong> PNG, SVG, or JPG</p>
              <p><strong>Header logo:</strong> 200x60px for optimal display</p>
              <p><strong>Social sharing:</strong> 1200x630px for Open Graph</p>
              <p><strong>File size:</strong> Keep under 5MB for best performance</p>
              <p><strong>Transparency:</strong> PNG or SVG with transparent background works best</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}