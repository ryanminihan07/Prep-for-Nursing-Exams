import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import ProgressCard from "@/components/gamification/progress-card";
import AchievementsGrid from "@/components/gamification/achievements-grid";
import MilestonesCard from "@/components/gamification/milestones-card";
import VirtualRewards from "@/components/gamification/virtual-rewards";
import { Trophy, Target, Gift, Plus, RefreshCw } from "lucide-react";

export default function GamificationPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch gamification dashboard data
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["/api/gamification/dashboard"],
  });

  // Mutation to create daily milestones
  const createDailyMilestones = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/gamification/milestones/daily", {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Failed to create daily milestones");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gamification/dashboard"] });
      toast({
        title: "Daily Goals Created!",
        description: "New daily milestones have been set for you.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create daily milestones",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6 text-center">
            <Trophy className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Start Your Learning Journey
            </h2>
            <p className="text-gray-600 mb-4">
              Begin practicing questions to unlock achievements and track your progress!
            </p>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Start Practicing
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { progress, achievements, milestones, rewards, stats } = dashboardData as any;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Trophy className="h-8 w-8 text-green-600" />
                Your Progress Dashboard
              </h1>
              <p className="text-gray-600 mt-2">
                Track your achievements, milestones, and learning progress
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={() => createDailyMilestones.mutate()}
                disabled={createDailyMilestones.isPending}
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50"
              >
                {createDailyMilestones.isPending ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4 mr-2" />
                )}
                Set Daily Goals
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white border-green-200">
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">Level {progress.currentLevel}</div>
              <div className="text-sm text-gray-600">{progress.totalPoints} points</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-green-200">
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">{stats.accuracy}%</div>
              <div className="text-sm text-gray-600">Accuracy Rate</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-green-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{achievements.length}</div>
              <div className="text-sm text-gray-600">Achievements Earned</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-green-200">
            <CardContent className="p-4 text-center">
              <Gift className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">{stats.completedMilestones}</div>
              <div className="text-sm text-gray-600">Goals Completed</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white border border-green-200">
            <TabsTrigger value="overview" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              Achievements
            </TabsTrigger>
            <TabsTrigger value="milestones" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              Milestones
            </TabsTrigger>
            <TabsTrigger value="rewards" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              Rewards
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ProgressCard progress={{ ...progress, accuracy: stats.accuracy, progressToNextLevel: stats.progressToNextLevel }} />
              <MilestonesCard milestones={milestones.slice(0, 3)} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AchievementsGrid achievements={achievements.slice(0, 6)} />
              <VirtualRewards rewards={rewards.slice(0, 4)} />
            </div>
          </TabsContent>

          <TabsContent value="achievements">
            <AchievementsGrid achievements={achievements} />
          </TabsContent>

          <TabsContent value="milestones">
            <MilestonesCard milestones={milestones} />
          </TabsContent>

          <TabsContent value="rewards">
            <VirtualRewards rewards={rewards} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}