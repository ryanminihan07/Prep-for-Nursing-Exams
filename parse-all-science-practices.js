import fs from 'fs';
import path from 'path';

// Science Practice file mappings
const sciencePracticeFiles = {
  'ati-teas-7-science-practice-4': 'attached_assets/Science Practice 4.docx_1752682321692.txt',
  'ati-teas-7-science-practice-5': 'attached_assets/Science Practice 5.docx_1752682347282.txt',
  'ati-teas-7-science-practice-6': 'attached_assets/Science Practice 6.docx_1752682379474.txt',
  'ati-teas-7-science-practice-7': 'attached_assets/Science Practice 7_1752682408772.txt',
  'ati-teas-7-science-practice-8': 'attached_assets/Science Practice 8_1752682443093.txt',
  'ati-teas-7-science-practice-9': 'attached_assets/Science Practice 9_1752682484606.txt'
};

function parseQuestionsFromFile(filePath, topicId) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  const questions = [];
  let currentQuestion = null;
  let questionNumber = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Match question numbers (various formats)
    const questionMatch = line.match(/^(\d+)\.\s*(.+)/) || line.match(/^\s*(\d+)\.\s*(.+)/);
    
    if (questionMatch) {
      // Save previous question if exists
      if (currentQuestion) {
        questions.push(currentQuestion);
      }
      
      questionNumber = parseInt(questionMatch[1]);
      const questionText = questionMatch[2];
      
      currentQuestion = {
        topicId,
        topicName: topicId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        category: 'science',
        difficulty: 'medium',
        questionText,
        options: [],
        correctAnswer: '',
        explanation: '',
        orderIndex: questionNumber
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
  if (currentQuestion) {
    questions.push(currentQuestion);
  }
  
  return questions;
}

// Parse all science practice files
for (const [topicId, filePath] of Object.entries(sciencePracticeFiles)) {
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

async function upload${topicId.replace(/-/g, '').replace(/ati|teas|7|science|practice/gi, '').replace(/^\w/, (c) => c.toUpperCase())}() {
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

upload${topicId.replace(/-/g, '').replace(/ati|teas|7|science|practice/gi, '').replace(/^\w/, (c) => c.toUpperCase())}();`;
    
    fs.writeFileSync(`upload-${topicId}.js`, uploadScript);
    
  } catch (error) {
    console.error(`Error processing ${topicId}:`, error);
  }
}

console.log('All science practice parsing complete!');