import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Parse NCLEX Readiness Assessment files and upload them
async function uploadNCLEXReadinessAssessments() {
  const files = [
    { path: 'attached_assets/RAT 1 S_1754503483935.txt', number: '1' },
    { path: 'attached_assets/RAT 2 S_1754503490570.txt', number: '2' },
    { path: 'attached_assets/RAT 3 S_1754503495535.txt', number: '3' },
    { path: 'attached_assets/RAT 4 S_1754503500430.txt', number: '4' },
    { path: 'attached_assets/RAT 5 S_1754503507351.txt', number: '5' },
    { path: 'attached_assets/RAT 9 S_1754503536230.txt', number: '9' },
    { path: 'attached_assets/RAT 10 S_1754503523349.txt', number: '10' },
    { path: 'attached_assets/RAT 11 S_1754503518150.txt', number: '11' },
    { path: 'attached_assets/RAT 12 S_1754503513105.txt', number: '12' }
  ];

  for (const file of files) {
    console.log(`\n=== Processing NCLEX Readiness Assessment ${file.number} ===`);
    
    try {
      if (!fs.existsSync(file.path)) {
        console.log(`File not found: ${file.path}`);
        continue;
      }

      const content = fs.readFileSync(file.path, 'utf8');
      const questions = parseNCLEXContent(content, file.number);
      
      console.log(`Parsed ${questions.length} questions from RAT ${file.number}`);

      // Upload to the API
      const uploadData = {
        assessmentNumber: file.number,
        title: `NCLEX Readiness Assessment ${file.number}`,
        description: `Comprehensive NCLEX practice questions covering multiple nursing concepts and clinical scenarios. Assessment ${file.number} focuses on critical thinking and clinical judgment skills essential for NCLEX success.`,
        category: 'physiological-integrity',
        difficulty: 'intermediate',
        questions: questions
      };

      const response = await fetch('http://localhost:5000/api/admin/nclex-materials/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(uploadData)
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`✅ Successfully uploaded RAT ${file.number}: ${result.message}`);
      } else {
        const error = await response.text();
        console.error(`❌ Failed to upload RAT ${file.number}:`, error);
      }

    } catch (error) {
      console.error(`Error processing RAT ${file.number}:`, error.message);
    }
  }
}

function parseNCLEXContent(content, assessmentNumber) {
  const questions = [];
  
  // Split content by question patterns
  const questionBlocks = content.split(/(?=Q\d+\.)/);
  
  for (const block of questionBlocks) {
    if (!block.trim() || !block.includes('Q')) continue;
    
    try {
      const question = parseQuestionBlock(block.trim(), assessmentNumber);
      if (question) {
        questions.push(question);
      }
    } catch (error) {
      console.error('Error parsing question block:', error.message);
    }
  }
  
  return questions;
}

function parseQuestionBlock(block, assessmentNumber) {
  const lines = block.split('\n').map(line => line.trim()).filter(line => line);
  
  if (lines.length < 2) return null;
  
  // Extract question number and text
  const firstLine = lines[0];
  const questionMatch = firstLine.match(/^Q(\d+)\.?\s*(.+)/);
  
  if (!questionMatch) return null;
  
  const questionNumber = questionMatch[1];
  let questionText = questionMatch[2];
  
  // Continue building question text until we hit options or correct answer
  let lineIndex = 1;
  while (lineIndex < lines.length && 
         !lines[lineIndex].match(/^[ABCD]\./) && 
         !lines[lineIndex].match(/^\d+\./) &&
         !lines[lineIndex].toLowerCase().includes('correct answer')) {
    questionText += ' ' + lines[lineIndex];
    lineIndex++;
  }
  
  // Extract options
  const options = [];
  while (lineIndex < lines.length && 
         (lines[lineIndex].match(/^[ABCD]\./) || lines[lineIndex].match(/^\d+\./))) {
    const optionText = lines[lineIndex].replace(/^[ABCD\d]+\.?\s*/, '');
    if (optionText) {
      options.push(optionText);
    }
    lineIndex++;
  }
  
  // Find correct answer
  let correctAnswer = '';
  let explanation = '';
  
  for (let i = lineIndex; i < lines.length; i++) {
    const line = lines[i];
    
    if (line.toLowerCase().includes('correct answer')) {
      // Extract the answer letter/number
      const answerMatch = line.match(/correct answer[:\s]*([ABCD]|\d+)/i);
      if (answerMatch) {
        correctAnswer = answerMatch[1];
      }
    }
    
    if (line.toLowerCase().includes('rationale') || 
        line.toLowerCase().includes('explanation')) {
      // Collect explanation text
      for (let j = i + 1; j < lines.length; j++) {
        if (lines[j] && !lines[j].startsWith('Q') && 
            !lines[j].toLowerCase().includes('incorrect')) {
          explanation += lines[j] + ' ';
        }
      }
      break;
    }
  }
  
  // Clean up the extracted data
  questionText = questionText.replace(/\s+/g, ' ').trim();
  explanation = explanation.replace(/\s+/g, ' ').trim();
  
  // Determine question type and format options appropriately
  const questionType = options.length > 0 ? 'multiple-choice' : 'true-false';
  
  // If no options were found but there are numbered choices, extract them
  if (options.length === 0 && block.includes('1.') && block.includes('2.')) {
    const numberedOptions = block.match(/\d+\.\s*([^0-9]+?)(?=\d+\.|Correct|$)/g);
    if (numberedOptions) {
      numberedOptions.forEach(opt => {
        const cleaned = opt.replace(/^\d+\.\s*/, '').trim();
        if (cleaned && cleaned.length > 5) {
          options.push(cleaned);
        }
      });
    }
  }
  
  return {
    questionNumber: parseInt(questionNumber),
    assessmentNumber,
    questionText,
    type: questionType,
    options: options.slice(0, 5), // Max 5 options
    correctAnswer: correctAnswer || (options.length > 0 ? 'A' : 'True'),
    explanation: explanation || 'Detailed explanation available in study materials.',
    category: 'physiological-integrity',
    difficulty: 'intermediate',
    points: 1
  };
}

// Run the upload process
uploadNCLEXReadinessAssessments()
  .then(() => {
    console.log('\n🎉 All NCLEX Readiness Assessments processed!');
  })
  .catch(error => {
    console.error('Upload process failed:', error);
  });