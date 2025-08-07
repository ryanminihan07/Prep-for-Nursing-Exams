import { pgTable, text, serial, integer, boolean, timestamp, jsonb, varchar, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (updated for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: text("role").notNull().default("student"), // student, admin
  adminBypass: boolean("admin_bypass").notNull().default(false), // allows admin to access student features without payment
  passwordHash: varchar("password_hash"), // For manual auth
  phoneNumber: varchar("phone_number"),
  lastLoginAt: timestamp("last_login_at"),
  
  // Payment verification fields - PRODUCT-SPECIFIC ACCESS
  paymentStatus: text("payment_status").notNull().default("unpaid"), // unpaid, trial, paid, expired
  
  // HESI access control
  hesiSubscriptionType: text("hesi_subscription_type"), // 1-month, 3-month
  hesiSubscriptionPrice: integer("hesi_subscription_price"), // price paid in cents
  hesiSubscriptionStartDate: timestamp("hesi_subscription_start_date"),
  hesiSubscriptionEndDate: timestamp("hesi_subscription_end_date"),
  hesiPaymentReference: text("hesi_payment_reference"),
  
  // TEAS access control
  teasSubscriptionType: text("teas_subscription_type"), // 1-month, 3-month
  teasSubscriptionPrice: integer("teas_subscription_price"), // price paid in cents
  teasSubscriptionStartDate: timestamp("teas_subscription_start_date"),
  teasSubscriptionEndDate: timestamp("teas_subscription_end_date"),
  teasPaymentReference: text("teas_payment_reference"),
  
  // NCLEX access control
  nclexSubscriptionType: text("nclex_subscription_type"), // 1-month, 3-month
  nclexSubscriptionPrice: integer("nclex_subscription_price"), // price paid in cents
  nclexSubscriptionStartDate: timestamp("nclex_subscription_start_date"),
  nclexSubscriptionEndDate: timestamp("nclex_subscription_end_date"),
  nclexPaymentReference: text("nclex_payment_reference"),
  
  trialStartDate: timestamp("trial_start_date"),
  trialEndDate: timestamp("trial_end_date"),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  shortDescription: text("short_description").notNull(),
  category: text("category").notNull(),
  level: text("level").notNull(),
  duration: integer("duration").notNull(), // in hours
  price: integer("price").notNull(), // in cents
  imageUrl: text("image_url").notNull(),
  rating: integer("rating").notNull().default(50), // out of 100
  studentCount: integer("student_count").notNull().default(0),
  modules: jsonb("modules").notNull().default([]),
  instructorName: text("instructor_name").notNull(),
  instructorTitle: text("instructor_title").notNull(),
  instructorBio: text("instructor_bio").notNull(),
  instructorImage: text("instructor_image").notNull(),
  features: jsonb("features").notNull().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const quizzes = pgTable("quizzes", {
  id: serial("id").primaryKey(),
  courseId: integer("course_id").references(() => courses.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  timeLimit: integer("time_limit"), // in minutes
  questionCount: integer("question_count").notNull(),
  passingScore: integer("passing_score").notNull(), // percentage
  questions: jsonb("questions").notNull().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const enrollments = pgTable("enrollments", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  courseId: integer("course_id").references(() => courses.id),
  progress: integer("progress").notNull().default(0), // percentage
  completedModules: jsonb("completed_modules").notNull().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const quizAttempts = pgTable("quiz_attempts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  quizId: integer("quiz_id").references(() => quizzes.id),
  score: integer("score").notNull(), // percentage
  answers: jsonb("answers").notNull().default({}),
  completedAt: timestamp("completed_at").defaultNow(),
});

// Questions table for revision content
export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  topicId: text("topic_id").notNull(), // e.g., "ati-teas-7-mathematics"
  topicName: text("topic_name").notNull(), // e.g., "ATI TEAS 7 Mathematics"
  product: text("product").notNull(), // HESI, TEAS, NCLEX
  category: text("category").notNull(), // e.g., "Numbers and Operations", "Algebra", etc.
  difficulty: text("difficulty").notNull(), // easy, medium, hard
  questionText: text("question_text").notNull(),
  passageText: text("passage_text"), // For reading comprehension questions
  passageId: text("passage_id"), // Groups questions by passage (e.g., "passage-1", "passage-2")
  options: jsonb("options").notNull(), // Array of {id: 'A', text: 'option text'}
  correctAnswer: text("correct_answer").notNull(), // 'A', 'B', 'C', or 'D'
  explanation: text("explanation").notNull(),
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// User question progress tracking
export const userQuestionProgress = pgTable("user_question_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  questionId: integer("question_id").references(() => questions.id),
  selectedAnswer: text("selected_answer"),
  isCorrect: boolean("is_correct"),
  viewedExplanation: boolean("viewed_explanation").default(false),
  attemptedAt: timestamp("attempted_at").defaultNow(),
  timeSpent: integer("time_spent"), // in seconds
});

// Gamification system tables
export const userAchievements = pgTable("user_achievements", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  achievementId: text("achievement_id").notNull(), // e.g., "first_correct", "streak_5", "perfectionist"
  achievementName: text("achievement_name").notNull(),
  achievementDescription: text("achievement_description").notNull(),
  badgeIcon: text("badge_icon").notNull(), // Lucide icon name
  badgeColor: text("badge_color").notNull(), // Color for the badge
  pointsAwarded: integer("points_awarded").notNull().default(0),
  unlockedAt: timestamp("unlocked_at").defaultNow(),
});

export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  totalPoints: integer("total_points").notNull().default(0),
  currentLevel: integer("current_level").notNull().default(1),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  questionsAnswered: integer("questions_answered").notNull().default(0),
  correctAnswers: integer("correct_answers").notNull().default(0),
  studyTimeMinutes: integer("study_time_minutes").notNull().default(0),
  lastActivityAt: timestamp("last_activity_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const learningMilestones = pgTable("learning_milestones", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  milestoneType: text("milestone_type").notNull(), // "daily_goal", "weekly_goal", "accuracy_target"
  milestoneName: text("milestone_name").notNull(),
  milestoneDescription: text("milestone_description").notNull(),
  targetValue: integer("target_value").notNull(), // e.g., 20 questions, 80% accuracy
  currentValue: integer("current_value").notNull().default(0),
  isCompleted: boolean("is_completed").notNull().default(false),
  completedAt: timestamp("completed_at"),
  dueDate: timestamp("due_date"),
  rewardPoints: integer("reward_points").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const virtualRewards = pgTable("virtual_rewards", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  rewardType: text("reward_type").notNull(), // "badge", "title", "avatar_item", "study_boost"
  rewardName: text("reward_name").notNull(),
  rewardDescription: text("reward_description").notNull(),
  rewardIcon: text("reward_icon").notNull(),
  rewardRarity: text("reward_rarity").notNull(), // "common", "rare", "epic", "legendary"
  isEquipped: boolean("is_equipped").notNull().default(false),
  earnedAt: timestamp("earned_at").defaultNow(),
});

// Referral system tables
export const referralCodes = pgTable("referral_codes", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  code: varchar("code", { length: 20 }).notNull().unique(), // e.g., "SARAH2024ABC"
  isActive: boolean("is_active").notNull().default(true),
  totalUses: integer("total_uses").notNull().default(0),
  maxUses: integer("max_uses"), // null = unlimited
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"), // null = never expires
});

export const referrals = pgTable("referrals", {
  id: serial("id").primaryKey(),
  referrerId: varchar("referrer_id").references(() => users.id).notNull(), // Person who referred
  referredId: varchar("referred_id").references(() => users.id).notNull(), // Person who was referred
  referralCode: varchar("referral_code").references(() => referralCodes.code).notNull(),
  discountUsed: boolean("discount_used").notNull().default(false), // Has referred user used their 15% off?
  referrerRewardClaimed: boolean("referrer_reward_claimed").notNull().default(false), // Has referrer claimed their 15% off?
  createdAt: timestamp("created_at").defaultNow(),
});

export const discountCodes = pgTable("discount_codes", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  code: varchar("code", { length: 30 }).notNull().unique(), // e.g., "REFERRAL15_SARAH_2024"
  discountType: text("discount_type").notNull(), // "percentage" or "fixed_amount"
  discountValue: integer("discount_value").notNull(), // 15 for 15% or amount in cents
  isUsed: boolean("is_used").notNull().default(false),
  usedAt: timestamp("used_at"),
  expiresAt: timestamp("expires_at").notNull(),
  description: text("description").notNull(), // "15% off for being referred" or "15% off for successful referral"
  createdAt: timestamp("created_at").defaultNow(),
});

// Bookmarked questions for review
export const bookmarkedQuestions = pgTable("bookmarked_questions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  questionId: integer("question_id").references(() => questions.id),
  bookmarkedAt: timestamp("bookmarked_at").defaultNow(),
  notes: text("notes"),
});

