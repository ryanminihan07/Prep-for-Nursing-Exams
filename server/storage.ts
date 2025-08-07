import {
  users,
  courses,
  quizzes,
  enrollments,
  quizAttempts,
  questions,
  userQuestionProgress,
  bookmarkedQuestions,
  studyPlans,
  studyPlanTasks,
  examSimulations,
  examAttempts,
  studyMaterials,
  emailPreferences,
  emailLogs,
  supportTickets,
  supportMessages,
  testimonials,
  freeTrialAccess,
  chatConversations,
  chatMessages,
  userAchievements,
  userProgress,
  learningMilestones,
  virtualRewards,
  referralCodes,
  referrals,
  discountCodes,
  type User,
  type UpsertUser,
  type Course,
  type InsertCourse,
  type Quiz,
  type InsertQuiz,
  type Enrollment,
  type InsertEnrollment,
  type QuizAttempt,
  type InsertQuizAttempt,
  type Question,
  type InsertQuestion,
  type UserQuestionProgress,
  type InsertUserQuestionProgress,
  type BookmarkedQuestion,
  type InsertBookmarkedQuestion,
  type StudyPlan,
  type InsertStudyPlan,
  type StudyPlanTask,
  type InsertStudyPlanTask,
  type ExamSimulation,
  type InsertExamSimulation,
  type ExamAttempt,
  type InsertExamAttempt,
  type StudyMaterial,
  type InsertStudyMaterial,
  type EmailPreferences,
  type InsertEmailPreferences,
  type EmailLog,
  type InsertEmailLog,
  type SupportTicket,
  type InsertSupportTicket,
  type SupportMessage,
  type InsertSupportMessage,
  type Testimonial,
  type InsertTestimonial,
  type FreeTrialAccess,
  type InsertFreeTrialAccess,
  type ChatConversation,
  type InsertChatConversation,
  type ChatMessage,
  type InsertChatMessage,
  type UserAchievement,
  type InsertUserAchievement,
  type UserProgress,
  type InsertUserProgress,
  type LearningMilestone,
  type InsertLearningMilestone,
  type VirtualReward,
  type InsertVirtualReward,
  type ReferralCode,
  type InsertReferralCode,
  type Referral,
  type InsertReferral,
  type DiscountCode,
  type InsertDiscountCode,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, sql } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  createUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;
  
  // Courses
  getAllCourses(): Promise<Course[]>;
  getCourse(id: number): Promise<Course | undefined>;
  getCoursesByCategory(category: string): Promise<Course[]>;
  createCourse(course: InsertCourse): Promise<Course>;
  updateCourse(id: number, course: Partial<InsertCourse>): Promise<Course | undefined>;
  deleteCourse(id: number): Promise<boolean>;
  
  // Quizzes
  getQuizzesByCourse(courseId: number): Promise<Quiz[]>;
  getAllQuizzes(): Promise<Quiz[]>;
  getQuiz(id: number): Promise<Quiz | undefined>;
  createQuiz(quiz: InsertQuiz): Promise<Quiz>;
  updateQuiz(id: number, quiz: Partial<InsertQuiz>): Promise<Quiz | undefined>;
  deleteQuiz(id: number): Promise<boolean>;
  
  // Enrollments
  getUserEnrollments(userId: string): Promise<(Enrollment & { course: Course })[]>;
  getEnrollment(userId: string, courseId: number): Promise<Enrollment | undefined>;
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  updateEnrollmentProgress(id: number, progress: number, completedModules: string[]): Promise<Enrollment | undefined>;
  
  // Quiz Attempts
  getUserQuizAttempts(userId: string): Promise<(QuizAttempt & { quiz: Quiz })[]>;
  createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt>;
  
  // Questions
  getQuestionsByTopic(topicId: string): Promise<Question[]>;
  getQuestion(id: number): Promise<Question | undefined>;
  createQuestion(question: InsertQuestion): Promise<Question>;
  createManyQuestions(questions: InsertQuestion[]): Promise<Question[]>;
  
  // User Question Progress
  getUserQuestionProgress(userId: string, questionId: number): Promise<UserQuestionProgress | undefined>;
  saveUserQuestionProgress(progress: InsertUserQuestionProgress): Promise<UserQuestionProgress>;
  getUserTopicProgress(userId: string, topicId: string): Promise<{ total: number; attempted: number; correct: number }>;
  
  // Bookmarks
  getBookmarkedQuestions(userId: string): Promise<(BookmarkedQuestion & { question: Question })[]>;
  toggleBookmark(userId: string, questionId: number, notes?: string): Promise<boolean>;
  isQuestionBookmarked(userId: string, questionId: number): Promise<boolean>;
  
  // Study Plans
  getStudyPlans(userId: string): Promise<StudyPlan[]>;
  getActiveStudyPlan(userId: string): Promise<StudyPlan | undefined>;
  createStudyPlan(plan: InsertStudyPlan): Promise<StudyPlan>;
  getStudyPlanTasks(planId: number): Promise<StudyPlanTask[]>;
  updateStudyPlanTask(taskId: number, progress: Partial<StudyPlanTask>): Promise<StudyPlanTask | undefined>;
  
  // Exam Simulations
  getExamSimulations(examType: string): Promise<ExamSimulation[]>;
  getExamSimulation(id: number): Promise<ExamSimulation | undefined>;
  createExamAttempt(attempt: InsertExamAttempt): Promise<ExamAttempt>;
  getExamAttempts(userId: string): Promise<(ExamAttempt & { simulation: ExamSimulation })[]>;
  updateExamAttempt(id: number, data: Partial<ExamAttempt>): Promise<ExamAttempt | undefined>;
  
  // Study Materials
  getStudyMaterials(topicId: string): Promise<StudyMaterial[]>;
  getStudyMaterial(id: number): Promise<StudyMaterial | undefined>;
  
  // Email Preferences
  getEmailPreferences(userId: string): Promise<EmailPreferences | undefined>;
  updateEmailPreferences(userId: string, prefs: Partial<EmailPreferences>): Promise<EmailPreferences>;
  createEmailLog(log: InsertEmailLog): Promise<EmailLog>;
  
  // Support
  createSupportTicket(ticket: InsertSupportTicket): Promise<SupportTicket>;
  getSupportTickets(userId: string): Promise<SupportTicket[]>;
  getSupportTicket(id: number): Promise<SupportTicket | undefined>;
  addSupportMessage(message: InsertSupportMessage): Promise<SupportMessage>;
  getSupportMessages(ticketId: number): Promise<SupportMessage[]>;
  
  // Testimonials
  getTestimonials(examType?: string): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  // Free Trial
  createFreeTrialAccess(access: InsertFreeTrialAccess): Promise<FreeTrialAccess>;
  getFreeTrialAccess(email: string): Promise<FreeTrialAccess | undefined>;
  updateFreeTrialAccess(email: string, data: Partial<FreeTrialAccess>): Promise<FreeTrialAccess | undefined>;
  
  // AI Chatbot
  getChatConversations(userId: string): Promise<ChatConversation[]>;
  getChatConversation(id: number): Promise<ChatConversation | undefined>;
  createChatConversation(conversation: InsertChatConversation): Promise<ChatConversation>;
  updateChatConversation(id: number, data: Partial<ChatConversation>): Promise<ChatConversation | undefined>;
  getChatMessages(conversationId: number): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  deleteChatConversation(id: number, userId: string): Promise<boolean>;

  // Gamification operations
  getUserProgress(userId: string): Promise<UserProgress | undefined>;
  updateUserProgress(userId: string, progress: Partial<UserProgress>): Promise<UserProgress>;
  getUserAchievements(userId: string): Promise<UserAchievement[]>;
  unlockAchievement(achievement: InsertUserAchievement): Promise<UserAchievement>;
  getUserMilestones(userId: string): Promise<LearningMilestone[]>;
  createMilestone(milestone: InsertLearningMilestone): Promise<LearningMilestone>;
  updateMilestone(id: number, updates: Partial<LearningMilestone>): Promise<LearningMilestone | undefined>;
  getUserRewards(userId: string): Promise<VirtualReward[]>;
  awardReward(reward: InsertVirtualReward): Promise<VirtualReward>;

  // Referral system operations
  generateReferralCode(userId: string): Promise<ReferralCode>;
  getReferralCodeByUser(userId: string): Promise<ReferralCode | undefined>;
  getReferralCodeByCode(code: string): Promise<ReferralCode | undefined>;
  createReferral(referral: InsertReferral): Promise<Referral>;
  getUserReferrals(userId: string): Promise<Referral[]>;
  getReferralsByReferrer(referrerId: string): Promise<Referral[]>;
  createDiscountCode(discount: InsertDiscountCode): Promise<DiscountCode>;
  getDiscountCode(code: string): Promise<DiscountCode | undefined>;
  getUserDiscountCodes(userId: string): Promise<DiscountCode[]>;
  useDiscountCode(id: number): Promise<DiscountCode | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const [updatedUser] = await db
      .update(users)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    return updatedUser || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async createUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }

  // Courses
  async getAllCourses(): Promise<Course[]> {
    return await db.select().from(courses);
  }

  async getCourse(id: number): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  async getCoursesByCategory(category: string): Promise<Course[]> {
    return await db.select().from(courses).where(eq(courses.category, category));
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const [course] = await db.insert(courses).values(insertCourse).returning();
    return course;
  }

  async updateCourse(id: number, courseData: Partial<InsertCourse>): Promise<Course | undefined> {
    const [updatedCourse] = await db
      .update(courses)
      .set(courseData)
      .where(eq(courses.id, id))
      .returning();
    return updatedCourse;
  }

  async deleteCourse(id: number): Promise<boolean> {
    const result = await db.delete(courses).where(eq(courses.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Quizzes
  async getQuizzesByCourse(courseId: number): Promise<Quiz[]> {
    return await db.select().from(quizzes).where(eq(quizzes.courseId, courseId));
  }

  async getAllQuizzes(): Promise<Quiz[]> {
    return await db.select().from(quizzes);
  }

  async getQuiz(id: number): Promise<Quiz | undefined> {
    const [quiz] = await db.select().from(quizzes).where(eq(quizzes.id, id));
    return quiz;
  }

  async createQuiz(insertQuiz: InsertQuiz): Promise<Quiz> {
    const [quiz] = await db.insert(quizzes).values(insertQuiz).returning();
    return quiz;
  }

  async updateQuiz(id: number, quizData: Partial<InsertQuiz>): Promise<Quiz | undefined> {
    const [updatedQuiz] = await db
      .update(quizzes)
      .set(quizData)
      .where(eq(quizzes.id, id))
      .returning();
    return updatedQuiz;
  }

  async deleteQuiz(id: number): Promise<boolean> {
    const result = await db.delete(quizzes).where(eq(quizzes.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Enrollments
  async getUserEnrollments(userId: string): Promise<(Enrollment & { course: Course })[]> {
    const results = await db
      .select()
      .from(enrollments)
      .innerJoin(courses, eq(enrollments.courseId, courses.id))
      .where(eq(enrollments.userId, userId));
    
    return results.map(({ enrollments: enrollment, courses: course }) => ({
      ...enrollment,
      course,
    }));
  }

  async getEnrollment(userId: string, courseId: number): Promise<Enrollment | undefined> {
    const [enrollment] = await db
      .select()
      .from(enrollments)
      .where(and(eq(enrollments.userId, userId), eq(enrollments.courseId, courseId)));
    
    return enrollment;
  }

  async createEnrollment(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const [enrollment] = await db.insert(enrollments).values(insertEnrollment).returning();
    return enrollment;
  }

  async updateEnrollmentProgress(id: number, progress: number, completedModules: string[]): Promise<Enrollment | undefined> {
    const [updatedEnrollment] = await db
      .update(enrollments)
      .set({ progress, completedModules })
      .where(eq(enrollments.id, id))
      .returning();
    return updatedEnrollment;
  }

  // Quiz Attempts
  async getUserQuizAttempts(userId: string): Promise<(QuizAttempt & { quiz: Quiz })[]> {
    const results = await db
      .select()
      .from(quizAttempts)
      .innerJoin(quizzes, eq(quizAttempts.quizId, quizzes.id))
      .where(eq(quizAttempts.userId, userId));
    
    return results.map(({ quiz_attempts: attempt, quizzes: quiz }) => ({
      ...attempt,
      quiz,
    }));
  }

  async createQuizAttempt(insertQuizAttempt: InsertQuizAttempt): Promise<QuizAttempt> {
    const [quizAttempt] = await db.insert(quizAttempts).values(insertQuizAttempt).returning();
    return quizAttempt;
  }

  // Questions
  async getQuestionsByTopic(topicId: string): Promise<Question[]> {
    return await db
      .select()
      .from(questions)
      .where(eq(questions.topicId, topicId))
      .orderBy(questions.orderIndex);
  }

  async getQuestion(id: number): Promise<Question | undefined> {
    const [question] = await db.select().from(questions).where(eq(questions.id, id));
    return question;
  }

  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const [question] = await db
      .insert(questions)
      .values(insertQuestion)
      .returning();
    return question;
  }

  async createManyQuestions(insertQuestions: InsertQuestion[]): Promise<Question[]> {
    if (insertQuestions.length === 0) return [];
    const createdQuestions = await db
      .insert(questions)
      .values(insertQuestions)
      .returning();
    return createdQuestions;
  }

  // User Question Progress
  async getUserQuestionProgress(userId: string, questionId: number): Promise<UserQuestionProgress | undefined> {
    const [progress] = await db
      .select()
      .from(userQuestionProgress)
      .where(
        and(
          eq(userQuestionProgress.userId, userId),
          eq(userQuestionProgress.questionId, questionId)
        )
      );
    return progress;
  }

  async saveUserQuestionProgress(progress: InsertUserQuestionProgress): Promise<UserQuestionProgress> {
    // Check if progress already exists
    const existing = await this.getUserQuestionProgress(progress.userId!, progress.questionId!);
    
    if (existing) {
      // Update existing progress
      const [updated] = await db
        .update(userQuestionProgress)
        .set({
          selectedAnswer: progress.selectedAnswer,
          isCorrect: progress.isCorrect,
          viewedExplanation: progress.viewedExplanation,
          attemptedAt: new Date(),
        })
        .where(eq(userQuestionProgress.id, existing.id))
        .returning();
      return updated;
    } else {
      // Create new progress
      const [savedProgress] = await db
        .insert(userQuestionProgress)
        .values(progress)
        .returning();
      return savedProgress;
    }
  }

  async getUserTopicProgress(userId: string, topicId: string): Promise<{ total: number; attempted: number; correct: number }> {
    const topicQuestions = await db
      .select()
      .from(questions)
      .where(eq(questions.topicId, topicId));
    
    // If no questions exist for this topic, return early
    if (topicQuestions.length === 0) {
      return {
        total: 0,
        attempted: 0,
        correct: 0,
      };
    }
    
    const userProgress = await db
      .select()
      .from(userQuestionProgress)
      .where(
        and(
          eq(userQuestionProgress.userId, userId),
          sql`${userQuestionProgress.questionId} IN (${sql.join(topicQuestions.map(q => q.id), sql`, `)})`
        )
      );

    return {
      total: topicQuestions.length,
      attempted: userProgress.length,
      correct: userProgress.filter(p => p.isCorrect).length,
    };
  }


  
  // Helper method to get sample questions for free trial
  async getFreeSampleQuestions(): Promise<Question[]> {
    // Get 10 random questions from various categories
    const allQuestions = await db.select().from(questions);
    
    // Shuffle and take first 10
    const shuffled = allQuestions.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 10);
  }

  // Stub implementations for other methods (to fix LSP errors temporarily)
  async getBookmarkedQuestions(userId: string): Promise<(BookmarkedQuestion & { question: Question })[]> {
    return [];
  }
  
  async toggleBookmark(userId: string, questionId: number, notes?: string): Promise<boolean> {
    return false;
  }
  
  async isQuestionBookmarked(userId: string, questionId: number): Promise<boolean> {
    return false;
  }
  
  async getStudyPlans(userId: string): Promise<StudyPlan[]> {
    return await db.select().from(studyPlans).where(eq(studyPlans.userId, userId));
  }
  
  async getActiveStudyPlan(userId: string): Promise<StudyPlan | undefined> {
    const [plan] = await db.select().from(studyPlans).where(
      and(eq(studyPlans.userId, userId), eq(studyPlans.isActive, true))
    );
    return plan;
  }
  
  async createStudyPlan(plan: InsertStudyPlan): Promise<StudyPlan> {
    const [result] = await db.insert(studyPlans).values(plan).returning();
    return result;
  }
  
  async getStudyPlanTasks(planId: number): Promise<StudyPlanTask[]> {
    return await db.select().from(studyPlanTasks).where(eq(studyPlanTasks.studyPlanId, planId));
  }
  
  async updateStudyPlanTask(taskId: number, progress: Partial<StudyPlanTask>): Promise<StudyPlanTask | undefined> {
    const [result] = await db
      .update(studyPlanTasks)
      .set(progress)
      .where(eq(studyPlanTasks.id, taskId))
      .returning();
    return result;
  }
  
  async getExamSimulations(examType: string): Promise<ExamSimulation[]> {
    return [];
  }
  
  async getExamSimulation(id: number): Promise<ExamSimulation | undefined> {
    return undefined;
  }
  
  async createExamAttempt(attempt: InsertExamAttempt): Promise<ExamAttempt> {
    const [result] = await db.insert(examAttempts).values(attempt).returning();
    return result;
  }
  
  async getExamAttempts(userId: string): Promise<(ExamAttempt & { simulation: ExamSimulation })[]> {
    return [];
  }
  
  async updateExamAttempt(id: number, data: Partial<ExamAttempt>): Promise<ExamAttempt | undefined> {
    return undefined;
  }
  
  async getStudyMaterials(topicId: string): Promise<StudyMaterial[]> {
    return [];
  }
  
  async getStudyMaterial(id: number): Promise<StudyMaterial | undefined> {
    return undefined;
  }
  
  async getEmailPreferences(userId: string): Promise<EmailPreferences | undefined> {
    const [prefs] = await db.select().from(emailPreferences).where(eq(emailPreferences.userId, userId));
    return prefs;
  }
  
  async updateEmailPreferences(userId: string, prefs: Partial<EmailPreferences>): Promise<EmailPreferences> {
    const [existing] = await db.select().from(emailPreferences).where(eq(emailPreferences.userId, userId));
    
    if (existing) {
      const [result] = await db.update(emailPreferences)
        .set(prefs)
        .where(eq(emailPreferences.userId, userId))
        .returning();
      return result;
    } else {
      const [result] = await db.insert(emailPreferences)
        .values({ userId, ...prefs })
        .returning();
      return result;
    }
  }
  
  async createEmailLog(log: InsertEmailLog): Promise<EmailLog> {
    const [result] = await db.insert(emailLogs).values(log).returning();
    return result;
  }
  
  async createSupportTicket(ticket: InsertSupportTicket): Promise<SupportTicket> {
    const [result] = await db.insert(supportTickets).values(ticket).returning();
    return result;
  }
  
  async getSupportTickets(userId: string): Promise<SupportTicket[]> {
    return [];
  }
  
  async getSupportTicket(id: number): Promise<SupportTicket | undefined> {
    return undefined;
  }
  
  async addSupportMessage(message: InsertSupportMessage): Promise<SupportMessage> {
    const [result] = await db.insert(supportMessages).values(message).returning();
    return result;
  }
  
  async getSupportMessages(ticketId: number): Promise<SupportMessage[]> {
    return [];
  }
  
  async getTestimonials(examType?: string): Promise<Testimonial[]> {
    return [];
  }
  
  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [result] = await db.insert(testimonials).values(testimonial).returning();
    return result;
  }

  async createFreeTrialAccess(access: InsertFreeTrialAccess): Promise<FreeTrialAccess> {
    const [result] = await db.insert(freeTrialAccess).values(access).returning();
    return result;
  }

  async getFreeTrialAccess(email: string): Promise<FreeTrialAccess | undefined> {
    const [result] = await db.select().from(freeTrialAccess).where(eq(freeTrialAccess.email, email));
    return result;
  }

  async updateFreeTrialAccess(email: string, data: Partial<FreeTrialAccess>): Promise<FreeTrialAccess | undefined> {
    const [result] = await db.update(freeTrialAccess)
      .set(data)
      .where(eq(freeTrialAccess.email, email))
      .returning();
    return result;
  }

  // AI Chatbot methods
  async getChatConversations(userId: string): Promise<ChatConversation[]> {
    return await db.select()
      .from(chatConversations)
      .where(eq(chatConversations.userId, userId))
      .orderBy(sql`${chatConversations.updatedAt} DESC`);
  }

  async getChatConversation(id: number): Promise<ChatConversation | undefined> {
    const [result] = await db.select()
      .from(chatConversations)
      .where(eq(chatConversations.id, id));
    return result;
  }

  async createChatConversation(conversation: InsertChatConversation): Promise<ChatConversation> {
    const [result] = await db.insert(chatConversations)
      .values(conversation)
      .returning();
    return result;
  }

  async updateChatConversation(id: number, data: Partial<ChatConversation>): Promise<ChatConversation | undefined> {
    const [result] = await db.update(chatConversations)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(chatConversations.id, id))
      .returning();
    return result;
  }

  async getChatMessages(conversationId: number): Promise<ChatMessage[]> {
    return await db.select()
      .from(chatMessages)
      .where(eq(chatMessages.conversationId, conversationId))
      .orderBy(chatMessages.createdAt);
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const [result] = await db.insert(chatMessages)
      .values(message)
      .returning();
    return result;
  }

  async deleteChatConversation(id: number, userId: string): Promise<boolean> {
    const conversation = await this.getChatConversation(id);
    if (!conversation || conversation.userId !== userId) {
      return false;
    }
    
    // Delete messages first
    await db.delete(chatMessages).where(eq(chatMessages.conversationId, id));
    
    // Then delete conversation
    await db.delete(chatConversations).where(eq(chatConversations.id, id));
    
    return true;
  }

  // Gamification operations
  async getUserProgress(userId: string): Promise<UserProgress | undefined> {
    const [progress] = await db.select().from(userProgress).where(eq(userProgress.userId, userId));
    if (!progress) {
      // Create initial progress for new users
      const [newProgress] = await db.insert(userProgress)
        .values({ userId })
        .returning();
      return newProgress;
    }
    return progress;
  }

  async updateUserProgress(userId: string, updates: Partial<UserProgress>): Promise<UserProgress> {
    const existing = await this.getUserProgress(userId);
    if (!existing) {
      const [newProgress] = await db.insert(userProgress)
        .values({ userId, ...updates })
        .returning();
      return newProgress;
    }

    const [updatedProgress] = await db.update(userProgress)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(userProgress.userId, userId))
      .returning();
    
    return updatedProgress;
  }

  async getUserAchievements(userId: string): Promise<UserAchievement[]> {
    return await db.select()
      .from(userAchievements)
      .where(eq(userAchievements.userId, userId))
      .orderBy(userAchievements.unlockedAt);
  }

  async unlockAchievement(achievement: InsertUserAchievement): Promise<UserAchievement> {
    // Check if achievement already exists
    const existing = await db.select()
      .from(userAchievements)
      .where(and(
        eq(userAchievements.userId, achievement.userId!),
        eq(userAchievements.achievementId, achievement.achievementId)
      ));

    if (existing.length > 0) {
      return existing[0];
    }

    const [newAchievement] = await db.insert(userAchievements)
      .values(achievement)
      .returning();
    
    return newAchievement;
  }

  async getUserMilestones(userId: string): Promise<LearningMilestone[]> {
    return await db.select()
      .from(learningMilestones)
      .where(eq(learningMilestones.userId, userId))
      .orderBy(learningMilestones.createdAt);
  }

  async createMilestone(milestone: InsertLearningMilestone): Promise<LearningMilestone> {
    const [newMilestone] = await db.insert(learningMilestones)
      .values(milestone)
      .returning();
    
    return newMilestone;
  }

  async updateMilestone(id: number, updates: Partial<LearningMilestone>): Promise<LearningMilestone | undefined> {
    const [updatedMilestone] = await db.update(learningMilestones)
      .set(updates)
      .where(eq(learningMilestones.id, id))
      .returning();
    
    return updatedMilestone;
  }

  async getUserRewards(userId: string): Promise<VirtualReward[]> {
    return await db.select()
      .from(virtualRewards)
      .where(eq(virtualRewards.userId, userId))
      .orderBy(virtualRewards.earnedAt);
  }

  async awardReward(reward: InsertVirtualReward): Promise<VirtualReward> {
    const [newReward] = await db.insert(virtualRewards)
      .values(reward)
      .returning();
    
    return newReward;
  }

  // Referral system operations
  async generateReferralCode(userId: string): Promise<ReferralCode> {
    // Generate unique code without checking existing (to avoid infinite loop)
    const user = await this.getUser(userId);
    const firstName = user?.firstName || 'USER';
    const randomString = Math.random().toString(36).substring(2, 6).toUpperCase();
    const code = `${firstName.substring(0, 2).toUpperCase()}${randomString}`;

    try {
      const [referralCode] = await db.insert(referralCodes).values({
        userId,
        code,
        isActive: true,
        totalUses: 0,
      }).returning();

      return referralCode;
    } catch (error) {
      console.error('Error creating referral code:', error);
      // Try with raw SQL if Drizzle schema mismatch
      try {
        const result = await db.execute(`
          INSERT INTO referral_codes (user_id, code, is_active, total_uses)
          VALUES ($1, $2, $3, $4)
          RETURNING *
        `, [userId, code, true, 0]);
        
        if (result.rows && result.rows.length > 0) {
          const row = result.rows[0] as any;
          return {
            id: row.id as number,
            userId: row.user_id as string,
            code: row.code as string,
            isActive: row.is_active as boolean,
            totalUses: row.total_uses as number,
            createdAt: row.created_at as Date | null,
            maxUses: null,
            expiresAt: null
          };
        }
        throw new Error('No rows returned');
      } catch (rawError) {
        console.error('Raw SQL insert failed:', rawError);
        throw rawError;
      }
    }
  }

  async getReferralCodeByUser(userId: string): Promise<ReferralCode | undefined> {
    try {
      // Use raw SQL to avoid Drizzle schema issues
      const result = await db.execute(`
        SELECT id, user_id, code, is_active, total_uses, created_at
        FROM referral_codes 
        WHERE user_id = $1 
        LIMIT 1
      `, [userId]);
      
      if (result.rows && result.rows.length > 0) {
        const row = result.rows[0] as any;
        return {
          id: row.id as number,
          userId: row.user_id as string,
          code: row.code as string,
          isActive: row.is_active as boolean,
          totalUses: row.total_uses as number,
          createdAt: row.created_at as Date | null,
          maxUses: null,
          expiresAt: null
        };
      }
      
      // If no code exists, generate one
      return await this.generateReferralCode(userId);
    } catch (error) {
      console.error('Error getting referral code:', error);
      await this.createReferralTablesIfNeeded();
      
      // Try again after creating tables
      try {
        const result = await db.execute(`
          SELECT id, user_id, code, is_active, total_uses, created_at
          FROM referral_codes 
          WHERE user_id = $1 
          LIMIT 1
        `, [userId]);
        
        if (result.rows && result.rows.length > 0) {
          const row = result.rows[0] as any;
          return {
            id: row.id as number,
            userId: row.user_id as string,
            code: row.code as string,
            isActive: row.is_active as boolean,
            totalUses: row.total_uses as number,
            createdAt: row.created_at as Date | null,
            maxUses: null,
            expiresAt: null
          };
        }
        
        // Generate new code if none found
        return await this.generateReferralCode(userId);
      } catch (innerError) {
        console.error('Error after creating tables:', innerError);
        return undefined;
      }
    }
  }

  private async createReferralTablesIfNeeded(): Promise<void> {
    try {
      // Create referral_codes table if it doesn't exist
      await db.execute(`
        CREATE TABLE IF NOT EXISTS referral_codes (
          id SERIAL PRIMARY KEY,
          user_id VARCHAR REFERENCES users(id) NOT NULL,
          code VARCHAR(255) UNIQUE NOT NULL,
          is_active BOOLEAN NOT NULL DEFAULT true,
          total_uses INTEGER NOT NULL DEFAULT 0,
          created_at TIMESTAMP DEFAULT NOW()
        )
      `);
      
      // Create referrals table if it doesn't exist
      await db.execute(`
        CREATE TABLE IF NOT EXISTS referrals (
          id SERIAL PRIMARY KEY,
          referrer_id VARCHAR REFERENCES users(id) NOT NULL,
          referred_id VARCHAR REFERENCES users(id) NOT NULL,
          referral_code VARCHAR(255) NOT NULL,
          discount_used BOOLEAN NOT NULL DEFAULT false,
          referrer_reward_claimed BOOLEAN NOT NULL DEFAULT false,
          created_at TIMESTAMP DEFAULT NOW()
        )
      `);
      
      // Create discount_codes table if it doesn't exist
      await db.execute(`
        CREATE TABLE IF NOT EXISTS discount_codes (
          id SERIAL PRIMARY KEY,
          user_id VARCHAR REFERENCES users(id) NOT NULL,
          code VARCHAR(30) UNIQUE NOT NULL,
          discount_type TEXT NOT NULL,
          discount_value INTEGER NOT NULL,
          is_used BOOLEAN NOT NULL DEFAULT false,
          used_at TIMESTAMP,
          expires_at TIMESTAMP NOT NULL,
          description TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW()
        )
      `);
    } catch (error) {
      console.error('Error creating referral tables:', error);
    }
  }

  async getReferralCodeByCode(code: string): Promise<ReferralCode | undefined> {
    const [referralCode] = await db.select().from(referralCodes).where(eq(referralCodes.code, code));
    return referralCode;
  }

  async createReferral(insertReferral: InsertReferral): Promise<Referral> {
    const [referral] = await db.insert(referrals).values(insertReferral).returning();
    
    // Update referral code usage count
    await db.update(referralCodes)
      .set({ totalUses: sql`${referralCodes.totalUses} + 1` })
      .where(eq(referralCodes.code, insertReferral.referralCode));

    return referral;
  }

  async getUserReferrals(userId: string): Promise<Referral[]> {
    return await db.select().from(referrals).where(eq(referrals.referredId, userId));
  }

  async getReferralsByReferrer(referrerId: string): Promise<Referral[]> {
    try {
      return await db.select().from(referrals).where(eq(referrals.referrerId, referrerId));
    } catch (error) {
      console.error('Error getting referrals:', error);
      await this.createReferralTablesIfNeeded();
      return [];
    }
  }

  async createDiscountCode(insertDiscount: InsertDiscountCode): Promise<DiscountCode> {
    const [discount] = await db.insert(discountCodes).values(insertDiscount).returning();
    return discount;
  }

  async getDiscountCode(code: string): Promise<DiscountCode | undefined> {
    const [discount] = await db.select().from(discountCodes).where(eq(discountCodes.code, code));
    return discount;
  }

  async getUserDiscountCodes(userId: string): Promise<DiscountCode[]> {
    try {
      return await db.select().from(discountCodes).where(eq(discountCodes.userId, userId));
    } catch (error) {
      console.error('Error getting discount codes:', error);
      await this.createReferralTablesIfNeeded();
      return [];
    }
  }

  async useDiscountCode(id: number): Promise<DiscountCode | undefined> {
    const [usedDiscount] = await db.update(discountCodes)
      .set({ 
        isUsed: true, 
        usedAt: new Date() 
      })
      .where(eq(discountCodes.id, id))
      .returning();
    return usedDiscount;
  }
}

export const storage = new DatabaseStorage();