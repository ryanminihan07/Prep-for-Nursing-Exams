import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

// Configure WebSocket for Neon serverless
neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
}

const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle({ client: pool });

// English Practice 5 Questions
const englishPractice5Questions = [
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following words correctly completes the sentence? Drinking enough water is ______ for maintaining proper hydration.',
    options: [
      { id: 'a', text: 'Essental' },
      { id: 'b', text: 'Essential' },
      { id: 'c', text: 'Esential' },
      { id: 'd', text: 'Essentail' }
    ],
    correctAnswer: 'b',
    explanation: '"Essential" is the correct spelling of the word, meaning necessary or important.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences contains a conjunction?',
    options: [
      { id: 'a', text: 'She walked along the beach at sunset.' },
      { id: 'b', text: 'The puppy was playful, yet shy around strangers.' },
      { id: 'c', text: 'I left my jacket in the car.' },
      { id: 'd', text: 'My teacher explained the project clearly.' }
    ],
    correctAnswer: 'b',
    explanation: 'The conjunction "yet" connects two contrasting ideas.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences uses the correct capitalization?',
    options: [
      { id: 'a', text: 'The World Health Organization works to improve global health.' },
      { id: 'b', text: 'My favorite novel is pride and Prejudice.' },
      { id: 'c', text: 'The Amazon River is one of the longest rivers in the world.' },
      { id: 'd', text: 'She took a trip to new York City last summer.' }
    ],
    correctAnswer: 'c',
    explanation: '"Amazon River" is correctly capitalized as a proper noun.',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following words is an adverb in the sentence below? "The little boy eagerly opened his birthday presents."',
    options: [
      { id: 'a', text: 'Boy' },
      { id: 'b', text: 'Eagerly' },
      { id: 'c', text: 'Birthday' },
      { id: 'd', text: 'Opened' }
    ],
    correctAnswer: 'b',
    explanation: '"Eagerly" is an adverb because it describes how the boy opened the presents.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following words is spelled correctly?',
    options: [
      { id: 'a', text: 'Persuade' },
      { id: 'b', text: 'Perswaid' },
      { id: 'c', text: 'Perswaide' },
      { id: 'd', text: 'Persuad' }
    ],
    correctAnswer: 'a',
    explanation: '"Persuade" is the correct spelling of the word, meaning to convince someone.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which of the following sentences contains a dangling modifier?',
    options: [
      { id: 'a', text: 'While running to catch the bus, my backpack fell off.' },
      { id: 'b', text: 'The tired students completed their homework.' },
      { id: 'c', text: 'The flowers bloomed in the warm spring sunlight.' },
      { id: 'd', text: 'We saw dolphins swimming near the boat.' }
    ],
    correctAnswer: 'a',
    explanation: 'The phrase "While running to catch the bus" lacks a clear subject, making it a dangling modifier.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is grammatically correct?',
    options: [
      { id: 'a', text: 'She speaks more clear than her sister.' },
      { id: 'b', text: 'He arrived early to the meeting, yet he was still late.' },
      { id: 'c', text: 'The instructions were explained simplest.' },
      { id: 'd', text: 'I feel badly about what happened.' }
    ],
    correctAnswer: 'b',
    explanation: '"Yet" correctly joins two independent clauses while maintaining proper grammar.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following is the object of the preposition in the sentence below? "They set up a tent near the river."',
    options: [
      { id: 'a', text: 'Tent' },
      { id: 'b', text: 'River' },
      { id: 'c', text: 'Near' },
      { id: 'd', text: 'Set' }
    ],
    correctAnswer: 'b',
    explanation: '"River" is the object of the preposition "near."',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is punctuated correctly?',
    options: [
      { id: 'a', text: 'If you want to succeed you must work hard.' },
      { id: 'b', text: 'I wanted to go to the park, however it started to rain.' },
      { id: 'c', text: 'My sister, who lives in Chicago, is coming to visit.' },
      { id: 'd', text: 'He enjoys reading books, and listening to music.' }
    ],
    correctAnswer: 'c',
    explanation: 'The commas correctly separate the nonessential clause "who lives in Chicago."',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following transitional expressions should be used to show contrast?',
    options: [
      { id: 'a', text: 'Consequently' },
      { id: 'b', text: 'Similarly' },
      { id: 'c', text: 'However' },
      { id: 'd', text: 'Additionally' }
    ],
    correctAnswer: 'c',
    explanation: '"However" is a transitional word used to introduce a contrasting idea.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences demonstrates proper subject-verb agreement?',
    options: [
      { id: 'a', text: 'The team of players are practicing for the big game.' },
      { id: 'b', text: 'The book on the table belong to me.' },
      { id: 'c', text: 'The committee meets every Monday.' },
      { id: 'd', text: 'Either the students or the teacher have to decide.' }
    ],
    correctAnswer: 'c',
    explanation: '"Committee" is a singular noun, so it takes the singular verb "meets."',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following prefixes implies repetition when attached to a root word?',
    options: [
      { id: 'a', text: 'Re-' },
      { id: 'b', text: 'Dis-' },
      { id: 'c', text: 'Un-' },
      { id: 'd', text: 'Mis-' }
    ],
    correctAnswer: 'a',
    explanation: 'The prefix "re-" means "again" or "repeat," as in "rewrite" or "redo."',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following is the correct meaning of the prefix "pre-" as used in words like "preview" or "predict"?',
    options: [
      { id: 'a', text: 'After' },
      { id: 'b', text: 'Before' },
      { id: 'c', text: 'Between' },
      { id: 'd', text: 'Against' }
    ],
    correctAnswer: 'b',
    explanation: '"Pre-" means "before," indicating something happening in advance.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following is a step in the editing process?',
    options: [
      { id: 'a', text: 'Checking for sources' },
      { id: 'b', text: 'Identifying a topic' },
      { id: 'c', text: 'Revising for clarity' },
      { id: 'd', text: 'Writing a first draft' }
    ],
    correctAnswer: 'c',
    explanation: 'Editing involves revising a text to improve clarity, grammar, and coherence.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following prefixes suggests something happening after an event?',
    options: [
      { id: 'a', text: 'Pre-' },
      { id: 'b', text: 'Anti-' },
      { id: 'c', text: 'Post-' },
      { id: 'd', text: 'Co-' }
    ],
    correctAnswer: 'c',
    explanation: 'The prefix "post-" means "after," as in "postpone" or "postwar."',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is correctly punctuated?',
    options: [
      { id: 'a', text: 'My favorite subjects are, math, science, and history.' },
      { id: 'b', text: 'The bakery offers a variety of pastries; including croissants, muffins, and scones.' },
      { id: 'c', text: 'Despite the heavy rain, we continued our hike.' },
      { id: 'd', text: 'The manager said "We will discuss this in the meeting."' }
    ],
    correctAnswer: 'c',
    explanation: 'A comma is correctly placed after "rain" to separate the introductory phrase.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences demonstrates proper subject-verb agreement?',
    options: [
      { id: 'a', text: 'The news are spreading quickly.' },
      { id: 'b', text: 'The furniture in the room were old and worn.' },
      { id: 'c', text: 'The package of books has arrived.' },
      { id: 'd', text: 'The list of names are on the table.' }
    ],
    correctAnswer: 'c',
    explanation: '"Package" is singular, so the singular verb "has" is correct.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'In which of the following situations is it most appropriate to use formal language?',
    options: [
      { id: 'a', text: 'Writing an essay for school' },
      { id: 'b', text: 'Sending a text to a friend' },
      { id: 'c', text: 'Chatting in an online game' },
      { id: 'd', text: 'Posting on social media' }
    ],
    correctAnswer: 'a',
    explanation: 'Formal language is best used in academic or professional writing.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following words is the most formal in a business setting?',
    options: [
      { id: 'a', text: 'Hey' },
      { id: 'b', text: 'Appreciate' },
      { id: 'c', text: 'Cool' },
      { id: 'd', text: 'Wanna' }
    ],
    correctAnswer: 'b',
    explanation: '"Appreciate" is a more professional and formal way to express gratitude.',
    orderIndex: 19
  },
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following is the subject of the sentence below? "The hungry kitten meowed loudly for food."',
    options: [
      { id: 'a', text: 'Kitten' },
      { id: 'b', text: 'Meowed' },
      { id: 'c', text: 'Loudly' },
      { id: 'd', text: 'Food' }
    ],
    correctAnswer: 'a',
    explanation: '"Kitten" is the subject because it performs the action of meowing.',
    orderIndex: 20
  }
];

async function uploadEnglishPractice5() {
  try {
    console.log('Starting to upload English Practice 5 questions...');
    
    // Insert all questions
    await db.insert(questions).values(englishPractice5Questions);
    
    console.log(`Successfully uploaded ${englishPractice5Questions.length} questions to English Practice 5`);
    
    await pool.end();
  } catch (error) {
    console.error('Error uploading English Practice 5 questions:', error);
    await pool.end();
  }
}

uploadEnglishPractice5();