// Study plans
export const studyPlans = pgTable("study_plans", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  title: text("title").notNull(),
  examType: text("exam_type").notNull(), // NCLEX, TEAS, HESI
  duration: integer("duration").notNull(), // 7, 14, 30 days
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  isActive: boolean("is_active").default(true),
});

// Study plan tasks
export const studyPlanTasks = pgTable("study_plan_tasks", {
  id: serial("id").primaryKey(),
  studyPlanId: integer("study_plan_id").references(() => studyPlans.id),
  day: integer("day").notNull(),
  topicId: text("topic_id").notNull(),
  taskType: text("task_type").notNull(), // 'practice', 'review', 'exam'
  targetQuestions: integer("target_questions").notNull(),
  completedQuestions: integer("completed_questions").default(0),
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"),
});

// Full exam simulations
export const examSimulations = pgTable("exam_simulations", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  examType: text("exam_type").notNull(),
  questionIds: jsonb("question_ids").notNull(), // JSON array of question IDs
  timeLimit: integer("time_limit").notNull(), // in minutes
  passingScore: integer("passing_score").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// User exam attempts
export const examAttempts = pgTable("exam_attempts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  examSimulationId: integer("exam_simulation_id").references(() => examSimulations.id),
  startedAt: timestamp("started_at").defaultNow(),
  completedAt: timestamp("completed_at"),
  score: integer("score"),
  isPassed: boolean("is_passed"),
  isTimed: boolean("is_timed").default(true),
  answers: jsonb("answers"), // JSON object of questionId: answer
});

