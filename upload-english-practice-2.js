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

// English Practice 2 Questions
const englishPractice2Questions = [
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following best defines the suffix "-less" as used in the sentence below? "The fearless firefighter rushed into the burning building to save the trapped family."',
    options: [
      { id: 'a', text: 'Without' },
      { id: 'b', text: 'Full of' },
      { id: 'c', text: 'Capable of' },
      { id: 'd', text: 'Related to' }
    ],
    correctAnswer: 'a',
    explanation: 'The suffix "-less" means "without." In this case, "fearless" means "without fear."',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Fill in the blank with the correct pronoun. "The soccer team is excited about _____ upcoming championship match."',
    options: [
      { id: 'a', text: 'its\'' },
      { id: 'b', text: 'its' },
      { id: 'c', text: 'it\'s' },
      { id: 'd', text: 'their' }
    ],
    correctAnswer: 'b',
    explanation: '"The soccer team" is a singular noun, so the correct singular possessive pronoun is "its." The word "it\'s" is a contraction for "it is," which would be incorrect in this context.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences requires citation?',
    options: [
      { id: 'a', text: 'The Amazon Rainforest is home to millions of species.' },
      { id: 'b', text: 'Studies indicate that deforestation has increased by 20% in the last decade.' },
      { id: 'c', text: 'Many people believe recycling helps the environment.' },
      { id: 'd', text: 'The sunset over the Grand Canyon is breathtaking.' }
    ],
    correctAnswer: 'b',
    explanation: 'The sentence presents a specific statistic that is not common knowledge, so it requires a citation.',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'easy',
    questionText: 'Identify the part of speech of the word "wow" in the sentence below. "Wow! That was the best performance I\'ve ever seen!"',
    options: [
      { id: 'a', text: 'Adverb' },
      { id: 'b', text: 'Conjunction' },
      { id: 'c', text: 'Interjection' },
      { id: 'd', text: 'Adjective' }
    ],
    correctAnswer: 'c',
    explanation: '"Wow" is an interjection because it expresses strong emotion and is not grammatically connected to the rest of the sentence.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences is punctuated correctly?',
    options: [
      { id: 'a', text: 'Sarah asked, "Can we go to the park today"?' },
      { id: 'b', text: 'Mark said, "I can\'t wait to see the new movie."' },
      { id: 'c', text: '"Let\'s go" shouted Jake, "before it gets too late!"' },
      { id: 'd', text: '"I read "Pride and Prejudice" for class," she said.' }
    ],
    correctAnswer: 'b',
    explanation: 'This sentence correctly places the period inside the quotation marks.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Arrange the following sentences into a logical sequence to form a well-organized paragraph. 1. She grabbed her raincoat and umbrella. 2. The forecast predicted heavy rain in the afternoon. 3. By the time she stepped outside, the sky was already dark with storm clouds. 4. Emily always checked the weather before leaving the house.',
    options: [
      { id: 'a', text: '4, 2, 1, 3' },
      { id: 'b', text: '2, 1, 3, 4' },
      { id: 'c', text: '1, 4, 3, 2' },
      { id: 'd', text: '3, 1, 2, 4' }
    ],
    correctAnswer: 'a',
    explanation: 'The logical order starts with Emily\'s habit (4), followed by the forecast (2), her preparation (1), and finally, the observed weather change (3).',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following statements about a concluding sentence is true?',
    options: [
      { id: 'a', text: 'It introduces a completely new idea.' },
      { id: 'b', text: 'It restates the paragraph\'s main idea in different words.' },
      { id: 'c', text: 'It gives more examples to support the paragraph.' },
      { id: 'd', text: 'It always contains a quote.' }
    ],
    correctAnswer: 'b',
    explanation: 'A concluding sentence reinforces the main idea of the paragraph without introducing new information.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Choose the sentence that demonstrates correct grammar and word usage.',
    options: [
      { id: 'a', text: 'The teacher affected a strict tone when giving instructions.' },
      { id: 'b', text: 'The storm had a strong affect on the crops.' },
      { id: 'c', text: 'If you work harder, the rewards will greatly effect your career.' },
      { id: 'd', text: 'The news greatly effects my mood.' }
    ],
    correctAnswer: 'a',
    explanation: '"Affected" is correctly used as a verb meaning "influenced." "Effect" is a noun and should not be used as a verb in the other options.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences requires a citation?',
    options: [
      { id: 'a', text: 'Apples are a popular fruit worldwide.' },
      { id: 'b', text: 'Research shows that eating an apple a day can reduce the risk of heart disease by 15%.' },
      { id: 'c', text: 'Many people believe apples are healthy.' },
      { id: 'd', text: 'I love eating apples in the fall.' }
    ],
    correctAnswer: 'b',
    explanation: 'The statistic presented in the sentence is not common knowledge and requires a source.',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which of the following correctly follows a complex sentence structure?',
    options: [
      { id: 'a', text: 'The dog barked at the mailman and then ran inside.' },
      { id: 'b', text: 'Whenever she reads a mystery novel, she stays up too late.' },
      { id: 'c', text: 'The teacher handed out the test and the students began working.' },
      { id: 'd', text: 'I like pizza, but my friend prefers burgers.' }
    ],
    correctAnswer: 'b',
    explanation: 'A complex sentence consists of an independent clause ("she stays up too late") and a dependent clause ("Whenever she reads a mystery novel").',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following sentences correctly uses "their," "there," or "they\'re"?',
    options: [
      { id: 'a', text: 'Their going to the concert tomorrow night.' },
      { id: 'b', text: 'We should meet over they\'re after school.' },
      { id: 'c', text: 'I left my keys over there on the counter.' },
      { id: 'd', text: 'There house is the one with the red roof.' }
    ],
    correctAnswer: 'c',
    explanation: 'The word "there" refers to a place or location. In this case, "there on the counter" correctly indicates a location.',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which of the following correctly combines the sentences into a compound sentence? Original sentences: 1. She enjoys baking cookies. 2. She also loves making homemade bread.',
    options: [
      { id: 'a', text: 'She enjoys baking cookies, and she also loves making homemade bread.' },
      { id: 'b', text: 'She enjoys baking cookies; she also loves making homemade bread.' },
      { id: 'c', text: 'She enjoys baking cookies but also loves making homemade bread.' },
      { id: 'd', text: 'Both A and B are correct.' }
    ],
    correctAnswer: 'd',
    explanation: 'Both A and B are correct because they use appropriate punctuation to combine two independent clauses into a compound sentence.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which of the following sentences is a compound-complex sentence?',
    options: [
      { id: 'a', text: 'After she left work, she went to the store, and then she went home.' },
      { id: 'b', text: 'He ran to the bus stop, but he missed the bus.' },
      { id: 'c', text: 'I like coffee, and I like tea.' },
      { id: 'd', text: 'Before the sun set, the hikers reached the summit.' }
    ],
    correctAnswer: 'a',
    explanation: 'A compound-complex sentence contains at least two independent clauses and one dependent clause. In this case, "After she left work" is a dependent clause, and "she went to the store" and "then she went home" are independent clauses.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence is punctuated correctly?',
    options: [
      { id: 'a', text: 'Although she was tired she continued to study.' },
      { id: 'b', text: 'My favorite foods are pizza, sushi and, pasta.' },
      { id: 'c', text: 'The dog, who loves to play, ran across the yard.' },
      { id: 'd', text: 'She went to the store and bought apples, bananas and oranges.' }
    ],
    correctAnswer: 'c',
    explanation: 'In C, the phrase "who loves to play" is a nonessential clause and should be set off by commas.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which word best completes the sentence below? The teacher\'s explanation helped to ________ the confusion about the assignment.',
    options: [
      { id: 'a', text: 'elicit' },
      { id: 'b', text: 'alleviate' },
      { id: 'c', text: 'infer' },
      { id: 'd', text: 'imply' }
    ],
    correctAnswer: 'b',
    explanation: '"Alleviate" means to reduce or relieve, making it the best word choice for describing the reduction of confusion.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Identify the part of the sentence that contains an error: "Neither of the students were prepared for the exam."',
    options: [
      { id: 'a', text: 'Neither' },
      { id: 'b', text: 'of the students' },
      { id: 'c', text: 'were' },
      { id: 'd', text: 'No error' }
    ],
    correctAnswer: 'c',
    explanation: '"Neither" is singular, so it should be "was" instead of "were."',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence uses apostrophes correctly?',
    options: [
      { id: 'a', text: 'The teachers meeting will be held in the principals office.' },
      { id: 'b', text: 'The teacher\'s meeting will be held in the principal\'s office.' },
      { id: 'c', text: 'The teachers\' meeting will be held in the principals\' office.' },
      { id: 'd', text: 'The teachers meeting will be held in the principals\' office.' }
    ],
    correctAnswer: 'b',
    explanation: '"Teacher\'s" (singular possessive) refers to one teacher, and "principal\'s" refers to the office belonging to one principal.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Choose the correct word to complete the sentence: "The scientist conducted an ______ study to explore the effects of climate change."',
    options: [
      { id: 'a', text: 'exhaustive' },
      { id: 'b', text: 'exhausted' },
      { id: 'c', text: 'exhaust' },
      { id: 'd', text: 'exhausting' }
    ],
    correctAnswer: 'a',
    explanation: '"Exhaustive" means thorough and comprehensive, which fits the context.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'What is the tone of the following sentence? "Despite the heavy rain and strong winds, the little boat pressed on, determined to reach the shore."',
    options: [
      { id: 'a', text: 'Pessimistic' },
      { id: 'b', text: 'Encouraging' },
      { id: 'c', text: 'Sarcastic' },
      { id: 'd', text: 'Indifferent' }
    ],
    correctAnswer: 'b',
    explanation: 'The words "pressed on" and "determined" convey perseverance and encouragement.',
    orderIndex: 19
  }
];

async function uploadEnglishPractice2() {
  try {
    console.log('Starting to upload English Practice 2 questions...');
    
    // Insert all questions
    await db.insert(questions).values(englishPractice2Questions);
    
    console.log(`Successfully uploaded ${englishPractice2Questions.length} questions to English Practice 2`);
    
    await pool.end();
  } catch (error) {
    console.error('Error uploading English Practice 2 questions:', error);
    await pool.end();
  }
}

uploadEnglishPractice2();