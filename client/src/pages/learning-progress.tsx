import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LearningPath from "@/components/gamification/LearningPath";
import StudyStreak from "@/components/gamification/StudyStreak";
import AchievementBadge from "@/components/gamification/AchievementBadge";
import CelebrationModal from "@/components/gamification/CelebrationModal";
import { 
  TrendingUp, 
  BookOpen, 
  Clock, 
  Target,
  Trophy,
  Star,
  Award
} from "lucide-react";

// Mock data - in real app this would come from API
const mockUserProgress = {
  totalPoints: 1250,
  studyStreak: 7,
  longestStreak: 15,
  lastStudyDate: "2025-01-01",
  totalStudyTime: 480, // minutes
  quizzesCompleted: 23,
  averageScore: 87,
  currentLevel: 3,
  levelProgress: 65
};

const mockAchievements = [
  {
    id: 1,
    achievementType: "quiz_streak",
    achievementKey: "first_quiz",
    title: "First Steps",
    description: "Complete your first quiz",
    badgeIcon: "star",
    badgeColor: "blue",
    points: 50,
    unlockedAt: "2024-12-20",
    isViewed: true
  },
  {
    id: 2,
    achievementType: "study_milestone",
    achievementKey: "study_streak_7",
    title: "Week Warrior",
    description: "Study 7 days in a row",
    badgeIcon: "trophy",
    badgeColor: "gold",
    points: 100,
    unlockedAt: "2025-01-01",
    isViewed: true
  },
  {
    id: 3,
    achievementType: "high_score",
    achievementKey: "high_scorer",
    title: "High Scorer",
    description: "Score 90% or higher on a quiz",
    badgeIcon: "target",
    badgeColor: "green",
    points: 75,
    unlockedAt: "2024-12-25",
    isViewed: true
  }
];

const mockMilestones = [
  {
    id: 1,
    title: "Getting Started",
    description: "Complete your first 5 quizzes",
    requiredPoints: 250,
    requiredQuizzes: 5,
    requiredScore: 70,
    badgeIcon: "star",
    badgeColor: "blue",
    order: 1,
    isCompleted: true,
    isUnlocked: true,
    progress: 100
  },
  {
    id: 2,
    title: "Knowledge Builder",
    description: "Reach 1000 points and maintain 80% average",
    requiredPoints: 1000,
    requiredQuizzes: 15,
    requiredScore: 80,
    badgeIcon: "book",
    badgeColor: "purple",
    order: 2,
    isCompleted: true,
    isUnlocked: true,
    progress: 100
  },
  {
    id: 3,
    title: "Expert Level",
    description: "Complete 30 quizzes with 85% average",
    requiredPoints: 2000,
    requiredQuizzes: 30,
    requiredScore: 85,
    badgeIcon: "crown",
    badgeColor: "gold",
    order: 3,
    isCompleted: false,
    isUnlocked: true,
    progress: 76
  },
  {
    id: 4,
    title: "Master Scholar",
    description: "Achieve 3000 points and complete advanced modules",
    requiredPoints: 3000,
    requiredQuizzes: 50,
    requiredScore: 90,
    badgeIcon: "crown",
    badgeColor: "gold",
    order: 4,
    isCompleted: false,
    isUnlocked: false,
    progress: 0
  }
];

const mockStudyDates = [
  "2024-12-26", "2024-12-27", "2024-12-28", "2024-12-30", "2024-12-31", "2025-01-01"
];

export default function LearningProgress() {
  const [celebrationModal, setCelebrationModal] = useState<{
    isOpen: boolean;
    type?: 'achievement' | 'levelUp' | 'milestone';
    data?: any;
  }>({ isOpen: false });

  const handleMilestoneClick = (milestone: any) => {
    if (milestone.isCompleted) {
      setCelebrationModal({
        isOpen: true,
        type: 'milestone',
        data: {
          title: milestone.title,
          description: milestone.description,
          pointsEarned: 150
        }
      });
    }
  };

  const handleAchievementClick = (achievement: any) => {
    setCelebrationModal({
      isOpen: true,
      type: 'achievement',
      data: achievement
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Learning Journey</h1>
          <p className="text-gray-600">Track your progress and celebrate your achievements</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Points</p>
                  <p className="text-2xl font-bold text-gray-900">{mockUserProgress.totalPoints}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <BookOpen className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quizzes Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{mockUserProgress.quizzesCompleted}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Target className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Average Score</p>
                  <p className="text-2xl font-bold text-gray-900">{mockUserProgress.averageScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Study Time</p>
                  <p className="text-2xl font-bold text-gray-900">{Math.floor(mockUserProgress.totalStudyTime / 60)}h</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="path" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="path" className="flex items-center space-x-2">
              <Target className="h-4 w-4" />
              <span>Learning Path</span>
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center space-x-2">
              <Trophy className="h-4 w-4" />
              <span>Achievements</span>
            </TabsTrigger>
            <TabsTrigger value="streak" className="flex items-center space-x-2">
              <Star className="h-4 w-4" />
              <span>Study Streak</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="path">
            <LearningPath
              milestones={mockMilestones}
              currentPoints={mockUserProgress.totalPoints}
              currentLevel={mockUserProgress.currentLevel}
              levelProgress={mockUserProgress.levelProgress}
              onMilestoneClick={handleMilestoneClick}
            />
          </TabsContent>

          <TabsContent value="achievements">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5" />
                  <span>Your Achievements</span>
                  <Badge variant="secondary">{mockAchievements.length} Unlocked</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {mockAchievements.map((achievement) => (
                    <AchievementBadge
                      key={achievement.id}
                      icon={achievement.badgeIcon}
                      color={achievement.badgeColor}
                      title={achievement.title}
                      description={achievement.description}
                      points={achievement.points}
                      size="lg"
                      onClick={() => handleAchievementClick(achievement)}
                    />
                  ))}
                  
                  {/* Locked achievements */}
                  <AchievementBadge
                    icon="medal"
                    color="silver"
                    title="Perfect Score"
                    description="Score 100% on any quiz"
                    points={200}
                    size="lg"
                    isUnlocked={false}
                  />
                  <AchievementBadge
                    icon="crown"
                    color="gold"
                    title="Study Master"
                    description="Study for 30 days straight"
                    points={500}
                    size="lg"
                    isUnlocked={false}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="streak">
            <StudyStreak
              currentStreak={mockUserProgress.studyStreak}
              longestStreak={mockUserProgress.longestStreak}
              lastStudyDate={mockUserProgress.lastStudyDate}
              studyDates={mockStudyDates}
            />
          </TabsContent>
        </Tabs>

        {/* Celebration Modal */}
        <CelebrationModal
          isOpen={celebrationModal.isOpen}
          onClose={() => setCelebrationModal({ isOpen: false })}
          achievement={celebrationModal.type === 'achievement' ? celebrationModal.data : undefined}
          levelUp={celebrationModal.type === 'levelUp' ? celebrationModal.data : undefined}
          milestone={celebrationModal.type === 'milestone' ? celebrationModal.data : undefined}
        />
      </div>
    </div>
  );
}