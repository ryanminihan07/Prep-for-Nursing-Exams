import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  BookOpen, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Trophy, 
  Target, 
  TrendingUp, 
  User,
  CreditCard,
  Settings,
  LogOut,
  Play,
  BookmarkIcon,
  BarChart3
} from 'lucide-react';
import { Link, useLocation } from 'wouter';

interface DashboardStats {
  totalQuestions: number;
  correctAnswers: number;
  currentStreak: number;
  studyTimeMinutes: number;
  subscriptions: {
    hesi?: { type: string; expiresAt: string };
    teas?: { type: string; expiresAt: string };
    nclex?: { type: string; expiresAt: string };
  };
}

interface RecentActivity {
  description: string;
  timestamp: string;
}

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const [, navigate] = useLocation();

  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ['/api/dashboard/stats'],
    enabled: !!user,
  });

  const { data: recentActivity, isLoading: activityLoading } = useQuery<RecentActivity[]>({
    queryKey: ['/api/dashboard/activity'],
    enabled: !!user,
  });

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  const formatStudyTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return hours > 0 ? `${hours}h ${remainingMinutes}m` : `${minutes}m`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getAccuracyPercentage = () => {
    if (!stats?.totalQuestions || stats.totalQuestions === 0) return 0;
    return Math.round((stats.correctAnswers / stats.totalQuestions) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user.firstName}!</p>
            </div>
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={(user as any).profileImageUrl} />
                <AvatarFallback>
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <BookOpen className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Questions Answered</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {stats?.totalQuestions || 0}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Target className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Accuracy</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {getAccuracyPercentage()}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Trophy className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Current Streak</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {stats?.currentStreak || 0}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Clock className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Study Time</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {formatStudyTime(stats?.studyTimeMinutes || 0)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button asChild className="h-20 flex-col">
                    <Link href="/practice">
                      <Play className="h-6 w-6 mb-2" />
                      Start Practice
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-20 flex-col">
                    <Link href="/bookmarks">
                      <BookmarkIcon className="h-6 w-6 mb-2" />
                      Review Bookmarks
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-20 flex-col">
                    <Link href="/analytics">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      View Analytics
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Progress Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Overall Progress</span>
                      <span>{getAccuracyPercentage()}%</span>
                    </div>
                    <Progress value={getAccuracyPercentage()} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{stats?.totalQuestions || 0}</div>
                      <div className="text-sm text-gray-600">Questions Attempted</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{stats?.correctAnswers || 0}</div>
                      <div className="text-sm text-gray-600">Correct Answers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{stats?.currentStreak || 0}</div>
                      <div className="text-sm text-gray-600">Day Streak</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Active Subscriptions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Active Subscriptions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {stats?.subscriptions?.hesi && (
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <div>
                      <div className="font-medium">HESI</div>
                      <div className="text-sm text-gray-600">{stats.subscriptions.hesi.type}</div>
                    </div>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                )}
                
                {stats?.subscriptions?.teas && (
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <div>
                      <div className="font-medium">TEAS</div>
                      <div className="text-sm text-gray-600">{stats.subscriptions.teas.type}</div>
                    </div>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                )}
                
                {stats?.subscriptions?.nclex && (
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <div>
                      <div className="font-medium">NCLEX</div>
                      <div className="text-sm text-gray-600">{stats.subscriptions.nclex.type}</div>
                    </div>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                )}

                {!stats?.subscriptions?.hesi && !stats?.subscriptions?.teas && !stats?.subscriptions?.nclex && (
                  <div className="text-center py-4">
                    <p className="text-gray-600 mb-4">No active subscriptions</p>
                    <Button asChild size="sm">
                      <Link href="/packages">Browse Packages</Link>
                    </Button>
                  </div>
                )}
                
                {/* Quick Access to Purchased Content */}
                {(stats?.subscriptions?.hesi || stats?.subscriptions?.teas || stats?.subscriptions?.nclex) && (
                  <div className="space-y-3 mt-4">
                    <div className="text-sm font-medium text-gray-900 mb-2">Quick Access</div>
                    {stats?.subscriptions?.hesi && (
                      <Button asChild variant="outline" className="w-full justify-start">
                        <Link href="/practice-topics?exam=HESI">
                          <BookOpen className="h-4 w-4 mr-2" />
                          HESI Practice Questions
                        </Link>
                      </Button>
                    )}
                    {stats?.subscriptions?.teas && (
                      <Button asChild variant="outline" className="w-full justify-start">
                        <Link href="/practice-topics?exam=TEAS">
                          <BookOpen className="h-4 w-4 mr-2" />
                          TEAS Practice Questions
                        </Link>
                      </Button>
                    )}
                    {stats?.subscriptions?.nclex && (
                      <Button asChild variant="outline" className="w-full justify-start">
                        <Link href="/practice-topics?exam=NCLEX">
                          <BookOpen className="h-4 w-4 mr-2" />
                          NCLEX Practice Questions
                        </Link>
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                {activityLoading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentActivity && recentActivity.length > 0 ? (
                      recentActivity.slice(0, 5).map((activity, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">
                              {activity.description}
                            </p>
                            <p className="text-xs text-gray-600">
                              {formatDate(activity.timestamp)}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-600 text-sm">No recent activity</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Account Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Account
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link href="/profile">
                    <User className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link href="/billing">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Billing
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link href="/packages">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Upgrade Plan
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}