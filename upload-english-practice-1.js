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

// English Practice 1 Questions
const englishPractice1Questions = [
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following is a complete sentence?',
    options: [
      { id: 'a', text: 'Running through the meadow filled with wildflowers.' },
      { id: 'b', text: 'The children laughed as they played in the backyard.' },
      { id: 'c', text: 'Because the storm clouds were gathering over the horizon.' },
      { id: 'd', text: 'Singing along to their favorite songs in the car.' }
    ],
    correctAnswer: 'b',
    explanation: 'A complete sentence must contain a subject, verb, and express a complete thought. Choice B includes all these elements.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'In the sentence, "The young girl cautiously stepped onto the icy sidewalk," which part of speech is the word "cautiously"?',
    options: [
      { id: 'a', text: 'Adverb' },
      { id: 'b', text: 'Preposition' },
      { id: 'c', text: 'Adjective' },
      { id: 'd', text: 'Noun' }
    ],
    correctAnswer: 'a',
    explanation: '"Cautiously" describes how the girl stepped, modifying the verb "stepped," which makes it an adverb.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following options best completes the sentence below? The manager values punctuality; _______, she does not tolerate repeated tardiness.',
    options: [
      { id: 'a', text: 'Therefore' },
      { id: 'b', text: 'However' },
      { id: 'c', text: 'Especially' },
      { id: 'd', text: 'Indeed' }
    ],
    correctAnswer: 'b',
    explanation: '"However" introduces a contrast between valuing punctuality and not tolerating tardiness.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following is the subject of the sentence below? Lena and her brother baked cookies for the school fundraiser.',
    options: [
      { id: 'a', text: 'Cookies' },
      { id: 'b', text: 'Baked' },
      { id: 'c', text: 'Lena and her brother' },
      { id: 'd', text: 'Fundraiser' }
    ],
    correctAnswer: 'c',
    explanation: '"Lena and her brother" is the subject because they are performing the action of baking.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is punctuated correctly?',
    options: [
      { id: 'a', text: 'After the storm, the streets were covered in debris and fallen branches.' },
      { id: 'b', text: 'After the storm the streets, were covered in debris and fallen branches.' },
      { id: 'c', text: 'After the storm the streets were, covered in debris and fallen branches.' },
      { id: 'd', text: 'After the storm; the streets were covered in debris and fallen branches.' }
    ],
    correctAnswer: 'a',
    explanation: 'A correctly places the comma after the introductory phrase.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences has correct subject-verb agreement?',
    options: [
      { id: 'a', text: 'The bouquet of roses were beautiful.' },
      { id: 'b', text: 'The bouquet of roses was beautiful.' },
      { id: 'c', text: 'The bouquet of roses smell wonderful.' },
      { id: 'd', text: 'The bouquet of roses are on the table.' }
    ],
    correctAnswer: 'b',
    explanation: '"Bouquet" is singular, so it takes "was" instead of "were."',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Which of the following words is an adverb in the sentence below? She quickly finished her homework and went to bed.',
    options: [
      { id: 'a', text: 'Quickly' },
      { id: 'b', text: 'Finished' },
      { id: 'c', text: 'Homework' },
      { id: 'd', text: 'Bed' }
    ],
    correctAnswer: 'a',
    explanation: '"Quickly" is an adverb because it describes how she finished her homework.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following words contains a prefix meaning "before"?',
    options: [
      { id: 'a', text: 'Rewrite' },
      { id: 'b', text: 'Postpone' },
      { id: 'c', text: 'Preview' },
      { id: 'd', text: 'Interrupt' }
    ],
    correctAnswer: 'c',
    explanation: '"Pre-" means "before," as in "preview" (to see before).',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences contains a conjunction?',
    options: [
      { id: 'a', text: 'She studies math every evening.' },
      { id: 'b', text: 'He arrived early, yet the meeting had already started.' },
      { id: 'c', text: 'The library closes at 6 p.m.' },
      { id: 'd', text: 'The book is on the table.' }
    ],
    correctAnswer: 'b',
    explanation: '"Yet" is a conjunction joining two independent clauses.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences uses correct capitalization?',
    options: [
      { id: 'a', text: 'My favorite book is to kill a mockingbird.' },
      { id: 'b', text: 'She visited the grand canyon last summer.' },
      { id: 'c', text: 'We went to see the Eiffel Tower in Paris.' },
      { id: 'd', text: 'Our teacher assigned a project on the Declaration of independence.' }
    ],
    correctAnswer: 'c',
    explanation: '"Eiffel Tower" and "Paris" are proper nouns and correctly capitalized.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following options best completes the sentence below? "The scientist was excited about her discovery; ____________, she knew she had to conduct more experiments to confirm her findings."',
    options: [
      { id: 'a', text: 'Therefore' },
      { id: 'b', text: 'However' },
      { id: 'c', text: 'Indeed' },
      { id: 'd', text: 'Especially' }
    ],
    correctAnswer: 'b',
    explanation: '"However" is the best choice because it introduces a contrast between excitement and the need for further testing.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'In the word "telecommunication," the Latin prefix "tele-" means:',
    options: [
      { id: 'a', text: 'Sound' },
      { id: 'b', text: 'Distance' },
      { id: 'c', text: 'Light' },
      { id: 'd', text: 'Fast' }
    ],
    correctAnswer: 'b',
    explanation: '"Tele-" comes from Greek, meaning "far" or "distance," as in "telephone" (sound from a distance) or "television" (seeing from a distance).',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is grammatically correct?',
    options: [
      { id: 'a', text: 'The recipe called for two cups of flower and one teaspoon of backing powder.' },
      { id: 'b', text: 'The recipe called for two cups of flour and one teaspoon of baking powder.' },
      { id: 'c', text: 'The recipe called for too cups of flour and one teaspoon of baking powder.' },
      { id: 'd', text: 'The recipe called for two cups of flower and one teaspoon of baking powder.' }
    ],
    correctAnswer: 'b',
    explanation: '"Flour" is the correct spelling for the ingredient, and "baking" is the correct spelling for the powder.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is punctuated correctly?',
    options: [
      { id: 'a', text: '"I can\'t wait to see the new movie," he said. "It looks amazing!"' },
      { id: 'b', text: '"I can\'t wait to see the new movie" he said, "It looks amazing!"' },
      { id: 'c', text: '"I can\'t wait to see the new movie," He said, "It looks amazing!"' },
      { id: 'd', text: '"I can\'t wait to see the new movie." he said, "It looks amazing!"' }
    ],
    correctAnswer: 'a',
    explanation: 'The comma and capitalization correctly follow the dialogue rules.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences would likely be found in a descriptive passage about an autumn festival?',
    options: [
      { id: 'a', text: 'The festival will begin at 4 p.m. on Friday and run through the weekend.' },
      { id: 'b', text: 'The scent of cinnamon and roasted apples filled the crisp evening air as children laughed by the hay bales.' },
      { id: 'c', text: 'Tickets must be purchased in advance at the entrance booth.' },
      { id: 'd', text: 'I think the festival should include more craft vendors next year.' }
    ],
    correctAnswer: 'b',
    explanation: 'This sentence creates a vivid sensory image, making it descriptive.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which of the following words is the correct plural form?',
    options: [
      { id: 'a', text: 'Cactus' },
      { id: 'b', text: 'Alumnus' },
      { id: 'c', text: 'Criteria' },
      { id: 'd', text: 'Phenomenons' }
    ],
    correctAnswer: 'c',
    explanation: '"Criteria" is the correct plural form of "criterion," while "cactus" becomes "cacti," "alumnus" becomes "alumni," and "phenomena" is the correct plural form of "phenomenon."',
    orderIndex: 19
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence is written in third-person narrative voice?',
    options: [
      { id: 'a', text: 'I love to read historical novels in my free time.' },
      { id: 'b', text: 'You should consider visiting the new art museum downtown.' },
      { id: 'c', text: 'They wandered through the dense forest, searching for the hidden trail.' },
      { id: 'd', text: 'We decided to take a road trip along the coast.' }
    ],
    correctAnswer: 'c',
    explanation: 'Third-person narration uses pronouns like "he," "she," "they," and does not involve the narrator directly.',
    orderIndex: 20
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'When is a citation necessary in writing?',
    options: [
      { id: 'a', text: 'When stating a personal opinion' },
      { id: 'b', text: 'When discussing a widely known historical fact' },
      { id: 'c', text: 'When quoting a statistic from a research study' },
      { id: 'd', text: 'When writing a fictional story' }
    ],
    correctAnswer: 'c',
    explanation: 'A citation is required when referencing research, studies, or statistics that are not common knowledge.',
    orderIndex: 21
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences incorrectly follows capitalization rules?',
    options: [
      { id: 'a', text: 'The science class visited the Grand Canyon on their field trip.' },
      { id: 'b', text: 'My favorite season is autumn, but I also love Spring.' },
      { id: 'c', text: 'She plans to study Law at the university next year.' },
      { id: 'd', text: 'The Empire State Building is a famous landmark in New York.' }
    ],
    correctAnswer: 'b',
    explanation: '"Spring" should not be capitalized unless it is part of a proper noun.',
    orderIndex: 22
  },
  {
    topicId: 'ati-teas-7-english-practice-1',
    topicName: 'TEAS 7 English Practice 1',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following options best completes the sentence below? "The scientist was excited about her discovery; ____________, she knew she had to conduct more experiments to confirm her findings."',
    options: [
      { id: 'a', text: 'Therefore' },
      { id: 'b', text: 'However' },
      { id: 'c', text: 'Indeed' },
      { id: 'd', text: 'Especially' }
    ],
    correctAnswer: 'b',
    explanation: '"However" is the best choice because it introduces a contrast between excitement and the need for further testing.',
    orderIndex: 23
  }
];

async function uploadEnglishPractice1() {
  try {
    console.log('Starting to upload English Practice 1 questions...');
    
    // Insert all questions
    await db.insert(questions).values(englishPractice1Questions);
    
    console.log(`Successfully uploaded ${englishPractice1Questions.length} questions to English Practice 1`);
    
    await pool.end();
  } catch (error) {
    console.error('Error uploading English Practice 1 questions:', error);
    await pool.end();
  }
}

uploadEnglishPractice1();