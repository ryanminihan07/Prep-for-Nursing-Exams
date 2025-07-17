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
  let currentExplanation = null;
  let questionNumber = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Handle different question formats
    // Match question pattern like "1. " or "2. " etc
    const questionMatch = line.match(/^(\d+)\.\s*(.+)/);
    if (questionMatch) {
      // Save previous question if exists
      if (currentQuestion && currentOptions.length > 0 && currentAnswer !== null) {
        questions.push({
          question: currentQuestion,
          options: currentOptions,
          correct: currentAnswer,
          explanation: currentExplanation || "No explanation provided."
        });
      }
      
      // Start new question
      questionNumber = parseInt(questionMatch[1]);
      currentQuestion = questionMatch[2];
      currentOptions = [];
      currentAnswer = null;
      currentExplanation = null;
      continue;
    }
    
    // For Practice 2, questions start directly without numbering
    if (practiceId === 'hesi-a2-mathematics-practice-2') {
      // Check if this is a new question by looking for a pattern ending with a question mark
      if (line.endsWith('?') && !line.match(/^[A-D]\./) && !line.match(/^ANSWER:/) && !line.match(/^EXPLANATION:/)) {
        // Save previous question if exists
        if (currentQuestion && currentOptions.length > 0 && currentAnswer !== null) {
          questions.push({
            question: currentQuestion,
            options: currentOptions,
            correct: currentAnswer,
            explanation: currentExplanation || "No explanation provided."
          });
        }
        
        // Start new question
        currentQuestion = line;
        currentOptions = [];
        currentAnswer = null;
        currentExplanation = null;
        continue;
      }
    }
    
    // Match option pattern like "A. " or "B. " etc
    const optionMatch = line.match(/^([A-D])\.\s*(.+)/);
    if (optionMatch && currentQuestion) {
      currentOptions.push(optionMatch[2]);
      continue;
    }
    
    // Match answer pattern like "ANSWER: B"
    const answerMatch = line.match(/^ANSWER:\s*([A-D]|\d+)/);
    if (answerMatch && currentQuestion) {
      const answerValue = answerMatch[1];
      if (answerValue.match(/[A-D]/)) {
        currentAnswer = answerValue.charCodeAt(0) - 65; // Convert A,B,C,D to 0,1,2,3
      } else {
        // For numeric answers, we'll need to handle differently
        currentAnswer = parseInt(answerValue);
      }
      continue;
    }
    
    // Match explanation pattern like "EXPLANATION: "
    const explanationMatch = line.match(/^EXPLANATION:\s*(.+)/);
    if (explanationMatch && currentQuestion) {
      currentExplanation = explanationMatch[1];
      continue;
    }
    
    // Continue building explanation if we're in explanation mode
    if (currentExplanation && line && !line.match(/^\d+\./) && !line.match(/^[A-D]\./) && !line.match(/^ANSWER:/) && !line.match(/^EXPLANATION:/)) {
      currentExplanation += ' ' + line;
    }
  }
  
  // Don't forget the last question
  if (currentQuestion && currentOptions.length > 0 && currentAnswer !== null) {
    questions.push({
      question: currentQuestion,
      options: currentOptions,
      correct: currentAnswer,
      explanation: currentExplanation || "No explanation provided."
    });
  }
  
  return questions;
}

async function uploadHESIMathPractices() {
  try {
    const practices = [
      {
        file: 'attached_assets/Hesi Math Practice 1 (1)_1752789375579.txt',
        id: 'hesi-a2-mathematics-practice-1',
        name: 'HESI A2 Mathematics Practice 1'
      },
      {
        file: 'attached_assets/Hesi Math Practice 2_1752789355090.txt',
        id: 'hesi-a2-mathematics-practice-2',
        name: 'HESI A2 Mathematics Practice 2'
      },
      {
        file: 'attached_assets/Hesi Math Practice 3_1752789350335.txt',
        id: 'hesi-a2-mathematics-practice-3',
        name: 'HESI A2 Mathematics Practice 3'
      },
      {
        file: 'attached_assets/Hesi Math Practice 4_1752789346892.txt',
        id: 'hesi-a2-mathematics-practice-4',
        name: 'HESI A2 Mathematics Practice 4'
      },
      {
        file: 'attached_assets/Hesi Math Practice 5_1752789342611.txt',
        id: 'hesi-a2-mathematics-practice-5',
        name: 'HESI A2 Mathematics Practice 5'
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
            'HESI A2 Mathematics',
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

uploadHESIMathPractices();