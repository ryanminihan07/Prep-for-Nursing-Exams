import { neon } from '@neondatabase/serverless';
import { readFileSync } from 'fs';

const sql = neon(process.env.DATABASE_URL);

function parseQuestionsFromFile(filePath, practiceId, practiceName) {
  const content = readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const questions = [];
  let currentQuestion = null;
  let currentOptions = [];
  let currentAnswer = null;
  let currentFeedback = null;
  let questionNumber = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Match question pattern like "1. " or "2. " etc
    const questionMatch = line.match(/^(\d+)\.\s*(.+)/);
    if (questionMatch) {
      // Save previous question if exists
      if (currentQuestion && currentOptions.length > 0 && currentAnswer !== null) {
        questions.push({
          question: currentQuestion,
          options: currentOptions,
          correct: currentAnswer,
          explanation: currentFeedback || "No explanation provided."
        });
      }
      
      // Start new question
      questionNumber = parseInt(questionMatch[1]);
      currentQuestion = questionMatch[2];
      currentOptions = [];
      currentAnswer = null;
      currentFeedback = null;
      continue;
    }
    
    // Match option pattern like "A. " or "B. " etc
    const optionMatch = line.match(/^([A-D])\.\s*(.+)/);
    if (optionMatch && currentQuestion) {
      currentOptions.push(optionMatch[2]);
      continue;
    }
    
    // Match answer pattern like "ANSWER: B"
    const answerMatch = line.match(/^ANSWER:\s*([A-D])/);
    if (answerMatch && currentQuestion) {
      currentAnswer = answerMatch[1].charCodeAt(0) - 65; // Convert A,B,C,D to 0,1,2,3
      continue;
    }
    
    // Match feedback pattern like "FEEDBACK: "
    const feedbackMatch = line.match(/^FEEDBACK:\s*(.+)/);
    if (feedbackMatch && currentQuestion) {
      currentFeedback = feedbackMatch[1];
      continue;
    }
    
    // Continue building feedback if we're in feedback mode
    if (currentFeedback && line && !line.match(/^\d+\./) && !line.match(/^[A-D]\./) && !line.match(/^ANSWER:/) && !line.match(/^FEEDBACK:/)) {
      currentFeedback += ' ' + line;
    }
  }
  
  // Don't forget the last question
  if (currentQuestion && currentOptions.length > 0 && currentAnswer !== null) {
    questions.push({
      question: currentQuestion,
      options: currentOptions,
      correct: currentAnswer,
      explanation: currentFeedback || "No explanation provided."
    });
  }
  
  return questions;
}

async function uploadAllHESIBiologyPractices() {
  try {
    const practices = [
      {
        file: 'attached_assets/HESI Biology Practice 1 (1)_1752731825000.txt',
        id: 'hesi-a2-biology-practice-1',
        name: 'HESI A2 Biology Practice 1'
      },
      {
        file: 'attached_assets/HESI Biology Practice 2_1752731829520.txt',
        id: 'hesi-a2-biology-practice-2',
        name: 'HESI A2 Biology Practice 2'
      },
      {
        file: 'attached_assets/HESI Biology Practice 3_1752731896772.txt',
        id: 'hesi-a2-biology-practice-3',
        name: 'HESI A2 Biology Practice 3'
      },
      {
        file: 'attached_assets/HESI Biology Practice 4.docx_1752731917615.txt',
        id: 'hesi-a2-biology-practice-4',
        name: 'HESI A2 Biology Practice 4'
      }
    ];

    for (const practice of practices) {
      console.log(`Processing ${practice.name}...`);
      
      // Delete existing questions
      await sql`DELETE FROM questions WHERE topic_id = ${practice.id}`;
      
      // Parse questions from file
      const questions = parseQuestionsFromFile(practice.file, practice.id, practice.name);
      console.log(`Found ${questions.length} questions in ${practice.name}`);
      
      // Insert questions
      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        await sql`
          INSERT INTO questions (topic_id, topic_name, category, question_text, options, correct_answer, explanation, difficulty, order_index)
          VALUES (
            ${practice.id},
            ${practice.name},
            'HESI A2 Biology',
            ${q.question},
            ${JSON.stringify(q.options)},
            ${q.correct},
            ${q.explanation},
            'medium',
            ${i}
          )
        `;
      }
      
      console.log(`Successfully uploaded ${questions.length} questions for ${practice.name}`);
    }
    
  } catch (error) {
    console.error('Error uploading questions:', error);
  }
}

uploadAllHESIBiologyPractices();