// Study guides/materials
export const studyMaterials = pgTable("study_materials", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  topicId: text("topic_id").notNull(),
  content: text("content").notNull(),
  fileUrl: text("file_url"), // For downloadable PDFs
  type: text("type").notNull(), // 'guide', 'notes', 'cheatsheet'
  examType: text("exam_type").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Email preferences and logs
export const emailPreferences = pgTable("email_preferences", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  weeklyProgress: boolean("weekly_progress").default(true),
  quizSummaries: boolean("quiz_summaries").default(true),
  studyReminders: boolean("study_reminders").default(true),
  marketingEmails: boolean("marketing_emails").default(false),
});

export const emailLogs = pgTable("email_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  emailType: text("email_type").notNull(),
  subject: text("subject").notNull(),
  sentAt: timestamp("sent_at").defaultNow(),
  status: text("status").notNull(), // 'sent', 'failed', 'pending'
});

// Support tickets
export const supportTickets = pgTable("support_tickets", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").default("open"), // 'open', 'in_progress', 'closed'
  priority: text("priority").default("normal"), // 'low', 'normal', 'high'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Support ticket messages
export const supportMessages = pgTable("support_messages", {
  id: serial("id").primaryKey(),
  ticketId: integer("ticket_id").references(() => supportTickets.id),
  userId: varchar("user_id").references(() => users.id), // null for system/admin messages
  message: text("message").notNull(),
  isAdminReply: boolean("is_admin_reply").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Testimonials
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  role: text("role").notNull(), // "NCLEX Student", "TEAS Passer", etc.
  content: text("content").notNull(),
  rating: integer("rating").notNull(), // 1-5
  examType: text("exam_type").notNull(),
  isApproved: boolean("is_approved").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Free trial access tracking
export const freeTrialAccess = pgTable("free_trial_access", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  examInterest: text("exam_interest"), // NCLEX, TEAS, HESI
  accessedAt: timestamp("accessed_at").defaultNow(),
  questionsViewed: integer("questions_viewed").default(0),
  convertedToUser: boolean("converted_to_user").default(false),
});

// AI Chatbot tables
export const chatConversations = pgTable("chat_conversations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  title: varchar("title").notNull(),
  category: varchar("category").notNull().default("general"), // general, study-plan, question-help, exam-prep
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").references(() => chatConversations.id),
  role: varchar("role").notNull(), // user, assistant
  content: text("content").notNull(),
  metadata: jsonb("metadata").default({}), // for storing additional context
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
  createdAt: true,
});

export const insertQuizSchema = createInsertSchema(quizzes).omit({
  id: true,
  createdAt: true,
});

export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({
  id: true,
  createdAt: true,
});

export const insertQuizAttemptSchema = createInsertSchema(quizAttempts).omit({
  id: true,
  completedAt: true,
});

export const insertQuestionSchema = createInsertSchema(questions).omit({
  id: true,
  createdAt: true,
});

export const insertUserQuestionProgressSchema = createInsertSchema(userQuestionProgress).omit({
  id: true,
  attemptedAt: true,
});

export const insertBookmarkedQuestionSchema = createInsertSchema(bookmarkedQuestions).omit({
  id: true,
  bookmarkedAt: true,
});

export const insertStudyPlanSchema = createInsertSchema(studyPlans).omit({
  id: true,
  createdAt: true,
});

export const insertStudyPlanTaskSchema = createInsertSchema(studyPlanTasks).omit({
  id: true,
  completedAt: true,
});

export const insertExamSimulationSchema = createInsertSchema(examSimulations).omit({
  id: true,
  createdAt: true,
});

export const insertExamAttemptSchema = createInsertSchema(examAttempts).omit({
  id: true,
  startedAt: true,
  completedAt: true,
});

export const insertStudyMaterialSchema = createInsertSchema(studyMaterials).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEmailPreferencesSchema = createInsertSchema(emailPreferences).omit({
  id: true,
});

export const insertEmailLogSchema = createInsertSchema(emailLogs).omit({
  id: true,
  sentAt: true,
});

export const insertSupportTicketSchema = createInsertSchema(supportTickets).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSupportMessageSchema = createInsertSchema(supportMessages).omit({
  id: true,
  createdAt: true,
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
});

export const insertFreeTrialAccessSchema = createInsertSchema(freeTrialAccess).omit({
  id: true,
  accessedAt: true,
});

export const insertChatConversationSchema = createInsertSchema(chatConversations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

// Gamification schemas
export const insertUserAchievementSchema = createInsertSchema(userAchievements).omit({
  id: true,
  unlockedAt: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  updatedAt: true,
});

export const insertLearningMilestoneSchema = createInsertSchema(learningMilestones).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export const insertVirtualRewardSchema = createInsertSchema(virtualRewards).omit({
  id: true,
  earnedAt: true,
});

// Referral system schemas
export const insertReferralCodeSchema = createInsertSchema(referralCodes).omit({
  id: true,
  createdAt: true,
});

export const insertReferralSchema = createInsertSchema(referrals).omit({
  id: true,
  createdAt: true,
});

export const insertDiscountCodeSchema = createInsertSchema(discountCodes).omit({
  id: true,
  createdAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Quiz = typeof quizzes.$inferSelect;
export type InsertQuiz = z.infer<typeof insertQuizSchema>;
export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = z.infer<typeof insertEnrollmentSchema>;
export type QuizAttempt = typeof quizAttempts.$inferSelect;
export type InsertQuizAttempt = z.infer<typeof insertQuizAttemptSchema>;
export type Question = typeof questions.$inferSelect;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;
export type UserQuestionProgress = typeof userQuestionProgress.$inferSelect;
export type InsertUserQuestionProgress = z.infer<typeof insertUserQuestionProgressSchema>;
export type BookmarkedQuestion = typeof bookmarkedQuestions.$inferSelect;
export type InsertBookmarkedQuestion = z.infer<typeof insertBookmarkedQuestionSchema>;
export type StudyPlan = typeof studyPlans.$inferSelect;
export type InsertStudyPlan = z.infer<typeof insertStudyPlanSchema>;
export type StudyPlanTask = typeof studyPlanTasks.$inferSelect;
export type InsertStudyPlanTask = z.infer<typeof insertStudyPlanTaskSchema>;
export type ExamSimulation = typeof examSimulations.$inferSelect;
export type InsertExamSimulation = z.infer<typeof insertExamSimulationSchema>;
export type ExamAttempt = typeof examAttempts.$inferSelect;
export type InsertExamAttempt = z.infer<typeof insertExamAttemptSchema>;
export type StudyMaterial = typeof studyMaterials.$inferSelect;
export type InsertStudyMaterial = z.infer<typeof insertStudyMaterialSchema>;
export type EmailPreferences = typeof emailPreferences.$inferSelect;
export type InsertEmailPreferences = z.infer<typeof insertEmailPreferencesSchema>;
export type EmailLog = typeof emailLogs.$inferSelect;
export type InsertEmailLog = z.infer<typeof insertEmailLogSchema>;
export type SupportTicket = typeof supportTickets.$inferSelect;
export type InsertSupportTicket = z.infer<typeof insertSupportTicketSchema>;
export type SupportMessage = typeof supportMessages.$inferSelect;
export type InsertSupportMessage = z.infer<typeof insertSupportMessageSchema>;
export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type FreeTrialAccess = typeof freeTrialAccess.$inferSelect;
export type InsertFreeTrialAccess = z.infer<typeof insertFreeTrialAccessSchema>;
export type ChatConversation = typeof chatConversations.$inferSelect;
export type InsertChatConversation = z.infer<typeof insertChatConversationSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;

// Gamification types
export type UserAchievement = typeof userAchievements.$inferSelect;
export type InsertUserAchievement = z.infer<typeof insertUserAchievementSchema>;
export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type LearningMilestone = typeof learningMilestones.$inferSelect;
export type InsertLearningMilestone = z.infer<typeof insertLearningMilestoneSchema>;
export type VirtualReward = typeof virtualRewards.$inferSelect;
export type InsertVirtualReward = z.infer<typeof insertVirtualRewardSchema>;

// Referral system types
export type ReferralCode = typeof referralCodes.$inferSelect;
export type InsertReferralCode = z.infer<typeof insertReferralCodeSchema>;
export type Referral = typeof referrals.$inferSelect;
export type InsertReferral = z.infer<typeof insertReferralSchema>;
export type DiscountCode = typeof discountCodes.$inferSelect;
export type InsertDiscountCode = z.infer<typeof insertDiscountCodeSchema>;
