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

// English Practice 3 Questions
const englishPractice3Questions = [
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'During a research project, a student finds an article that perfectly supports their argument. They paraphrase the content but forget to include an in-text citation. What kind of plagiarism does this represent?',
    options: [
      { id: 'a', text: 'Direct plagiarism' },
      { id: 'b', text: 'Accidental plagiarism' },
      { id: 'c', text: 'Self-plagiarism' },
      { id: 'd', text: 'Mosaic plagiarism' }
    ],
    correctAnswer: 'b',
    explanation: 'Forgetting to include an in-text citation is considered accidental plagiarism because the student did not intentionally claim the ideas as their own but still failed to give proper credit.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences correctly follows subject-verb agreement?',
    options: [
      { id: 'a', text: 'The committee argue about the budget every year.' },
      { id: 'b', text: 'The bouquet of flowers brighten the entire room.' },
      { id: 'c', text: 'The data suggests that the study needs further research.' },
      { id: 'd', text: 'The herd of cattle are grazing in the field.' }
    ],
    correctAnswer: 'c',
    explanation: '"Data" is often treated as singular in informal contexts, making "suggests" the correct verb choice here. The other sentences contain subject-verb mismatches.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Identify the correct meaning of the prefix "sub-" in the word "subterranean."',
    options: [
      { id: 'a', text: 'Above' },
      { id: 'b', text: 'Beneath' },
      { id: 'c', text: 'Across' },
      { id: 'd', text: 'Beyond' }
    ],
    correctAnswer: 'b',
    explanation: 'The prefix "sub-" means "beneath" or "under," as seen in words like "subway" (underground transportation) or "submerge" (go under water).',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is punctuated correctly?',
    options: [
      { id: 'a', text: 'My favorite foods are: pizza, pasta, and ice cream.' },
      { id: 'b', text: 'She asked, "Can you help me?"' },
      { id: 'c', text: 'He enjoys reading mystery novels; but, he dislikes horror stories.' },
      { id: 'd', text: 'The dog wagged its tail excitedly.' }
    ],
    correctAnswer: 'b',
    explanation: 'In option B, the question mark is correctly placed inside the quotation marks. Other sentences contain incorrect punctuation: A misuses a colon, C misuses a semicolon, and D incorrectly uses "it\'s" instead of "its."',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence contains a transition word used correctly?',
    options: [
      { id: 'a', text: 'It was raining; however, we still went hiking.' },
      { id: 'b', text: 'She loves basketball; therefore, she dislikes football.' },
      { id: 'c', text: 'The sun set; instead, it rose in the morning.' },
      { id: 'd', text: 'He failed the test; likewise, he didn\'t study.' }
    ],
    correctAnswer: 'a',
    explanation: '"However" is used to contrast two ideas, making sentence A correct. The other sentences misuse transition words in ways that do not logically connect the ideas.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence correctly follows subject-verb agreement?',
    options: [
      { id: 'a', text: 'The students in the class was excited.' },
      { id: 'b', text: 'The dog and the cat runs around the yard.' },
      { id: 'c', text: 'My brother, along with his friends, is coming to dinner.' },
      { id: 'd', text: 'The teacher, as well as her students, are going on a trip.' }
    ],
    correctAnswer: 'c',
    explanation: 'The singular subject "My brother" agrees with the singular verb "is."',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'What is the correct plural form of "analysis"?',
    options: [
      { id: 'a', text: 'Analysis' },
      { id: 'b', text: 'Analysises' },
      { id: 'c', text: 'Analyses' },
      { id: 'd', text: 'Analysis\'' }
    ],
    correctAnswer: 'c',
    explanation: 'The correct plural of "analysis" follows the pattern of words ending in "-is" changing to "-es."',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence correctly uses an apostrophe?',
    options: [
      { id: 'a', text: 'The dog wagged it\'s tail excitedly.' },
      { id: 'b', text: 'The students\' books were left on the desk.' },
      { id: 'c', text: 'The teacher said its a great day for learning.' },
      { id: 'd', text: 'The cat chased the mouse\'s before stopping.' }
    ],
    correctAnswer: 'b',
    explanation: '"Students\'" correctly shows possession for multiple students.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following words is an antonym for "generous"?',
    options: [
      { id: 'a', text: 'Kind' },
      { id: 'b', text: 'Selfish' },
      { id: 'c', text: 'Giving' },
      { id: 'd', text: 'Thoughtful' }
    ],
    correctAnswer: 'b',
    explanation: '"Selfish" is the opposite of "generous."',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which transition word best fits in the sentence? "We planned to go to the beach; ____, it started raining."',
    options: [
      { id: 'a', text: 'However' },
      { id: 'b', text: 'Likewise' },
      { id: 'c', text: 'For instance' },
      { id: 'd', text: 'Therefore' }
    ],
    correctAnswer: 'a',
    explanation: '"However" is used to introduce contrast.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which of the following sentences contains a misplaced modifier?',
    options: [
      { id: 'a', text: 'She nearly drove her car for five hours.' },
      { id: 'b', text: 'She drove her car nearly for five hours.' },
      { id: 'c', text: 'She drove her car for nearly five hours.' },
      { id: 'd', text: 'She drove her car for five hours nearly.' }
    ],
    correctAnswer: 'a',
    explanation: '"Nearly" should modify "five hours," not "drove."',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following is an example of passive voice?',
    options: [
      { id: 'a', text: 'The chef cooked a delicious meal.' },
      { id: 'b', text: 'A delicious meal was cooked by the chef.' },
      { id: 'c', text: 'The chef is cooking a delicious meal.' },
      { id: 'd', text: 'The delicious meal is being cooked.' }
    ],
    correctAnswer: 'b',
    explanation: 'Passive voice occurs when the subject receives the action instead of performing it.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence correctly uses parallel structure?',
    options: [
      { id: 'a', text: 'She likes dancing, to read, and singing.' },
      { id: 'b', text: 'She likes dancing, reading, and singing.' },
      { id: 'c', text: 'She likes to dance, reading, and singing.' },
      { id: 'd', text: 'She likes dancing, reading, and to sing.' }
    ],
    correctAnswer: 'b',
    explanation: 'Parallel structure ensures the same grammatical form for listed elements.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following is an example of a compound sentence?',
    options: [
      { id: 'a', text: 'She went to the store because she needed milk.' },
      { id: 'b', text: 'I like coffee, but my friend prefers tea.' },
      { id: 'c', text: 'The train was late despite leaving on time.' },
      { id: 'd', text: 'Although it rained, the game continued.' }
    ],
    correctAnswer: 'b',
    explanation: 'A compound sentence consists of two independent clauses joined by a conjunction.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence best demonstrates correct use of a semicolon?',
    options: [
      { id: 'a', text: 'We traveled to Paris; which was my dream destination.' },
      { id: 'b', text: 'The dog barked loudly; it woke up the entire neighborhood.' },
      { id: 'c', text: 'I like hiking; and I enjoy camping.' },
      { id: 'd', text: 'He studied all night; however, he still failed the test.' }
    ],
    correctAnswer: 'd',
    explanation: 'A semicolon correctly separates two independent clauses when used with a transition word.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which sentence correctly uses the subjunctive mood?',
    options: [
      { id: 'a', text: 'If I was you, I would take the job.' },
      { id: 'b', text: 'If I were you, I would take the job.' },
      { id: 'c', text: 'If I am you, I would take the job.' },
      { id: 'd', text: 'If I will be you, I would take the job.' }
    ],
    correctAnswer: 'b',
    explanation: '"Were" is used in subjunctive mood for hypothetical situations.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following is an example of an oxymoron?',
    options: [
      { id: 'a', text: 'Deafening silence' },
      { id: 'b', text: 'Sweet candy' },
      { id: 'c', text: 'Dark night' },
      { id: 'd', text: 'Heavy rain' }
    ],
    correctAnswer: 'a',
    explanation: 'An oxymoron is a phrase that combines contradictory terms.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'What type of sentence is this? "Despite the storm, the plane took off on time."',
    options: [
      { id: 'a', text: 'Simple' },
      { id: 'b', text: 'Compound' },
      { id: 'c', text: 'Complex' },
      { id: 'd', text: 'Compound-complex' }
    ],
    correctAnswer: 'c',
    explanation: 'A complex sentence has an independent clause and a dependent clause.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is correctly punctuated?',
    options: [
      { id: 'a', text: 'My brother, who is an engineer works long hours.' },
      { id: 'b', text: 'My brother who is an engineer, works long hours.' },
      { id: 'c', text: 'My brother, who is an engineer, works long hours.' },
      { id: 'd', text: 'My brother who is an engineer works long hours.' }
    ],
    correctAnswer: 'c',
    explanation: 'The phrase "who is an engineer" is a non-essential clause, so it should be set off by commas.',
    orderIndex: 19
  },
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following words is derived from the Latin root "dict," meaning "to say or speak"?',
    options: [
      { id: 'a', text: 'Contradict' },
      { id: 'b', text: 'Predict' },
      { id: 'c', text: 'Dictate' },
      { id: 'd', text: 'All of the above' }
    ],
    correctAnswer: 'd',
    explanation: 'All three words include "dict," which relates to speaking or declaring something.',
    orderIndex: 20
  }
];

async function uploadEnglishPractice3() {
  try {
    console.log('Starting to upload English Practice 3 questions...');
    
    // Insert all questions
    await db.insert(questions).values(englishPractice3Questions);
    
    console.log(`Successfully uploaded ${englishPractice3Questions.length} questions to English Practice 3`);
    
    await pool.end();
  } catch (error) {
    console.error('Error uploading English Practice 3 questions:', error);
    await pool.end();
  }
}

uploadEnglishPractice3();