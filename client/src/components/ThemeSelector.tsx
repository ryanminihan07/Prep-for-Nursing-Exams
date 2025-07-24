import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Palette, Check, Eye, Settings } from 'lucide-react';
import { useTheme, type StudyTheme } from '@/contexts/ThemeContext';

interface ThemePreviewProps {
  theme: StudyTheme;
  isSelected: boolean;
  onSelect: () => void;
}

function ThemePreview({ theme, isSelected, onSelect }: ThemePreviewProps) {
  return (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-lg ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      }`}
      onClick={onSelect}
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.text
      }}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle 
            className="text-base"
            style={{ color: theme.colors.text }}
          >
            {theme.name}
          </CardTitle>
          {isSelected && (
            <Check className="h-4 w-4 text-green-500" />
          )}
        </div>
        <p 
          className="text-sm"
          style={{ color: theme.colors.textSecondary }}
        >
          {theme.description}
        </p>
      </CardHeader>
      <CardContent className="pt-0">
        {/* Color Palette Preview */}
        <div className="flex gap-1 mb-3">
          <div 
            className="w-4 h-4 rounded"
            style={{ backgroundColor: theme.colors.primary }}
            title="Primary"
          />
          <div 
            className="w-4 h-4 rounded"
            style={{ backgroundColor: theme.colors.secondary }}
            title="Secondary"
          />
          <div 
            className="w-4 h-4 rounded"
            style={{ backgroundColor: theme.colors.accent }}
            title="Accent"
          />
          <div 
            className="w-4 h-4 rounded"
            style={{ backgroundColor: theme.colors.success }}
            title="Success"
          />
          <div 
            className="w-4 h-4 rounded"
            style={{ backgroundColor: theme.colors.error }}
            title="Error"
          />
        </div>
        
        {/* Sample Question Preview */}
        <div 
          className="p-3 rounded border text-xs"
          style={{ 
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.border,
            color: theme.colors.text
          }}
        >
          <div 
            className="font-medium mb-2"
            style={{ color: theme.colors.text }}
          >
            Sample Question
          </div>
          <div 
            className="space-y-1"
            style={{ color: theme.colors.textSecondary }}
          >
            <div>A. Option A</div>
            <div>B. Option B</div>
          </div>
        </div>
        
        {theme.spacing.compact && (
          <Badge variant="secondary" className="mt-2 text-xs">
            Compact Layout
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

export function ThemeSelector() {
  const { currentTheme, setTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Palette className="h-4 w-4" />
          Theme
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Study Environment Themes
          </DialogTitle>
          <DialogDescription>
            Choose a theme that helps you focus and study effectively. Your selection will be saved automatically.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="text-sm text-gray-600">
            Choose a theme that helps you focus and study effectively. Your selection will be saved automatically.
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((theme) => (
              <ThemePreview
                key={theme.id}
                theme={theme}
                isSelected={currentTheme.id === theme.id}
                onSelect={() => {
                  setTheme(theme.id);
                  setIsOpen(false);
                }}
              />
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <Eye className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900 mb-1">Theme Benefits</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• <strong>Dark themes</strong> reduce eye strain during long study sessions</li>
                  <li>• <strong>Light themes</strong> work best in well-lit environments</li>
                  <li>• <strong>High contrast</strong> improves readability for users with visual impairments</li>
                  <li>• <strong>Compact layout</strong> fits more content on smaller screens</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function QuickThemeToggle() {
  const { currentTheme, setTheme, themes } = useTheme();
  
  const toggleTheme = () => {
    const currentIndex = themes.findIndex(theme => theme.id === currentTheme.id);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex].id);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="gap-2"
      title={`Current: ${currentTheme.name}. Click to cycle themes.`}
    >
      <Palette className="h-4 w-4" />
      <span className="hidden sm:inline">{currentTheme.name}</span>
    </Button>
  );
}