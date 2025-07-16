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

// English Practice 4 Questions
const englishPractice4Questions = [
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences contains a direct object?',
    options: [
      { id: 'a', text: 'The dog barked loudly.' },
      { id: 'b', text: 'Anna wrote a heartfelt letter.' },
      { id: 'c', text: 'We walked through the park.' },
      { id: 'd', text: 'My brother is very tall.' }
    ],
    correctAnswer: 'b',
    explanation: 'A direct object receives the action of the verb. In sentence B, "letter" is the direct object of the verb "wrote."',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence correctly uses a semicolon?',
    options: [
      { id: 'a', text: 'I love to read; especially historical fiction.' },
      { id: 'b', text: 'She studied all night; she still didn\'t pass the test.' },
      { id: 'c', text: 'The store had everything; milk, eggs, and bread.' },
      { id: 'd', text: 'We arrived late; but the show hadn\'t started.' }
    ],
    correctAnswer: 'b',
    explanation: 'A semicolon is correctly used to separate two independent clauses without a conjunction.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following is the meaning of the suffix "-ous" in "courageous"?',
    options: [
      { id: 'a', text: 'Full of' },
      { id: 'b', text: 'Without' },
      { id: 'c', text: 'Act of' },
      { id: 'd', text: 'Able to' }
    ],
    correctAnswer: 'a',
    explanation: 'The suffix "-ous" means "full of," so "courageous" means "full of courage."',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which sentence contains a misplaced modifier?',
    options: [
      { id: 'a', text: 'Running down the street, the dog chased the boy.' },
      { id: 'b', text: 'The chef prepared a delicious meal.' },
      { id: 'c', text: 'She quickly finished her homework before bedtime.' },
      { id: 'd', text: 'The children played in the park until sunset.' }
    ],
    correctAnswer: 'a',
    explanation: 'The phrase "Running down the street" appears to modify "the dog" instead of "the boy," creating confusion.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following is an example of a homophone pair?',
    options: [
      { id: 'a', text: 'Their / There' },
      { id: 'b', text: 'Run / Ran' },
      { id: 'c', text: 'Chair / Table' },
      { id: 'd', text: 'Cold / Freezing' }
    ],
    correctAnswer: 'a',
    explanation: 'Homophones are words that sound the same but have different meanings and spellings.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences demonstrates correct subject-verb agreement?',
    options: [
      { id: 'a', text: 'Each of the students are responsible for their own work.' },
      { id: 'b', text: 'The book and the pen was on the desk.' },
      { id: 'c', text: 'Neither of the boys likes to wake up early.' },
      { id: 'd', text: 'Several of the cookies is missing.' }
    ],
    correctAnswer: 'c',
    explanation: '"Neither" is singular, so the verb "likes" correctly agrees with it.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which transitional phrase would best introduce an example?',
    options: [
      { id: 'a', text: 'In other words' },
      { id: 'b', text: 'For instance' },
      { id: 'c', text: 'However' },
      { id: 'd', text: 'As a result' }
    ],
    correctAnswer: 'b',
    explanation: '"For instance" is used to introduce an example.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'What is the function of the underlined word in the following sentence? "The old oak tree provided shade for the picnic."',
    options: [
      { id: 'a', text: 'Direct object' },
      { id: 'b', text: 'Predicate' },
      { id: 'c', text: 'Subject' },
      { id: 'd', text: 'Prepositional phrase' }
    ],
    correctAnswer: 'c',
    explanation: '"The old oak tree" is the subject because it is the noun that the sentence is about.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is in passive voice?',
    options: [
      { id: 'a', text: 'The chef prepared a delicious meal.' },
      { id: 'b', text: 'A delicious meal was prepared by the chef.' },
      { id: 'c', text: 'The student completed the assignment.' },
      { id: 'd', text: 'We watched the exciting movie.' }
    ],
    correctAnswer: 'b',
    explanation: 'The passive voice places the object before the verb and includes a form of "to be."',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'What does the prefix "trans-" mean in "transport"?',
    options: [
      { id: 'a', text: 'Across' },
      { id: 'b', text: 'Under' },
      { id: 'c', text: 'Before' },
      { id: 'd', text: 'Opposite' }
    ],
    correctAnswer: 'a',
    explanation: '"Trans-" means "across," indicating movement from one place to another.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences correctly uses parallel structure?',
    options: [
      { id: 'a', text: 'She enjoys reading, to swim, and going on hikes.' },
      { id: 'b', text: 'He likes running, swimming, and biking.' },
      { id: 'c', text: 'I prefer to dance, singing, and to write.' },
      { id: 'd', text: 'They spent the afternoon hiking, to fish, and playing cards.' }
    ],
    correctAnswer: 'b',
    explanation: 'Parallel structure ensures consistency in grammatical form. "Running, swimming, and biking" all use the same verb form.',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which of the following sentences contains an error in pronoun-antecedent agreement?',
    options: [
      { id: 'a', text: 'If a student wants to succeed, they must study hard.' },
      { id: 'b', text: 'Each of the players has his or her own locker.' },
      { id: 'c', text: 'The committee finished its report.' },
      { id: 'd', text: 'The team celebrated its victory.' }
    ],
    correctAnswer: 'a',
    explanation: '"A student" is singular, but "they" is plural. The sentence should use "he or she" instead.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which of the following best defines a compound-complex sentence?',
    options: [
      { id: 'a', text: 'Two independent clauses joined by a conjunction' },
      { id: 'b', text: 'One independent clause and one dependent clause' },
      { id: 'c', text: 'Two independent clauses and at least one dependent clause' },
      { id: 'd', text: 'A sentence with a compound subject' }
    ],
    correctAnswer: 'c',
    explanation: 'A compound-complex sentence contains multiple independent clauses and at least one dependent clause.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'What is the meaning of the root word in "photograph"?',
    options: [
      { id: 'a', text: 'Light' },
      { id: 'b', text: 'Sound' },
      { id: 'c', text: 'Writing' },
      { id: 'd', text: 'Vision' }
    ],
    correctAnswer: 'a',
    explanation: '"Photo-" comes from Greek, meaning "light," which relates to how photographs are created.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences uses a comma correctly?',
    options: [
      { id: 'a', text: 'She was tired but, she finished the project.' },
      { id: 'b', text: 'Before leaving the house, don\'t forget your keys.' },
      { id: 'c', text: 'We went to the park, and played soccer.' },
      { id: 'd', text: 'I enjoy reading mystery novels, and science fiction books.' }
    ],
    correctAnswer: 'b',
    explanation: 'A comma correctly separates the introductory phrase from the main sentence.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following words is a synonym for "eloquent"?',
    options: [
      { id: 'a', text: 'Clumsy' },
      { id: 'b', text: 'Articulate' },
      { id: 'c', text: 'Confusing' },
      { id: 'd', text: 'Shy' }
    ],
    correctAnswer: 'b',
    explanation: '"Eloquent" means well-spoken or articulate.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which type of figurative language is used in the sentence below? "The wind howled through the trees."',
    options: [
      { id: 'a', text: 'Simile' },
      { id: 'b', text: 'Metaphor' },
      { id: 'c', text: 'Personification' },
      { id: 'd', text: 'Hyperbole' }
    ],
    correctAnswer: 'c',
    explanation: 'Personification gives human characteristics to non-human things, like "howling wind."',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following sentences is an example of an interrogative sentence?',
    options: [
      { id: 'a', text: 'The dog barked loudly.' },
      { id: 'b', text: 'What time does the meeting start?' },
      { id: 'c', text: 'Please hand me the book.' },
      { id: 'd', text: 'She loves to read mystery novels.' }
    ],
    correctAnswer: 'b',
    explanation: 'An interrogative sentence asks a question.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the tone of the sentence? "The abandoned house stood in eerie silence, its windows dark and empty."',
    options: [
      { id: 'a', text: 'Cheerful' },
      { id: 'b', text: 'Suspenseful' },
      { id: 'c', text: 'Humorous' },
      { id: 'd', text: 'Informative' }
    ],
    correctAnswer: 'b',
    explanation: 'The words "eerie," "silence," and "dark" create a suspenseful mood.',
    orderIndex: 19
  }
];

async function uploadEnglishPractice4() {
  try {
    console.log('Starting to upload English Practice 4 questions...');
    
    // Insert all questions
    await db.insert(questions).values(englishPractice4Questions);
    
    console.log(`Successfully uploaded ${englishPractice4Questions.length} questions to English Practice 4`);
    
    await pool.end();
  } catch (error) {
    console.error('Error uploading English Practice 4 questions:', error);
    await pool.end();
  }
}

uploadEnglishPractice4();