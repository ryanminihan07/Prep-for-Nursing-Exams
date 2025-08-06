import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Mail, Bell, Clock, Settings, CheckCircle2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface EmailPreferences {
  id: number;
  userId: string;
  studyReminders: boolean;
  progressUpdates: boolean;
  examTips: boolean;
  weeklyReports: boolean;
  marketingEmails: boolean;
  reminderTime: string;
  frequency: string;
  updatedAt: string;
}

export default function EmailPreferences() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isTestEmailSending, setIsTestEmailSending] = useState(false);

  const { data: preferences = {}, isLoading } = useQuery<EmailPreferences>({
    queryKey: ['/api/email-preferences'],
    enabled: !!user,
  });

  const updatePreferencesMutation = useMutation({
    mutationFn: (prefs: Partial<EmailPreferences>) => 
      apiRequest('PATCH', '/api/email-preferences', prefs),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-preferences'] });
      toast({
        title: "Preferences Updated",
        description: "Your email preferences have been saved successfully.",
      });
    },
  });

  const sendTestEmailMutation = useMutation({
    mutationFn: () => apiRequest('POST', '/api/email/test'),
    onSuccess: () => {
      toast({
        title: "Test Email Sent",
        description: "Check your inbox for the test email.",
      });
    },
    onError: () => {
      toast({
        title: "Email Failed",
        description: "Could not send test email. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePreferenceChange = (key: keyof EmailPreferences, value: any) => {
    updatePreferencesMutation.mutate({ [key]: value });
  };

  const handleTestEmail = () => {
    setIsTestEmailSending(true);
    sendTestEmailMutation.mutate();
    setTimeout(() => setIsTestEmailSending(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Email Preferences</h1>
          <p className="text-gray-600">Manage your email notifications and communication settings</p>
        </div>

        {/* Test Email */}
        <Card className="mb-8 border-teal-200 bg-teal-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-teal-800">
              <Mail className="h-5 w-5" />
              Test Email Communication
            </CardTitle>
            <CardDescription className="text-teal-600">
              Send a test email to verify your email settings are working
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-2">Email Address:</p>
                <Input value={user?.email || ''} disabled className="bg-white" />
              </div>
              <Button 
                onClick={handleTestEmail}
                disabled={isTestEmailSending || sendTestEmailMutation.isPending}
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                {isTestEmailSending ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Sent!
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4 mr-2" />
                    Send Test Email
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notification Settings
            </CardTitle>
            <CardDescription>
              Choose which types of emails you'd like to receive
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="study-reminders" className="text-base font-medium">
                  Study Reminders
                </Label>
                <p className="text-sm text-gray-600">
                  Daily reminders to help you stay on track with your study plan
                </p>
              </div>
              <Switch
                id="study-reminders"
                checked={(preferences as EmailPreferences)?.studyReminders || false}
                onCheckedChange={(checked) => handlePreferenceChange('studyReminders', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="progress-updates" className="text-base font-medium">
                  Progress Updates
                </Label>
                <p className="text-sm text-gray-600">
                  Weekly summaries of your study progress and achievements
                </p>
              </div>
              <Switch
                id="progress-updates"
                checked={(preferences as EmailPreferences)?.progressUpdates || false}
                onCheckedChange={(checked) => handlePreferenceChange('progressUpdates', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="exam-tips" className="text-base font-medium">
                  Exam Tips & Strategies
                </Label>
                <p className="text-sm text-gray-600">
                  Expert tips and strategies to help you succeed on your exams
                </p>
              </div>
              <Switch
                id="exam-tips"
                checked={(preferences as EmailPreferences)?.examTips || false}
                onCheckedChange={(checked) => handlePreferenceChange('examTips', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="weekly-reports" className="text-base font-medium">
                  Weekly Reports
                </Label>
                <p className="text-sm text-gray-600">
                  Detailed reports on your performance and areas for improvement
                </p>
              </div>
              <Switch
                id="weekly-reports"
                checked={(preferences as EmailPreferences)?.weeklyReports || false}
                onCheckedChange={(checked) => handlePreferenceChange('weeklyReports', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="marketing-emails" className="text-base font-medium">
                  Marketing & Promotions
                </Label>
                <p className="text-sm text-gray-600">
                  Information about new features, courses, and special offers
                </p>
              </div>
              <Switch
                id="marketing-emails"
                checked={(preferences as EmailPreferences)?.marketingEmails || false}
                onCheckedChange={(checked) => handlePreferenceChange('marketingEmails', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Schedule Settings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Schedule Settings
            </CardTitle>
            <CardDescription>
              Customize when you receive email notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="reminder-time">Reminder Time</Label>
                <Select 
                  value={(preferences as EmailPreferences)?.reminderTime || '09:00'}
                  onValueChange={(value) => handlePreferenceChange('reminderTime', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="07:00">7:00 AM</SelectItem>
                    <SelectItem value="08:00">8:00 AM</SelectItem>
                    <SelectItem value="09:00">9:00 AM</SelectItem>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="11:00">11:00 AM</SelectItem>
                    <SelectItem value="12:00">12:00 PM</SelectItem>
                    <SelectItem value="13:00">1:00 PM</SelectItem>
                    <SelectItem value="14:00">2:00 PM</SelectItem>
                    <SelectItem value="15:00">3:00 PM</SelectItem>
                    <SelectItem value="16:00">4:00 PM</SelectItem>
                    <SelectItem value="17:00">5:00 PM</SelectItem>
                    <SelectItem value="18:00">6:00 PM</SelectItem>
                    <SelectItem value="19:00">7:00 PM</SelectItem>
                    <SelectItem value="20:00">8:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="frequency">Email Frequency</Label>
                <Select 
                  value={(preferences as EmailPreferences)?.frequency || 'daily'}
                  onValueChange={(value) => handlePreferenceChange('frequency', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="biweekly">Bi-weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Email Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Email Status
            </CardTitle>
            <CardDescription>
              Current status of your email communication
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Email Verified</span>
                <Badge variant="default" className="bg-green-100 text-green-800">
                  Verified
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Last Updated</span>
                <span className="text-sm text-gray-900">
                  {(preferences as EmailPreferences)?.updatedAt 
                    ? new Date((preferences as EmailPreferences).updatedAt).toLocaleDateString()
                    : 'Never'
                  }
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Communication Status</span>
                <Badge variant="default" className="bg-blue-100 text-blue-800">
                  Active
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}