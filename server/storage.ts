import { 
  users, courses, quizzes, enrollments, quizAttempts,
  type User, type InsertUser, type Course, type InsertCourse,
  type Quiz, type InsertQuiz, type Enrollment, type InsertEnrollment,
  type QuizAttempt, type InsertQuizAttempt
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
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
  getUserEnrollments(userId: number): Promise<(Enrollment & { course: Course })[]>;
  getEnrollment(userId: number, courseId: number): Promise<Enrollment | undefined>;
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  updateEnrollmentProgress(id: number, progress: number, completedModules: string[]): Promise<Enrollment | undefined>;
  
  // Quiz Attempts
  getUserQuizAttempts(userId: number): Promise<(QuizAttempt & { quiz: Quiz })[]>;
  createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Course methods
  async getAllCourses(): Promise<Course[]> {
    return await db.select().from(courses);
  }

  async getCourse(id: number): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course || undefined;
  }

  async getCoursesByCategory(category: string): Promise<Course[]> {
    return await db.select().from(courses).where(eq(courses.category, category));
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const [course] = await db
      .insert(courses)
      .values(insertCourse)
      .returning();
    return course;
  }

  async updateCourse(id: number, courseData: Partial<InsertCourse>): Promise<Course | undefined> {
    const [course] = await db
      .update(courses)
      .set(courseData)
      .where(eq(courses.id, id))
      .returning();
    return course || undefined;
  }

  async deleteCourse(id: number): Promise<boolean> {
    const result = await db.delete(courses).where(eq(courses.id, id));
    return result.rowCount > 0;
  }

  // Quiz methods
  async getQuizzesByCourse(courseId: number): Promise<Quiz[]> {
    return await db.select().from(quizzes).where(eq(quizzes.courseId, courseId));
  }

  async getAllQuizzes(): Promise<Quiz[]> {
    return await db.select().from(quizzes);
  }

  async getQuiz(id: number): Promise<Quiz | undefined> {
    const [quiz] = await db.select().from(quizzes).where(eq(quizzes.id, id));
    return quiz || undefined;
  }

  async createQuiz(insertQuiz: InsertQuiz): Promise<Quiz> {
    const [quiz] = await db
      .insert(quizzes)
      .values(insertQuiz)
      .returning();
    return quiz;
  }

  async updateQuiz(id: number, quizData: Partial<InsertQuiz>): Promise<Quiz | undefined> {
    const [quiz] = await db
      .update(quizzes)
      .set(quizData)
      .where(eq(quizzes.id, id))
      .returning();
    return quiz || undefined;
  }

  async deleteQuiz(id: number): Promise<boolean> {
    const result = await db.delete(quizzes).where(eq(quizzes.id, id));
    return result.rowCount > 0;
  }

  // Enrollment methods
  async getUserEnrollments(userId: number): Promise<(Enrollment & { course: Course })[]> {
    const result = await db
      .select()
      .from(enrollments)
      .leftJoin(courses, eq(enrollments.courseId, courses.id))
      .where(eq(enrollments.userId, userId));
    
    return result.map(row => ({
      ...row.enrollments,
      course: row.courses!
    }));
  }

  async getEnrollment(userId: number, courseId: number): Promise<Enrollment | undefined> {
    const [enrollment] = await db
      .select()
      .from(enrollments)
      .where(eq(enrollments.userId, userId))
      .where(eq(enrollments.courseId, courseId));
    return enrollment || undefined;
  }

  async createEnrollment(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const [enrollment] = await db
      .insert(enrollments)
      .values(insertEnrollment)
      .returning();
    return enrollment;
  }

  async updateEnrollmentProgress(id: number, progress: number, completedModules: string[]): Promise<Enrollment | undefined> {
    const [enrollment] = await db
      .update(enrollments)
      .set({ progress, completedModules })
      .where(eq(enrollments.id, id))
      .returning();
    return enrollment || undefined;
  }

  // Quiz attempt methods
  async getUserQuizAttempts(userId: number): Promise<(QuizAttempt & { quiz: Quiz })[]> {
    const result = await db
      .select()
      .from(quizAttempts)
      .leftJoin(quizzes, eq(quizAttempts.quizId, quizzes.id))
      .where(eq(quizAttempts.userId, userId));
    
    return result.map(row => ({
      ...row.quiz_attempts,
      quiz: row.quizzes!
    }));
  }

  async createQuizAttempt(insertQuizAttempt: InsertQuizAttempt): Promise<QuizAttempt> {
    const [quizAttempt] = await db
      .insert(quizAttempts)
      .values(insertQuizAttempt)
      .returning();
    return quizAttempt;
  }
}

