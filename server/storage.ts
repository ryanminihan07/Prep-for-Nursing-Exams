import {
  users,
  courses,
  quizzes,
  enrollments,
  quizAttempts,
  questions,
  userQuestionProgress,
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
} from "@shared/schema";
import { db } from "./db";
import { eq, and, sql } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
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
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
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
      .where(eq(enrollments.userId, userId))
      .where(eq(enrollments.courseId, courseId));
    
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
}

export const storage = new DatabaseStorage();