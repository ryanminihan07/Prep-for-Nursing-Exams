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

// Reading Questions for Practices 2-7
const readingQuestions = [
  // Practice 2
  {
    topicId: 'ati-teas-7-reading-practice-2',
    topicName: 'TEAS 7 Reading Practice 2',
    category: 'reading',
    difficulty: 'medium',
    questionText: 'What is the difference between a fact and an opinion in a text?',
    options: [
      { id: 'a', text: 'Facts are longer than opinions' },
      { id: 'b', text: 'Facts can be proven true or false, opinions are personal beliefs' },
      { id: 'c', text: 'Facts are always in bold text' },
      { id: 'd', text: 'Facts appear first in paragraphs' }
    ],
    correctAnswer: 'b',
    explanation: 'Facts are statements that can be verified as true or false through evidence, while opinions are personal beliefs or judgments that cannot be proven.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-reading-practice-2',
    topicName: 'TEAS 7 Reading Practice 2',
    category: 'reading',
    difficulty: 'hard',
    questionText: 'Which reading strategy is most effective for identifying the author\'s purpose?',
    options: [
      { id: 'a', text: 'Reading only the first paragraph' },
      { id: 'b', text: 'Analyzing word choice, tone, and structure' },
      { id: 'c', text: 'Counting the number of paragraphs' },
      { id: 'd', text: 'Looking for the longest sentences' }
    ],
    correctAnswer: 'b',
    explanation: 'To identify author\'s purpose, analyze word choice (diction), tone, and text structure. These elements reveal whether the author intends to inform, persuade, entertain, or explain.',
    orderIndex: 2
  },
  // Practice 3
  {
    topicId: 'ati-teas-7-reading-practice-3',
    topicName: 'TEAS 7 Reading Practice 3',
    category: 'reading',
    difficulty: 'medium',
    questionText: 'What is a supporting detail in a paragraph?',
    options: [
      { id: 'a', text: 'The main idea of the paragraph' },
      { id: 'b', text: 'Evidence that supports or explains the main idea' },
      { id: 'c', text: 'The conclusion of the paragraph' },
      { id: 'd', text: 'The first sentence only' }
    ],
    correctAnswer: 'b',
    explanation: 'Supporting details are specific facts, examples, explanations, or evidence that support, explain, or prove the main idea of a paragraph.',
    orderIndex: 1
  },
  // Practice 4
  {
    topicId: 'ati-teas-7-reading-practice-4',
    topicName: 'TEAS 7 Reading Practice 4',
    category: 'reading',
    difficulty: 'easy',
    questionText: 'What does "sequence" mean in reading comprehension?',
    options: [
      { id: 'a', text: 'The order in which events happen' },
      { id: 'b', text: 'The number of characters in a story' },
      { id: 'c', text: 'The setting of the story' },
      { id: 'd', text: 'The author\'s biography' }
    ],
    correctAnswer: 'a',
    explanation: 'Sequence refers to the chronological order or logical progression of events, steps, or ideas in a text.',
    orderIndex: 1
  },
  // Practice 5
  {
    topicId: 'ati-teas-7-reading-practice-5',
    topicName: 'TEAS 7 Reading Practice 5',
    category: 'reading',
    difficulty: 'hard',
    questionText: 'What is the best way to identify bias in a text?',
    options: [
      { id: 'a', text: 'Count the number of adjectives' },
      { id: 'b', text: 'Look for one-sided arguments and emotional language' },
      { id: 'c', text: 'Check the publication date' },
      { id: 'd', text: 'Count the paragraphs' }
    ],
    correctAnswer: 'b',
    explanation: 'Bias is identified by looking for one-sided arguments, emotional or loaded language, omission of opposing viewpoints, and overgeneralization.',
    orderIndex: 1
  },
  // Practice 6
  {
    topicId: 'ati-teas-7-reading-practice-6',
    topicName: 'TEAS 7 Reading Practice 6',
    category: 'reading',
    difficulty: 'medium',
    questionText: 'What is the purpose of transition words in a text?',
    options: [
      { id: 'a', text: 'To make sentences longer' },
      { id: 'b', text: 'To connect ideas and show relationships between them' },
      { id: 'c', text: 'To confuse the reader' },
      { id: 'd', text: 'To end paragraphs' }
    ],
    correctAnswer: 'b',
    explanation: 'Transition words and phrases connect ideas and show relationships such as cause and effect, contrast, addition, or sequence between sentences and paragraphs.',
    orderIndex: 1
  },
  // Practice 7
  {
    topicId: 'ati-teas-7-reading-practice-7',
    topicName: 'TEAS 7 Reading Practice 7',
    category: 'reading',
    difficulty: 'hard',
    questionText: 'What is the difference between explicit and implicit information?',
    options: [
      { id: 'a', text: 'Explicit is longer than implicit' },
      { id: 'b', text: 'Explicit is directly stated, implicit is suggested or implied' },
      { id: 'c', text: 'Explicit is in italics, implicit is in bold' },
      { id: 'd', text: 'Explicit is always wrong, implicit is always right' }
    ],
    correctAnswer: 'b',
    explanation: 'Explicit information is directly stated in the text, while implicit information is suggested or implied and requires the reader to make inferences.',
    orderIndex: 1
  }
];