export class MemStorage implements IStorage {
  protected users: Map<number, User>;
  protected courses: Map<number, Course>;
  protected quizzes: Map<number, Quiz>;
  protected enrollments: Map<number, Enrollment>;
  protected quizAttempts: Map<number, QuizAttempt>;
  private currentUserId: number;
  private currentCourseId: number;
  private currentQuizId: number;
  private currentEnrollmentId: number;
  private currentQuizAttemptId: number;

  constructor() {
    this.users = new Map();
    this.courses = new Map();
    this.quizzes = new Map();
    this.enrollments = new Map();
    this.quizAttempts = new Map();
    this.currentUserId = 1;
    this.currentCourseId = 1;
    this.currentQuizId = 1;
    this.currentEnrollmentId = 1;
    this.currentQuizAttemptId = 1;
    
    this.seedData();
  }

  private seedData() {
    // Seed courses
    const sampleCourses: InsertCourse[] = [
      {
        title: "Complete NCLEX-RN Preparation Course",
        description: "Master all nursing fundamentals with comprehensive study materials, practice questions, and expert guidance to pass your NCLEX-RN exam on the first try.",
        shortDescription: "Comprehensive preparation for the NCLEX-RN exam with 3,000+ practice questions.",
        category: "NCLEX-RN",
        level: "Intermediate",
        duration: 120,
        price: 4900,
        imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 48,
        studentCount: 15432,
        instructorName: "Dr. Sarah Martinez",
        instructorTitle: "Senior Nursing Instructor & NCLEX Expert",
        instructorBio: "Dr. Martinez has over 15 years of nursing experience and has helped thousands of students pass the NCLEX-RN exam. She holds an MSN in Nursing Education and is a certified NCLEX instructor.",
        instructorImage: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        modules: [
          { id: 1, title: "Nursing Fundamentals", lessons: 8, duration: 2, description: "Introduction to nursing practice and patient safety" },
          { id: 2, title: "Pharmacology", lessons: 12, duration: 3, description: "Medication administration and drug interactions" },
          { id: 3, title: "Medical-Surgical Nursing", lessons: 15, duration: 4, description: "Adult health conditions and interventions" },
          { id: 4, title: "Maternal-Child Health", lessons: 10, duration: 2.5, description: "Pregnancy, childbirth, and pediatric care" },
          { id: 5, title: "Mental Health Nursing", lessons: 8, duration: 2, description: "Psychiatric conditions and interventions" }
        ],
        features: [
          "120 hours of video content",
          "3,000+ practice questions",
          "15 comprehensive modules",
          "Progress tracking dashboard",
          "Study guides and resources",
          "Certificate of completion",
          "24/7 support",
          "Mobile and desktop access"
        ]
      },
      {
        title: "Advanced Critical Care Nursing",
        description: "Intensive care protocols, ventilator management, and emergency procedures for critical care nurses.",
        shortDescription: "Advanced critical care concepts and emergency response protocols.",
        category: "Critical Care",
        level: "Advanced",
        duration: 80,
        price: 3900,
        imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 49,
        studentCount: 8291,
        instructorName: "Dr. Michael Chen",
        instructorTitle: "Critical Care Specialist",
        instructorBio: "Dr. Chen has 12+ years of ICU experience and a PhD in Nursing Practice, specializing in critical care interventions.",
        instructorImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        modules: [
          { id: 1, title: "ICU Fundamentals", lessons: 6, duration: 2, description: "Critical care environment and patient assessment" },
          { id: 2, title: "Ventilator Management", lessons: 8, duration: 2.5, description: "Mechanical ventilation and respiratory support" },
          { id: 3, title: "Hemodynamic Monitoring", lessons: 10, duration: 3, description: "Cardiac monitoring and intervention" },
          { id: 4, title: "Emergency Procedures", lessons: 7, duration: 2, description: "Code blue response and emergency protocols" }
        ],
        features: [
          "80 hours of specialized content",
          "ICU simulation exercises",
          "Ventilator training modules",
          "Emergency response protocols",
          "Case study analysis",
          "Expert mentorship"
        ]
      },
      {
        title: "Pediatric Nursing Excellence",
        description: "Comprehensive care for infants, children, and adolescents with family-centered approach.",
        shortDescription: "Specialized care for infants, children, and adolescents.",
        category: "Pediatric",
        level: "Intermediate",
        duration: 60,
        price: 3500,
        imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 47,
        studentCount: 5847,
        instructorName: "Jennifer Rodriguez",
        instructorTitle: "Pediatric Nursing Specialist",
        instructorBio: "Jennifer has 10+ years of pediatric experience with an MSN in Pediatric Nursing, focusing on family-centered care.",
        instructorImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        modules: [
          { id: 1, title: "Child Development", lessons: 8, duration: 2, description: "Growth and developmental milestones" },
          { id: 2, title: "Pediatric Assessment", lessons: 6, duration: 1.5, description: "Age-appropriate assessment techniques" },
          { id: 3, title: "Common Pediatric Conditions", lessons: 10, duration: 2.5, description: "Childhood illnesses and treatments" },
          { id: 4, title: "Family-Centered Care", lessons: 5, duration: 1, description: "Working with families and caregivers" }
        ],
        features: [
          "60 hours of pediatric content",
          "Age-specific care protocols",
          "Family communication strategies",
          "Pediatric emergency procedures",
          "Growth chart interpretation"
        ]
      },
      {
        title: "TEAS Mathematics Practice",
        description: "Complete TEAS Mathematics preparation with 10 comprehensive practice sections covering all mathematical concepts tested on the TEAS exam. Master arithmetic, algebra, measurement, and data interpretation.",
        shortDescription: "Complete TEAS Mathematics preparation with 10 practice sections.",
        category: "TEAS",
        level: "Intermediate",
        duration: 40,
        price: 2500,
        imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        rating: 46,
        studentCount: 3247,
        instructorName: "Dr. Lisa Thompson",
        instructorTitle: "Mathematics Education Specialist",
        instructorBio: "Dr. Thompson holds a PhD in Mathematics Education with 12+ years of experience in test preparation. She specializes in TEAS math concepts and has helped thousands of students improve their scores.",
        instructorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        modules: [
          { id: 1, title: "Practice 1: Basic Arithmetic", lessons: 4, duration: 0.5, description: "Addition, subtraction, multiplication, division" },
          { id: 2, title: "Practice 2: Fractions & Decimals", lessons: 4, duration: 0.5, description: "Working with fractions and decimal operations" },
          { id: 3, title: "Practice 3: Percentages", lessons: 4, duration: 0.5, description: "Percentage calculations and applications" },
          { id: 4, title: "Practice 4: Ratios & Proportions", lessons: 4, duration: 0.5, description: "Ratio problems and proportional relationships" },
          { id: 5, title: "Practice 5: Algebraic Expressions", lessons: 4, duration: 0.5, description: "Solving linear equations and expressions" },
          { id: 6, title: "Practice 6: Word Problems", lessons: 4, duration: 0.5, description: "Real-world mathematical problem solving" },
          { id: 7, title: "Practice 7: Measurement & Conversion", lessons: 4, duration: 0.5, description: "Units of measurement and conversions" },
          { id: 8, title: "Practice 8: Geometry", lessons: 4, duration: 0.5, description: "Basic geometric concepts and calculations" },
          { id: 9, title: "Practice 9: Data & Statistics", lessons: 4, duration: 0.5, description: "Interpreting charts, graphs, and statistics" },
          { id: 10, title: "Practice 10: Comprehensive Review", lessons: 4, duration: 0.5, description: "Mixed practice covering all math topics" }
        ],
        features: [
          "40 hours of focused math content",
          "10 comprehensive practice sections",
          "Step-by-step solution explanations",
          "Progress tracking by topic",
          "Timed practice tests",
          "Formula reference sheets",
          "Performance analytics",
          "Mobile-friendly interface"
        ]
      }
    ];

    sampleCourses.forEach(courseData => {
      const course: Course = {
        id: this.currentCourseId++,
        ...courseData,
        createdAt: new Date()
      };
      this.courses.set(course.id, course);
    });

    // Seed quizzes
    const sampleQuizzes: InsertQuiz[] = [
      {
        courseId: 1,
        title: "Pharmacology Practice Quiz",
        description: "Test your knowledge of medication administration and drug interactions",
        timeLimit: 30,
        questionCount: 20,
        passingScore: 80,
        questions: [
          {
            id: 1,
            question: "A nurse is preparing to administer digoxin 0.25 mg PO daily to a client who has heart failure. The nurse should identify that which of the following client findings is a contraindication to administering this medication?",
            options: [
              { id: "A", text: "Heart rate 58/min", explanation: "Bradycardia could be a concern with digoxin administration" },
              { id: "B", text: "Blood pressure 140/90 mmHg", explanation: "Hypertension is not a contraindication for digoxin" },
              { id: "C", text: "Potassium level 3.2 mEq/L", explanation: "Hypokalemia increases risk of digoxin toxicity" },
              { id: "D", text: "Sodium level 138 mEq/L", explanation: "Normal sodium level does not contraindicate digoxin" }
            ],
            correctAnswer: "C",
            rationale: "Hypokalemia (potassium < 3.5 mEq/L) increases the risk of digoxin toxicity and is a contraindication to administration."
          }
        ]
      },
      // TEAS Mathematics Practice Quizzes
      {
        courseId: 4,
        title: "TEAS Math Practice 1: Basic Arithmetic",
        description: "Practice addition, subtraction, multiplication, and division problems",
        timeLimit: 25,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 2: Fractions & Decimals",
        description: "Master fraction and decimal operations for the TEAS exam",
        timeLimit: 25,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 3: Percentages",
        description: "Practice percentage calculations and real-world applications",
        timeLimit: 25,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 4: Ratios & Proportions",
        description: "Solve ratio and proportion problems effectively",
        timeLimit: 25,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 5: Algebraic Expressions",
        description: "Practice solving equations and working with algebraic expressions",
        timeLimit: 30,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 6: Word Problems",
        description: "Apply mathematical concepts to real-world problem scenarios",
        timeLimit: 35,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 7: Measurement & Conversion",
        description: "Master unit conversions and measurement problems",
        timeLimit: 25,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 8: Geometry",
        description: "Practice geometric calculations and concepts",
        timeLimit: 30,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 9: Data & Statistics",
        description: "Interpret charts, graphs, and statistical data",
        timeLimit: 25,
        questionCount: 15,
        passingScore: 70,
        questions: []
      },
      {
        courseId: 4,
        title: "TEAS Math Practice 10: Comprehensive Review",
        description: "Mixed practice covering all TEAS mathematics topics",
        timeLimit: 40,
        questionCount: 20,
        passingScore: 75,
        questions: []
      }
    ];

    sampleQuizzes.forEach(quizData => {
      const quiz: Quiz = {
        id: this.currentQuizId++,
        ...quizData,
        createdAt: new Date()
      };
      this.quizzes.set(quiz.id, quiz);
    });
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: this.currentUserId++,
      ...insertUser,
      createdAt: new Date()
    };
    this.users.set(user.id, user);
    return user;
  }

  // Course methods
  async getAllCourses(): Promise<Course[]> {
    return Array.from(this.courses.values());
  }

  async getCourse(id: number): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async getCoursesByCategory(category: string): Promise<Course[]> {
    return Array.from(this.courses.values()).filter(course => course.category === category);
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const course: Course = {
      id: this.currentCourseId++,
      ...insertCourse,
      createdAt: new Date()
    };
    this.courses.set(course.id, course);
    return course;
  }

  // Quiz methods
  async getQuizzesByCourse(courseId: number): Promise<Quiz[]> {
    return Array.from(this.quizzes.values()).filter(quiz => quiz.courseId === courseId);
  }

  async getQuiz(id: number): Promise<Quiz | undefined> {
    return this.quizzes.get(id);
  }

  async createQuiz(insertQuiz: InsertQuiz): Promise<Quiz> {
    const quiz: Quiz = {
      id: this.currentQuizId++,
      ...insertQuiz,
      createdAt: new Date()
    };
    this.quizzes.set(quiz.id, quiz);
    return quiz;
  }

  // Enrollment methods
  async getUserEnrollments(userId: number): Promise<(Enrollment & { course: Course })[]> {
    const userEnrollments = Array.from(this.enrollments.values()).filter(enrollment => enrollment.userId === userId);
    return userEnrollments.map(enrollment => {
      const course = this.courses.get(enrollment.courseId!);
      return { ...enrollment, course: course! };
    }).filter(item => item.course);
  }

  async getEnrollment(userId: number, courseId: number): Promise<Enrollment | undefined> {
    return Array.from(this.enrollments.values()).find(
      enrollment => enrollment.userId === userId && enrollment.courseId === courseId
    );
  }

  async createEnrollment(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const enrollment: Enrollment = {
      id: this.currentEnrollmentId++,
      ...insertEnrollment,
      createdAt: new Date()
    };
    this.enrollments.set(enrollment.id, enrollment);
    return enrollment;
  }

  async updateEnrollmentProgress(id: number, progress: number, completedModules: string[]): Promise<Enrollment | undefined> {
    const enrollment = this.enrollments.get(id);
    if (enrollment) {
      enrollment.progress = progress;
      enrollment.completedModules = completedModules;
      this.enrollments.set(id, enrollment);
    }
    return enrollment;
  }

  // Quiz attempt methods
  async getUserQuizAttempts(userId: number): Promise<(QuizAttempt & { quiz: Quiz })[]> {
    const userAttempts = Array.from(this.quizAttempts.values()).filter(attempt => attempt.userId === userId);
    return userAttempts.map(attempt => {
      const quiz = this.quizzes.get(attempt.quizId!);
      return { ...attempt, quiz: quiz! };
    }).filter(item => item.quiz);
  }

  async createQuizAttempt(insertQuizAttempt: InsertQuizAttempt): Promise<QuizAttempt> {
    const quizAttempt: QuizAttempt = {
      id: this.currentQuizAttemptId++,
      ...insertQuizAttempt,
      completedAt: new Date()
    };
    this.quizAttempts.set(quizAttempt.id, quizAttempt);
    return quizAttempt;
  }
}

// Add missing methods to MemStorage
export class MemStorageExtended extends MemStorage {
  async updateCourse(id: number, courseData: Partial<InsertCourse>): Promise<Course | undefined> {
    const course = this.courses.get(id);
    if (course) {
      const updatedCourse = { ...course, ...courseData };
      this.courses.set(id, updatedCourse);
      return updatedCourse;
    }
    return undefined;
  }

  async deleteCourse(id: number): Promise<boolean> {
    return this.courses.delete(id);
  }

  async getAllQuizzes(): Promise<Quiz[]> {
    return Array.from(this.quizzes.values());
  }

  async updateQuiz(id: number, quizData: Partial<InsertQuiz>): Promise<Quiz | undefined> {
    const quiz = this.quizzes.get(id);
    if (quiz) {
      const updatedQuiz = { ...quiz, ...quizData };
      this.quizzes.set(id, updatedQuiz);
      return updatedQuiz;
    }
    return undefined;
  }

  async deleteQuiz(id: number): Promise<boolean> {
    return this.quizzes.delete(id);
  }
}

// Use the extended version with admin methods
export const storage = new MemStorageExtended();
