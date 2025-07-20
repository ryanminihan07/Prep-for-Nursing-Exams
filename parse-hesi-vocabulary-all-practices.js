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
    
    // Skip empty lines and BOM
    if (!line || line === '﻿') continue;
    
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
    
    // Match option pattern like "A. " or "B. " etc
    const optionMatch = line.match(/^([A-D])\.\s*(.+)/);
    if (optionMatch && currentQuestion) {
      currentOptions.push(optionMatch[2]);
      continue;
    }
    
    // Match answer pattern like "ANSWER: B"
    const answerMatch = line.match(/^ANSWER:\s*([A-D])/);
    if (answerMatch && currentQuestion) {
      const answerValue = answerMatch[1];
      currentAnswer = answerValue.charCodeAt(0) - 65; // Convert A,B,C,D to 0,1,2,3
      continue;
    }
    
    // Match feedback/explanation pattern
    const feedbackMatch = line.match(/^(?:FEEDBACK|EXPLANATION):\s*(.+)/);
    if (feedbackMatch && currentQuestion) {
      currentExplanation = feedbackMatch[1];
      continue;
    }
    
    // Continue building explanation if we're in explanation mode
    if (currentExplanation && line && !line.match(/^\d+\./) && !line.match(/^[A-D]\./) && !line.match(/^ANSWER:/) && !line.match(/^(?:FEEDBACK|EXPLANATION):/)) {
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

async function uploadQuestions(questions, topicId, topicName) {
  // Delete existing questions for this topic
  await sql`DELETE FROM questions WHERE topic_id = ${topicId}`;
  
  for (const q of questions) {
    await sql`
      INSERT INTO questions (
        topic_id, 
        topic_name, 
        question_text, 
        options, 
        correct_answer, 
        explanation,
        category,
        difficulty
      ) VALUES (
        ${topicId}, 
        ${topicName}, 
        ${q.question}, 
        ${JSON.stringify(q.options)}, 
        ${q.correct.toString()}, 
        ${q.explanation},
        'HESI A2 Vocabulary',
        'Medium'
      )
    `;
  }
}

async function main() {
  try {
    const practices = [
      {
        file: 'attached_assets/Vocabulary Practice 1_1753047571360.txt',
        id: 'hesi-a2-vocabulary-practice-1',
        name: 'HESI A2 Vocabulary Practice 1'
      },
      {
        file: 'attached_assets/Vocabulary Practice 2_1753047576218.txt',
        id: 'hesi-a2-vocabulary-practice-2',
        name: 'HESI A2 Vocabulary Practice 2'
      },
      {
        file: 'attached_assets/Vocabulary Practice 3_1753047580756.txt',
        id: 'hesi-a2-vocabulary-practice-3',
        name: 'HESI A2 Vocabulary Practice 3'
      },
      {
        file: 'attached_assets/Vocabulary Practice 4_1753047584499.txt',
        id: 'hesi-a2-vocabulary-practice-4',
        name: 'HESI A2 Vocabulary Practice 4'
      }
    ];

    for (const practice of practices) {
      console.log(`Processing ${practice.name}...`);
      const questions = parseQuestionsFromFile(practice.file, practice.id, practice.name);
      console.log(`Found ${questions.length} questions in ${practice.name}`);
      await uploadQuestions(questions, practice.id, practice.name);
      console.log(`Successfully uploaded ${questions.length} questions for ${practice.name}`);
    }

    console.log('All HESI A2 Vocabulary practices uploaded successfully!');
  } catch (error) {
    console.error('Error uploading questions:', error);
  }
}

main();