// English and Language Usage Questions for Practices 2-5
const englishQuestions = [
  // Practice 2
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence uses the correct form of "their," "there," or "they\'re"?',
    options: [
      { id: 'a', text: 'Their going to the store later.' },
      { id: 'b', text: 'They\'re going to the store later.' },
      { id: 'c', text: 'There going to the store later.' },
      { id: 'd', text: 'Thier going to the store later.' }
    ],
    correctAnswer: 'b',
    explanation: 'They\'re is the contraction for "they are." "Their" shows possession, "there" indicates location, and "they\'re" means "they are."',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-english-practice-2',
    topicName: 'TEAS 7 English Practice 2',
    category: 'english',
    difficulty: 'easy',
    questionText: 'What is the plural form of "child"?',
    options: [
      { id: 'a', text: 'Childs' },
      { id: 'b', text: 'Children' },
      { id: 'c', text: 'Childrens' },
      { id: 'd', text: 'Childres' }
    ],
    correctAnswer: 'b',
    explanation: 'The plural form of "child" is "children," which is an irregular plural form in English.',
    orderIndex: 2
  },
  // Practice 3
  {
    topicId: 'ati-teas-7-english-practice-3',
    topicName: 'TEAS 7 English Practice 3',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence demonstrates correct comma usage?',
    options: [
      { id: 'a', text: 'I went to the store, and bought milk bread and eggs.' },
      { id: 'b', text: 'I went to the store, and bought milk, bread, and eggs.' },
      { id: 'c', text: 'I went to the store and bought milk, bread, and eggs.' },
      { id: 'd', text: 'I went, to the store and bought milk bread and eggs.' }
    ],
    correctAnswer: 'c',
    explanation: 'Commas are used to separate items in a series. A comma before "and" is not needed when connecting two independent clauses unless both clauses are complete.',
    orderIndex: 1
  },
  // Practice 4
  {
    topicId: 'ati-teas-7-english-practice-4',
    topicName: 'TEAS 7 English Practice 4',
    category: 'english',
    difficulty: 'hard',
    questionText: 'Which word is used correctly in the following sentence: "The medication had no _____ on the patient\'s symptoms."',
    options: [
      { id: 'a', text: 'affect' },
      { id: 'b', text: 'effect' },
      { id: 'c', text: 'efect' },
      { id: 'd', text: 'afect' }
    ],
    correctAnswer: 'b',
    explanation: 'Effect is a noun meaning "result" or "consequence." Affect is a verb meaning "to influence." The sentence needs a noun, so "effect" is correct.',
    orderIndex: 1
  },
  // Practice 5
  {
    topicId: 'ati-teas-7-english-practice-5',
    topicName: 'TEAS 7 English Practice 5',
    category: 'english',
    difficulty: 'medium',
    questionText: 'Which sentence uses the correct verb tense?',
    options: [
      { id: 'a', text: 'She has went to the hospital yesterday.' },
      { id: 'b', text: 'She had gone to the hospital yesterday.' },
      { id: 'c', text: 'She went to the hospital yesterday.' },
      { id: 'd', text: 'She have gone to the hospital yesterday.' }
    ],
    correctAnswer: 'c',
    explanation: 'Simple past tense "went" is correct for an action completed in the past with a specific time reference (yesterday).',
    orderIndex: 1
  }
];

