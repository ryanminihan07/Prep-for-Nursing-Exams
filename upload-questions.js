// Script to parse and upload TEAS 7 Math practice questions
const fs = require('fs');
const path = require('path');

// Parse a practice test file and extract questions
function parsePracticeFile(filePath, topicId) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const questions = [];
  
  // Split by question patterns and filter out empty lines
  const questionBlocks = content.split(/(?=^[A-Z].*\?$)/m).filter(block => block.trim());
  
  questionBlocks.forEach((block, index) => {
    const lines = block.trim().split('\n').filter(line => line.trim());
    if (lines.length === 0) return;
    
    // Extract question text (first line ending with ?)
    const questionLine = lines.find(line => line.trim().endsWith('?'));
    if (!questionLine) return;
    
    const questionText = questionLine.trim();
    
    // Extract options (A., B., C., D.)
    const options = [];
    const optionPattern = /^[A-D]\.\s*(.+)$/;
    
    lines.forEach(line => {
      const match = line.match(optionPattern);
      if (match) {
        const option = match[0].trim();
        const optionLetter = option.charAt(0);
        const optionText = option.substring(3).trim();
        options.push({
          id: optionLetter.toLowerCase(),
          text: optionText
        });
      }
    });
    
    // Extract answer
    const answerLine = lines.find(line => line.startsWith('ANSWER:'));
    if (!answerLine) return;
    
    const correctAnswer = answerLine.replace('ANSWER:', '').trim().toLowerCase();
    
    // Extract feedback/explanation
    const feedbackIndex = lines.findIndex(line => line.startsWith('FEEDBACK:'));
    let explanation = '';
    if (feedbackIndex !== -1) {
      const feedbackLines = lines.slice(feedbackIndex + 1);
      explanation = feedbackLines.join(' ').replace(/\*+/g, '').trim();
    }
    
    if (questionText && options.length === 4 && correctAnswer && explanation) {
      questions.push({
        topicId,
        questionText,
        options,
        correctAnswer,
        explanation,
        difficulty: 'medium'
      });
    }
  });
  
  return questions;
}

// Main function to process all practice files
async function uploadAllQuestions() {
  const practiceFiles = [
    { file: 'attached_assets/TEAS 7 math practice 1 ^_1751881377517.txt', topicId: 'ati-teas-7-math-practice-1' },
    { file: 'attached_assets/TEAS 7 Math Practice 2^_1751881492709.txt', topicId: 'ati-teas-7-math-practice-2' },
    { file: 'attached_assets/TEAS 7 math practice 3^_1751881499572.txt', topicId: 'ati-teas-7-math-practice-3' },
    { file: 'attached_assets/TEAS 7 MATH practice 4 ^_1751881504616.txt', topicId: 'ati-teas-7-math-practice-4' },
    { file: 'attached_assets/TEAS 7 Math Practice 5^_1751881513781.txt', topicId: 'ati-teas-7-math-practice-5' },
    { file: 'attached_assets/TEAS 7 Math Practice 6^_1751881524345.txt', topicId: 'ati-teas-7-math-practice-6' },
    { file: 'attached_assets/TEAS 7 math practice 7^_1751881534762.txt', topicId: 'ati-teas-7-math-practice-7' },
    { file: 'attached_assets/TEAS 7 Math Practice 8^_1751881548441.txt', topicId: 'ati-teas-7-math-practice-8' },
    { file: 'attached_assets/TEAS 7 Math Practice 9^_1751881561018.txt', topicId: 'ati-teas-7-math-practice-9' },
    { file: 'attached_assets/TEAS 7 Math practice 10^_1751881583714.txt', topicId: 'ati-teas-7-math-practice-10' }
  ];
  
  for (const practiceFile of practiceFiles) {
    console.log(`Processing ${practiceFile.file}...`);
    
    try {
      const questions = parsePracticeFile(practiceFile.file, practiceFile.topicId);
      console.log(`Parsed ${questions.length} questions from ${practiceFile.topicId}`);
      
      // Upload questions via API
      const response = await fetch('http://localhost:5000/api/questions/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ questions })
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log(`✓ Uploaded ${result.count} questions for ${practiceFile.topicId}`);
      } else {
        console.error(`✗ Failed to upload questions for ${practiceFile.topicId}:`, await response.text());
      }
    } catch (error) {
      console.error(`Error processing ${practiceFile.file}:`, error);
    }
  }
}

// Export for use
module.exports = { parsePracticeFile, uploadAllQuestions };

// Run if called directly
if (require.main === module) {
  uploadAllQuestions().catch(console.error);
}