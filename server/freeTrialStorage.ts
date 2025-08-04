import {
  freeTrialAccess,
  questions,
  type FreeTrialAccess,
  type InsertFreeTrialAccess,
  type Question,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { asc } from "drizzle-orm";

export class FreeTrialStorage {
  // Free Trial implementation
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
  
  // Helper method to get sample questions for free trial
  async getFreeSampleQuestions(): Promise<Question[]> {
    // Get specifically curated free trial questions
    const freeTrialQuestions = await db.select()
      .from(questions)
      .where(eq(questions.topicId, 'free-trial'))
      .orderBy(asc(questions.orderIndex));
    
    return freeTrialQuestions;
  }
}

export const freeTrialStorage = new FreeTrialStorage();