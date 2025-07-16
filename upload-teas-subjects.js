import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

// Configure WebSocket for Neon serverless
neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
}

// Create pool with simpler configuration
const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle({ client: pool });

// Reading Questions for ATI TEAS 7
const readingQuestions = [
  // Practice 1
  {
    topicId: 'ati-teas-7-reading-practice-1',
    topicName: 'TEAS 7 Reading Practice 1',
    category: 'reading',
    difficulty: 'medium',
    questionText: 'What is the main purpose of the topic sentence in a paragraph?',
    options: [
      { id: 'a', text: 'To provide supporting details' },
      { id: 'b', text: 'To introduce the main idea of the paragraph' },
      { id: 'c', text: 'To conclude the paragraph' },
      { id: 'd', text: 'To connect to the next paragraph' }
    ],
    correctAnswer: 'b',
    explanation: 'The topic sentence introduces the main idea that will be developed in the paragraph. It typically appears at the beginning and sets the focus for the entire paragraph.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-reading-practice-1',
    topicName: 'TEAS 7 Reading Practice 1',
    category: 'reading',
    difficulty: 'medium',
    questionText: 'Which of the following best describes an inference?',
    options: [
      { id: 'a', text: 'A direct statement from the text' },
      { id: 'b', text: 'A conclusion drawn from evidence and reasoning' },
      { id: 'c', text: 'A summary of the main points' },
      { id: 'd', text: 'A question about the text' }
    ],
    correctAnswer: 'b',
    explanation: 'An inference is a logical conclusion drawn from evidence, reasoning, and prior knowledge. It involves reading between the lines to understand implied meanings.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-reading-practice-1',
    topicName: 'TEAS 7 Reading Practice 1',
    category: 'reading',
    difficulty: 'easy',
    questionText: 'What is the primary purpose of using headings and subheadings in a text?',
    options: [
      { id: 'a', text: 'To make the text longer' },
      { id: 'b', text: 'To organize information and guide readers' },
      { id: 'c', text: 'To add visual appeal only' },
      { id: 'd', text: 'To replace the need for paragraphs' }
    ],
    correctAnswer: 'b',
    explanation: 'Headings and subheadings serve as organizational tools that help structure information and guide readers through the text by clearly indicating topic shifts and hierarchy.',
    orderIndex: 3
  }
];

// English and Language Usage Questions
const englishQuestions = [
  // Practice 1
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence correctly uses a semicolon?',
    options: [
      { id: 'a', text: 'She studied hard; therefore she passed the exam.' },
      { id: 'b', text: 'She studied hard; but she failed the exam.' },
      { id: 'c', text: 'She studied hard; because she wanted to pass.' },
      { id: 'd', text: 'She studied hard; and then took the exam.' }
    ],
    correctAnswer: 'a',
    explanation: 'A semicolon is correctly used before transitional words like "therefore" when connecting two independent clauses. The other options incorrectly use semicolons with coordinating conjunctions.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which word is spelled correctly?',
    options: [
      { id: 'a', text: 'Recieve' },
      { id: 'b', text: 'Receive' },
      { id: 'c', text: 'Recieve' },
      { id: 'd', text: 'Receave' }
    ],
    correctAnswer: 'b',
    explanation: 'The correct spelling is "receive." Remember the rule: "i before e except after c" applies here.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence demonstrates correct subject-verb agreement?',
    options: [
      { id: 'a', text: 'The group of students are studying.' },
      { id: 'b', text: 'The group of students is studying.' },
      { id: 'c', text: 'The group of students were studying.' },
      { id: 'd', text: 'The group of students have been studying.' }
    ],
    correctAnswer: 'b',
    explanation: 'The subject "group" is singular, so it requires the singular verb "is." The prepositional phrase "of students" does not affect the subject-verb agreement.',
    orderIndex: 3
  }
];

// Science Questions
const scienceQuestions = [
  // Practice 1
  {
    topicId: 'ati-teas-7-science-practice-1',
    topicName: 'TEAS 7 Science Practice 1',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the basic unit of life?',
    options: [
      { id: 'a', text: 'Atom' },
      { id: 'b', text: 'Molecule' },
      { id: 'c', text: 'Cell' },
      { id: 'd', text: 'Tissue' }
    ],
    correctAnswer: 'c',
    explanation: 'The cell is the basic unit of life. All living organisms are composed of one or more cells, and cells carry out all the functions necessary for life.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-science-practice-1',
    topicName: 'TEAS 7 Science Practice 1',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which organelle is responsible for cellular respiration?',
    options: [
      { id: 'a', text: 'Nucleus' },
      { id: 'b', text: 'Mitochondria' },
      { id: 'c', text: 'Ribosomes' },
      { id: 'd', text: 'Endoplasmic reticulum' }
    ],
    correctAnswer: 'b',
    explanation: 'Mitochondria are the powerhouses of the cell, responsible for cellular respiration - the process that converts glucose and oxygen into ATP (energy) for cellular functions.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-science-practice-1',
    topicName: 'TEAS 7 Science Practice 1',
    category: 'science',
    difficulty: 'hard',
    questionText: 'What is the pH of pure water at 25°C?',
    options: [
      { id: 'a', text: '6' },
      { id: 'b', text: '7' },
      { id: 'c', text: '8' },
      { id: 'd', text: '9' }
    ],
    correctAnswer: 'b',
    explanation: 'Pure water has a pH of 7 at 25°C, which is considered neutral. This is because water has equal concentrations of hydrogen ions (H+) and hydroxide ions (OH-).',
    orderIndex: 3
  }
];

// Combine all questions
const allQuestions = [...readingQuestions, ...englishQuestions, ...scienceQuestions];

async function uploadTeasSubjects() {
  try {
    console.log('Starting to upload TEAS subject questions...');
    
    // Insert all questions in batches
    const batchSize = 50;
    for (let i = 0; i < allQuestions.length; i += batchSize) {
      const batch = allQuestions.slice(i, i + batchSize);
      await db.insert(questions).values(batch);
      console.log(`Inserted batch ${Math.floor(i / batchSize) + 1} of ${Math.ceil(allQuestions.length / batchSize)}`);
    }
    
    console.log(`Successfully uploaded ${allQuestions.length} questions for new TEAS subjects`);
    console.log('Breakdown:');
    console.log(`- Reading: ${readingQuestions.length} questions`);
    console.log(`- English and Language Usage: ${englishQuestions.length} questions`);
    console.log(`- Science: ${scienceQuestions.length} questions`);
    
    await pool.end();
  } catch (error) {
    console.error('Error uploading TEAS subject questions:', error);
    await pool.end();
  }
}

uploadTeasSubjects();