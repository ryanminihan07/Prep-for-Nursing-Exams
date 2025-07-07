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
  category: text("category").notNull(), // e.g., "Numbers and Operations", "Algebra", etc.
  difficulty: text("difficulty").notNull(), // easy, medium, hard
  questionText: text("question_text").notNull(),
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
