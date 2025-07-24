import { storage } from "./storage";
import type { 
  UserProgress, 
  UserAchievement, 
  LearningMilestone, 
  VirtualReward,
  InsertUserAchievement,
  InsertLearningMilestone,
  InsertVirtualReward
} from "@shared/schema";

// Achievement definitions
export const ACHIEVEMENTS = {
  FIRST_CORRECT: {
    id: "first_correct",
    name: "First Success",
    description: "Answer your first question correctly",
    icon: "CheckCircle",
    color: "green",
    points: 10
  },
  STREAK_5: {
    id: "streak_5",
    name: "On Fire!",
    description: "Get 5 questions correct in a row",
    icon: "Flame",
    color: "orange",
    points: 50
  },
  STREAK_10: {
    id: "streak_10",
    name: "Unstoppable",
    description: "Get 10 questions correct in a row",
    icon: "Zap",
    color: "yellow",
    points: 100
  },
  PERFECTIONIST: {
    id: "perfectionist",
    name: "Perfectionist",
    description: "Complete a practice session with 100% accuracy",
    icon: "Star",
    color: "gold",
    points: 75
  },
  DEDICATED_LEARNER: {
    id: "dedicated_learner",
    name: "Dedicated Learner",
    description: "Study for 7 days in a row",
    icon: "Calendar",
    color: "blue",
    points: 150
  },
  QUESTION_MASTER_50: {
    id: "question_master_50",
    name: "Question Master",
    description: "Answer 50 questions correctly",
    icon: "Trophy",
    color: "purple",
    points: 200
  },
  QUESTION_MASTER_100: {
    id: "question_master_100",
    name: "Century Club",
    description: "Answer 100 questions correctly",
    icon: "Crown",
    color: "gold",
    points: 500
  },
  SPEED_DEMON: {
    id: "speed_demon",
    name: "Speed Demon",
    description: "Answer 20 questions in under 10 minutes",
    icon: "Rocket",
    color: "red",
    points: 100
  },
  KNOWLEDGE_SEEKER: {
    id: "knowledge_seeker",
    name: "Knowledge Seeker",
    description: "Read 50 question explanations",
    icon: "BookOpen",
    color: "teal",
    points: 75
  },
  MILESTONE_ACHIEVER: {
    id: "milestone_achiever",
    name: "Milestone Achiever",
    description: "Complete your first learning milestone",
    icon: "Target",
    color: "green",
    points: 100
  }
};

// Virtual rewards
export const REWARDS = {
  STUDY_BOOST: {
    type: "study_boost",
    name: "Study Boost",
    description: "2x points for the next hour",
    icon: "Zap",
    rarity: "common"
  },
  GOLDEN_BADGE: {
    type: "badge",
    name: "Golden Scholar Badge",
    description: "A prestigious badge for dedicated learners",
    icon: "Award",
    rarity: "rare"
  },
  DIAMOND_STATUS: {
    type: "title",
    name: "Diamond Scholar",
    description: "An exclusive title for top performers",
    icon: "Diamond",
    rarity: "legendary"
  }
};

export class GamificationService {
  
  // Update user progress when they answer a question
  async updateQuestionProgress(userId: string, isCorrect: boolean, timeSpent: number): Promise<void> {
    const progress = await storage.getUserProgress(userId);
    if (!progress) return;

    const updates: Partial<UserProgress> = {
      questionsAnswered: progress.questionsAnswered + 1,
      studyTimeMinutes: progress.studyTimeMinutes + Math.round(timeSpent / 60),
      lastActivityAt: new Date()
    };

    if (isCorrect) {
      updates.correctAnswers = progress.correctAnswers + 1;
      updates.currentStreak = progress.currentStreak + 1;
      updates.longestStreak = Math.max(progress.longestStreak, progress.currentStreak + 1);
    } else {
      updates.currentStreak = 0;
    }

    // Calculate level based on total points
    const newPoints = progress.totalPoints + (isCorrect ? 10 : 2); // 10 points for correct, 2 for attempt
    updates.totalPoints = newPoints;
    updates.currentLevel = Math.floor(newPoints / 100) + 1; // Level up every 100 points

    await storage.updateUserProgress(userId, updates);

    // Check for achievements
    await this.checkAchievements(userId, updates);
  }

  // Check and unlock achievements based on progress
  async checkAchievements(userId: string, progress: Partial<UserProgress>): Promise<UserAchievement[]> {
    const existingAchievements = await storage.getUserAchievements(userId);
    const existingIds = existingAchievements.map(a => a.achievementId);
    const newAchievements: UserAchievement[] = [];

    // First correct answer
    if (progress.correctAnswers === 1 && !existingIds.includes(ACHIEVEMENTS.FIRST_CORRECT.id)) {
      const achievement = await this.unlockAchievement(userId, ACHIEVEMENTS.FIRST_CORRECT);
      newAchievements.push(achievement);
    }

    // Streak achievements
    if (progress.currentStreak === 5 && !existingIds.includes(ACHIEVEMENTS.STREAK_5.id)) {
      const achievement = await this.unlockAchievement(userId, ACHIEVEMENTS.STREAK_5);
      newAchievements.push(achievement);
    }

    if (progress.currentStreak === 10 && !existingIds.includes(ACHIEVEMENTS.STREAK_10.id)) {
      const achievement = await this.unlockAchievement(userId, ACHIEVEMENTS.STREAK_10);
      newAchievements.push(achievement);
    }

    // Question master achievements
    if (progress.correctAnswers === 50 && !existingIds.includes(ACHIEVEMENTS.QUESTION_MASTER_50.id)) {
      const achievement = await this.unlockAchievement(userId, ACHIEVEMENTS.QUESTION_MASTER_50);
      newAchievements.push(achievement);
    }

    if (progress.correctAnswers === 100 && !existingIds.includes(ACHIEVEMENTS.QUESTION_MASTER_100.id)) {
      const achievement = await this.unlockAchievement(userId, ACHIEVEMENTS.QUESTION_MASTER_100);
      newAchievements.push(achievement);
    }

    return newAchievements;
  }

