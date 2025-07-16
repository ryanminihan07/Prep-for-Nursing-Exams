import fs from 'fs';
import path from 'path';

// Reading Practice file mappings
const readingPracticeFiles = {
  'ati-teas-7-reading-practice-1': 'attached_assets/TEAS 7 Reading Practice 1_1752699677357.txt',
  'ati-teas-7-reading-practice-2': 'attached_assets/TEAS 7 Reading Practice 2_1752699408115.txt',
  'ati-teas-7-reading-practice-3': 'attached_assets/TEAS 7 Reading Practice 3_1752699534304.txt',
  'ati-teas-7-reading-practice-4': 'attached_assets/TEAS 7 Reading Practice 4_1752699559615.txt',
  'ati-teas-7-reading-practice-5': 'attached_assets/TEAS 7 Reading Practice 5_1752699384450.txt',
  'ati-teas-7-reading-practice-6': 'attached_assets/TEAS 7 Reading Practice 6 _1752699770136.txt',
  'ati-teas-7-reading-practice-7': 'attached_assets/TEAS 7 Reading Practice 7_1752699467430.txt'
};

function parseQuestionsFromFile(filePath, topicId) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  const questions = [];
  let currentQuestion = null;
  let questionNumber = 0;
  let passageContext = '';
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Skip empty lines
    if (!line) continue;
    
    // Detect passage context (store for context but don't create questions from it)
    if (line.match(/^\d+\.\s*[A-Z]/) && !line.includes('?') && !line.includes('ANSWER:')) {
      passageContext = line;
      continue;
    }
    
    // Match question numbers followed by actual questions OR questions starting directly with question words
    const questionMatch = line.match(/^(\d+)\.\s*(.+\?)/) || 
                         line.match(/^\s*(\d+)\.\s*(.+\?)/) ||
                         line.match(/^(\d+)\.\s*(Which of the following.+)/) ||
                         line.match(/^(\d+)\.\s*(What.+)/) ||
                         line.match(/^(\d+)\.\s*(Based on.+)/) ||
                         line.match(/^(\d+)\.\s*(The.+statement.+)/) ||
                         line.match(/^(\d+)\.\s*(Where.+)/) ||
                         line.match(/^(\d+)\.\s*(How.+)/) ||
                         line.match(/^(\d+)\.\s*(In which.+)/) ||
                         line.match(/^(\d+)\.\s*(Why.+)/) ||
                         line.match(/^(What is the correct sequence.+)/) ||
                         line.match(/^(What was the major advantage.+)/) ||
                         line.match(/^(What can the reader infer.+)/) ||
                         line.match(/^(What is a reasonable conclusion.+)/) ||
                         line.match(/^(What is the primary focus.+)/) ||
                         line.match(/^(Which of the following.+)/) ||
                         line.match(/^(Based on the passage.+)/) ||
                         line.match(/^(Which word best.+)/) ||
                         line.match(/^(What is the main purpose.+)/) ||
                         line.match(/^(Which sentence from.+)/);
    
    if (questionMatch) {
      // Save previous question if exists
      if (currentQuestion && currentQuestion.options.length > 0) {
        questions.push(currentQuestion);
      }
      
      // Handle numbered questions vs. direct question format
      let questionText;
      if (questionMatch[2]) {
        // Numbered question format
        questionNumber = parseInt(questionMatch[1]);
        questionText = questionMatch[2];
      } else {
        // Direct question format
        questionNumber = questions.length + 1;
        questionText = questionMatch[1];
      }
      
      currentQuestion = {
        topicId,
        topicName: topicId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        category: 'reading',
        difficulty: 'medium',
        questionText,
        options: [],
        correctAnswer: '',
        explanation: '',
        orderIndex: questionNumber,
        passageContext: passageContext
      };
      
      continue;
    }
    
    // Match options (A, B, C, D)
    const optionMatch = line.match(/^[A-D]\.\s*(.+)/) || line.match(/^\s*[A-D]\.\s*(.+)/);
    if (optionMatch && currentQuestion) {
      const optionLetter = line.trim().charAt(0).toLowerCase();
      const optionText = optionMatch[1];
      
      currentQuestion.options.push({
        id: optionLetter,
        text: optionText
      });
      continue;
    }
    
    // Match answers
    const answerMatch = line.match(/^ANSWER:\s*([A-D])/i) || line.match(/^Answer:\s*([A-D])/i);
    if (answerMatch && currentQuestion) {
      currentQuestion.correctAnswer = answerMatch[1].toLowerCase();
      continue;
    }
    
    // Match feedback/explanation
    const feedbackMatch = line.match(/^FEEDBACK:\s*(.+)/i) || line.match(/^Feedback:\s*(.+)/i);
    if (feedbackMatch && currentQuestion) {
      currentQuestion.explanation = feedbackMatch[1];
      continue;
    }
    
    // Continue collecting explanation text
    if (currentQuestion && currentQuestion.explanation && line.startsWith('*')) {
      currentQuestion.explanation += ' ' + line;
      continue;
    }
  }
  
  // Don't forget the last question
  if (currentQuestion && currentQuestion.options.length > 0) {
    questions.push(currentQuestion);
  }
  
  return questions;
}

// Parse all reading practice files
for (const [topicId, filePath] of Object.entries(readingPracticeFiles)) {
  try {
    const questions = parseQuestionsFromFile(filePath, topicId);
    console.log(`${topicId}: ${questions.length} questions`);
    
    // Save to individual files
    const uploadScript = `import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const ${topicId.replace(/-/g, '')}Questions = ${JSON.stringify(questions, null, 2)};

async function upload${topicId.replace(/-/g, '').replace(/ati|teas|7|reading|practice/gi, '').replace(/^\w/, (c) => c.toUpperCase())}() {
  try {
    console.log('Starting to upload ${topicId} questions...');
    await db.insert(questions).values(${topicId.replace(/-/g, '')}Questions);
    console.log(\`Successfully uploaded \${${topicId.replace(/-/g, '')}Questions.length} questions to ${topicId}\`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ${topicId} questions:', error);
    await pool.end();
  }
}

upload${topicId.replace(/-/g, '').replace(/ati|teas|7|reading|practice/gi, '').replace(/^\w/, (c) => c.toUpperCase())}();`;
    
    fs.writeFileSync(`upload-${topicId}.js`, uploadScript);
    
  } catch (error) {
    console.error(`Error processing ${topicId}:`, error);
  }
}

console.log('All reading practice parsing complete!');