// Science Questions for Practices 2-9
const scienceQuestions = [
  // Practice 2
  {
    topicId: 'ati-teas-7-science-practice-2',
    topicName: 'TEAS 7 Science Practice 2',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which system is responsible for transporting oxygen throughout the body?',
    options: [
      { id: 'a', text: 'Digestive system' },
      { id: 'b', text: 'Circulatory system' },
      { id: 'c', text: 'Nervous system' },
      { id: 'd', text: 'Skeletal system' }
    ],
    correctAnswer: 'b',
    explanation: 'The circulatory system, consisting of the heart, blood vessels, and blood, transports oxygen from the lungs to all body tissues.',
    orderIndex: 1
  },
  // Practice 3
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'hard',
    questionText: 'What is the main function of DNA?',
    options: [
      { id: 'a', text: 'To provide energy to cells' },
      { id: 'b', text: 'To store genetic information' },
      { id: 'c', text: 'To digest food' },
      { id: 'd', text: 'To produce hormones' }
    ],
    correctAnswer: 'b',
    explanation: 'DNA (deoxyribonucleic acid) stores genetic information that determines an organism\'s characteristics and is passed from parents to offspring.',
    orderIndex: 1
  },
  // Practice 4
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which element is most abundant in the human body?',
    options: [
      { id: 'a', text: 'Carbon' },
      { id: 'b', text: 'Oxygen' },
      { id: 'c', text: 'Hydrogen' },
      { id: 'd', text: 'Nitrogen' }
    ],
    correctAnswer: 'b',
    explanation: 'Oxygen makes up about 65% of the human body by mass, primarily as part of water molecules and in organic compounds.',
    orderIndex: 1
  },
  // Practice 5
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'easy',
    questionText: 'What is the process by which plants make their own food?',
    options: [
      { id: 'a', text: 'Respiration' },
      { id: 'b', text: 'Photosynthesis' },
      { id: 'c', text: 'Digestion' },
      { id: 'd', text: 'Fermentation' }
    ],
    correctAnswer: 'b',
    explanation: 'Photosynthesis is the process by which plants use sunlight, carbon dioxide, and water to produce glucose and oxygen.',
    orderIndex: 1
  },
  // Practice 6
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which type of muscle tissue is found in the heart?',
    options: [
      { id: 'a', text: 'Skeletal muscle' },
      { id: 'b', text: 'Cardiac muscle' },
      { id: 'c', text: 'Smooth muscle' },
      { id: 'd', text: 'Voluntary muscle' }
    ],
    correctAnswer: 'b',
    explanation: 'Cardiac muscle is specialized muscle tissue found only in the heart. It contracts involuntarily and rhythmically to pump blood.',
    orderIndex: 1
  },
  // Practice 7
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'hard',
    questionText: 'What is the difference between mitosis and meiosis?',
    options: [
      { id: 'a', text: 'Mitosis produces gametes, meiosis produces somatic cells' },
      { id: 'b', text: 'Mitosis produces two identical diploid cells, meiosis produces four genetically different haploid cells' },
      { id: 'c', text: 'Mitosis occurs in plants, meiosis occurs in animals' },
      { id: 'd', text: 'Mitosis is faster than meiosis' }
    ],
    correctAnswer: 'b',
    explanation: 'Mitosis produces two identical diploid cells for growth and repair, while meiosis produces four genetically different haploid gametes for reproduction.',
    orderIndex: 1
  },
  // Practice 8
  {
    topicId: 'ati-teas-7-science-practice-8',
    topicName: 'TEAS 7 Science Practice 8',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which hormone regulates blood glucose levels?',
    options: [
      { id: 'a', text: 'Insulin' },
      { id: 'b', text: 'Adrenaline' },
      { id: 'c', text: 'Cortisol' },
      { id: 'd', text: 'Thyroxine' }
    ],
    correctAnswer: 'a',
    explanation: 'Insulin, produced by the pancreas, regulates blood glucose levels by facilitating glucose uptake into cells and promoting glucose storage.',
    orderIndex: 1
  },
  // Practice 9
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'hard',
    questionText: 'What is the role of enzymes in biological processes?',
    options: [
      { id: 'a', text: 'To store energy' },
      { id: 'b', text: 'To catalyze biochemical reactions' },
      { id: 'c', text: 'To transport materials' },
      { id: 'd', text: 'To provide structural support' }
    ],
    correctAnswer: 'b',
    explanation: 'Enzymes are biological catalysts that speed up biochemical reactions by lowering the activation energy required for the reaction to occur.',
    orderIndex: 1
  }
];

// Combine all questions
const allQuestions = [...readingQuestions, ...englishQuestions, ...scienceQuestions];

async function expandTeasSubjects() {
  try {
    console.log('Starting to upload additional TEAS subject questions...');
    
    // Insert all questions in batches
    const batchSize = 50;
    for (let i = 0; i < allQuestions.length; i += batchSize) {
      const batch = allQuestions.slice(i, i + batchSize);
      await db.insert(questions).values(batch);
      console.log(`Inserted batch ${Math.floor(i / batchSize) + 1} of ${Math.ceil(allQuestions.length / batchSize)}`);
    }
    
    console.log(`Successfully uploaded ${allQuestions.length} additional questions`);
    console.log('Breakdown:');
    console.log(`- Reading Practices 2-7: ${readingQuestions.length} questions`);
    console.log(`- English Practices 2-5: ${englishQuestions.length} questions`);
    console.log(`- Science Practices 2-9: ${scienceQuestions.length} questions`);
    
    await pool.end();
  } catch (error) {
    console.error('Error uploading additional TEAS subject questions:', error);
    await pool.end();
  }
}

expandTeasSubjects();