  // Unlock a specific achievement
  async unlockAchievement(userId: string, achievementDef: any): Promise<UserAchievement> {
    const achievementData: InsertUserAchievement = {
      userId,
      achievementId: achievementDef.id,
      achievementName: achievementDef.name,
      achievementDescription: achievementDef.description,
      badgeIcon: achievementDef.icon,
      badgeColor: achievementDef.color,
      pointsAwarded: achievementDef.points
    };

    const achievement = await storage.unlockAchievement(achievementData);

    // Award points for the achievement
    const progress = await storage.getUserProgress(userId);
    if (progress) {
      await storage.updateUserProgress(userId, {
        totalPoints: progress.totalPoints + achievementDef.points,
        currentLevel: Math.floor((progress.totalPoints + achievementDef.points) / 100) + 1
      });
    }

    return achievement;
  }

  // Create daily/weekly milestones for users
  async createDailyMilestones(userId: string): Promise<LearningMilestone[]> {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const milestones: InsertLearningMilestone[] = [
      {
        userId,
        milestoneType: "daily_goal",
        milestoneName: "Daily Practice",
        milestoneDescription: "Answer 20 questions correctly today",
        targetValue: 20,
        dueDate: tomorrow,
        rewardPoints: 50
      },
      {
        userId,
        milestoneType: "accuracy_target",
        milestoneName: "Accuracy Goal",
        milestoneDescription: "Maintain 80% accuracy for today",
        targetValue: 80,
        dueDate: tomorrow,
        rewardPoints: 75
      }
    ];

    const createdMilestones: LearningMilestone[] = [];
    for (const milestone of milestones) {
      const created = await storage.createMilestone(milestone);
      createdMilestones.push(created);
    }

    return createdMilestones;
  }

  // Update milestone progress
  async updateMilestoneProgress(userId: string): Promise<void> {
    const milestones = await storage.getUserMilestones(userId);
    const progress = await storage.getUserProgress(userId);
    
    if (!progress) return;

    for (const milestone of milestones) {
      if (milestone.isCompleted) continue;

      let currentValue = 0;

      switch (milestone.milestoneType) {
        case "daily_goal":
          // Count questions answered today
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (progress.lastActivityAt && progress.lastActivityAt >= today) {
            currentValue = progress.correctAnswers; // Simplified - should track daily
          }
          break;

        case "accuracy_target":
          if (progress.questionsAnswered > 0) {
            currentValue = Math.round((progress.correctAnswers / progress.questionsAnswered) * 100);
          }
          break;
      }

      const isCompleted = currentValue >= milestone.targetValue;

      await storage.updateMilestone(milestone.id, {
        currentValue,
        isCompleted,
        completedAt: isCompleted ? new Date() : undefined
      });

      // Award reward points if milestone completed
      if (isCompleted && !milestone.isCompleted) {
        await storage.updateUserProgress(userId, {
          totalPoints: progress.totalPoints + milestone.rewardPoints
        });

        // Award a virtual reward
        await this.awardVirtualReward(userId, REWARDS.STUDY_BOOST);
      }
    }
  }

  // Award virtual rewards
  async awardVirtualReward(userId: string, rewardDef: any): Promise<VirtualReward> {
    const rewardData: InsertVirtualReward = {
      userId,
      rewardType: rewardDef.type,
      rewardName: rewardDef.name,
      rewardDescription: rewardDef.description,
      rewardIcon: rewardDef.icon,
      rewardRarity: rewardDef.rarity,
      isEquipped: false
    };

    return await storage.awardReward(rewardData);
  }

  // Get user's gamification dashboard data
  async getUserGamificationData(userId: string) {
    const [progress, achievements, milestones, rewards] = await Promise.all([
      storage.getUserProgress(userId),
      storage.getUserAchievements(userId),
      storage.getUserMilestones(userId),
      storage.getUserRewards(userId)
    ]);

    // Calculate accuracy percentage
    const accuracy = progress && progress.questionsAnswered > 0 
      ? Math.round((progress.correctAnswers / progress.questionsAnswered) * 100)
      : 0;

    // Calculate progress to next level
    const currentLevelPoints = (progress?.currentLevel || 1 - 1) * 100;
    const nextLevelPoints = (progress?.currentLevel || 1) * 100;
    const progressToNextLevel = progress 
      ? Math.round(((progress.totalPoints - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100)
      : 0;

    return {
      progress: progress || {
        totalPoints: 0,
        currentLevel: 1,
        currentStreak: 0,
        longestStreak: 0,
        questionsAnswered: 0,
        correctAnswers: 0,
        studyTimeMinutes: 0
      },
      achievements,
      milestones,
      rewards,
      stats: {
        accuracy,
        progressToNextLevel,
        completedMilestones: milestones.filter(m => m.isCompleted).length,
        activeMilestones: milestones.filter(m => !m.isCompleted).length
      }
    };
  }
}

export const gamificationService = new GamificationService();