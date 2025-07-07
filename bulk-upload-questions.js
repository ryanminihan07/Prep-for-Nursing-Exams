// Comprehensive upload of questions from all practice files
const moreQuestions = [
  // Practice 1 - Additional questions
  {
    topicId: "ati-teas-7-math-practice-1",
    topicName: "ATI TEAS 7 Math Practice 1",
    category: "Algebra",
    questionText: "A teacher earns $800 per week before deductions. The following taxes are deducted weekly: $80 for federal tax, $50 for state tax, and $70 for Social Security. What is the teacher's total earnings after deductions for 3 weeks?",
    options: [
      { id: "a", text: "$1,920" },
      { id: "b", text: "$1,800" },
      { id: "c", text: "$2,000" },
      { id: "d", text: "$1,680" }
    ],
    correctAnswer: "a",
    explanation: "First, total weekly deductions: 80+50+70=200. Weekly net income: 800−200=600. Total for 3 weeks: 600×3=1,920. Common mistake: Forgetting to subtract deductions or multiplying before deductions are removed.",
    difficulty: "medium",
    orderIndex: 3
  },
  {
    topicId: "ati-teas-7-math-practice-1",
    topicName: "ATI TEAS 7 Math Practice 1",
    category: "Measurement",
    questionText: "A recipe calls for 3.2 cups of sugar. If 1 cup equals approximately 240 mL, how many milliliters of sugar are needed?",
    options: [
      { id: "a", text: "800 mL" },
      { id: "b", text: "768 mL" },
      { id: "c", text: "750 mL" },
      { id: "d", text: "720 mL" }
    ],
    correctAnswer: "b",
    explanation: "Convert cups to milliliters: 3.2×240=768. Common mistake: Using 250 mL instead of 240, leading to 800 mL.",
    difficulty: "easy",
    orderIndex: 4
  },
  {
    topicId: "ati-teas-7-math-practice-1",
    topicName: "ATI TEAS 7 Math Practice 1",
    category: "Geometry",
    questionText: "A right triangle has one leg measuring 12 cm and a hypotenuse of 20 cm. What is the length of the other leg?",
    options: [
      { id: "a", text: "14 cm" },
      { id: "b", text: "16 cm" },
      { id: "c", text: "18 cm" },
      { id: "d", text: "15 cm" }
    ],
    correctAnswer: "b",
    explanation: "Apply the Pythagorean theorem: a²+b²=c². 12²+b²=20². 144+b²=400. b²=256. b=16. Common mistake: Swapping the hypotenuse and leg values, leading to incorrect calculations.",
    difficulty: "medium",
    orderIndex: 5
  },
  
  // Practice 2 - Additional questions
  {
    topicId: "ati-teas-7-math-practice-2",
    topicName: "ATI TEAS 7 Math Practice 2",
    category: "Numbers and Operations",
    questionText: "Which of the following is 5/6 divided by 2/3?",
    options: [
      { id: "a", text: "15/12" },
      { id: "b", text: "5/4" },
      { id: "c", text: "10/9" },
      { id: "d", text: "2/5" }
    ],
    correctAnswer: "b",
    explanation: "When dividing fractions, we multiply the first fraction by the reciprocal of the second fraction: (5/6) ÷ (2/3) = (5/6) × (3/2) = (5×3) / (6×2) = 15/12 = 5/4.",
    difficulty: "medium",
    orderIndex: 3
  },
  {
    topicId: "ati-teas-7-math-practice-2",
    topicName: "ATI TEAS 7 Math Practice 2",
    category: "Numbers and Operations",
    questionText: "Which of the following options correctly orders the numbers below from least to greatest? -214.52, 195.47, -312.48, -189.34",
    options: [
      { id: "a", text: "-312.48, -214.52, -189.34, 195.47" },
      { id: "b", text: "-189.34, -214.52, -312.48, 195.47" },
      { id: "c", text: "-312.48, -189.34, -214.52, 195.47" },
      { id: "d", text: "-214.52, -312.48, -189.34, 195.47" }
    ],
    correctAnswer: "a",
    explanation: "Ordering from smallest to largest: -312.48, -214.52, -189.34, 195.47.",
    difficulty: "easy",
    orderIndex: 4
  },
  {
    topicId: "ati-teas-7-math-practice-2",
    topicName: "ATI TEAS 7 Math Practice 2",
    category: "Algebra",
    questionText: "A furniture rental company charges a $50 initial fee plus $7 per chair (c) and $4 per table (t). Which equation represents the total cost (T)?",
    options: [
      { id: "a", text: "7t + 4c + 50 = T" },
      { id: "b", text: "7c + 4t + 50 = T" },
      { id: "c", text: "7c + 4t - 50 = T" },
      { id: "d", text: "7t + 4c - 50 = T" }
    ],
    correctAnswer: "b",
    explanation: "The total cost consists of the initial fee ($50), $7 per chair (c), and $4 per table (t): T = 7c + 4t + 50.",
    difficulty: "medium",
    orderIndex: 5
  },

  // Practice 3 - Additional questions
  {
    topicId: "ati-teas-7-math-practice-3",
    topicName: "ATI TEAS 7 Math Practice 3",
    category: "Geometry",
    questionText: "A circle has a circumference of 10π inches. What is the area of the circle in terms of π?",
    options: [
      { id: "a", text: "100π in²" },
      { id: "b", text: "25π in²" },
      { id: "c", text: "10π in²" },
      { id: "d", text: "50π in²" }
    ],
    correctAnswer: "b",
    explanation: "First, find the radius using the circumference formula C=2πr. 10π=2πr, so r=5. Then, use the area formula A=πr² to get A=π(5²)=25π.",
    difficulty: "hard",
    orderIndex: 2
  },
  {
    topicId: "ati-teas-7-math-practice-3",
    topicName: "ATI TEAS 7 Math Practice 3",
    category: "Measurement",
    questionText: "A water container holds 8,000 mL. How many liters can it hold?",
    options: [
      { id: "a", text: "800 L" },
      { id: "b", text: "80 L" },
      { id: "c", text: "8 L" },
      { id: "d", text: "0.8 L" }
    ],
    correctAnswer: "c",
    explanation: "To convert milliliters to liters, divide by 1,000 since 1 liter = 1,000 mL. 8,000 ÷ 1,000 = 8 L.",
    difficulty: "easy",
    orderIndex: 3
  },

  // Practice 4 - Questions
  {
    topicId: "ati-teas-7-math-practice-4",
    topicName: "ATI TEAS 7 Math Practice 4",
    category: "Numbers and Operations",
    questionText: "A customer at a restaurant receives a bill of $54.20 and wants to leave an 18% tip. What is the estimated gratuity?",
    options: [
      { id: "a", text: "$9.80" },
      { id: "b", text: "$10.00" },
      { id: "c", text: "$8.00" },
      { id: "d", text: "$9.00" }
    ],
    correctAnswer: "a",
    explanation: "The tip is 18% of the bill, so we calculate: 54.20×0.18=9.756, which rounds to approximately $9.80.",
    difficulty: "easy",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-4",
    topicName: "ATI TEAS 7 Math Practice 4",
    category: "Geometry",
    questionText: "A circle has a diameter of 20 inches. What is the circumference of the circle in terms of π?",
    options: [
      { id: "a", text: "20π inches" },
      { id: "b", text: "10π inches" },
      { id: "c", text: "40π inches" },
      { id: "d", text: "30π inches" }
    ],
    correctAnswer: "a",
    explanation: "The formula for circumference is C=πd. Substituting d=20, we get 20π inches.",
    difficulty: "easy",
    orderIndex: 2
  },
  {
    topicId: "ati-teas-7-math-practice-4",
    topicName: "ATI TEAS 7 Math Practice 4",
    category: "Algebra",
    questionText: "Solve for x: 3(x+4) = 2x+12",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "4" },
      { id: "c", text: "0" },
      { id: "d", text: "2" }
    ],
    correctAnswer: "c",
    explanation: "Expanding the equation: 3x+12=2x+12. Subtract 2x from both sides: x+12=12. Subtract 12 from both sides: x=0.",
    difficulty: "medium",
    orderIndex: 3
  },

  // Practice 5 - Questions
  {
    topicId: "ati-teas-7-math-practice-5",
    topicName: "ATI TEAS 7 Math Practice 5",
    category: "Measurement",
    questionText: "A tank holds 4.2 liters of juice. How many milliliters does it contain?",
    options: [
      { id: "a", text: "420 mL" },
      { id: "b", text: "4,200 mL" },
      { id: "c", text: "42,000 mL" },
      { id: "d", text: "420,000 mL" }
    ],
    correctAnswer: "b",
    explanation: "To convert liters to milliliters, use 1 L = 1,000 mL. 4.2L×1,000=4,200 mL.",
    difficulty: "easy",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-5",
    topicName: "ATI TEAS 7 Math Practice 5",
    category: "Numbers and Operations",
    questionText: "Eight classmates order a large sandwich. Three of them eat 3/8 of it together. The rest share the remaining sandwich equally. What fraction of the sandwich does each of the other five classmates receive?",
    options: [
      { id: "a", text: "1/10" },
      { id: "b", text: "5/8" },
      { id: "c", text: "1/8" },
      { id: "d", text: "1/5" }
    ],
    correctAnswer: "c",
    explanation: "Total sandwich = 1. Portion eaten by three classmates: 3/8. Remaining sandwich: 1−3/8=5/8. The remaining five classmates divide 5/8 equally: (5/8)÷5=5/40=1/8.",
    difficulty: "hard",
    orderIndex: 2
  }
];

// Function to upload questions
async function uploadMoreQuestions() {
  try {
    const response = await fetch('http://localhost:5000/api/questions/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ questions: moreQuestions })
    });

    if (response.ok) {
      const result = await response.json();
      console.log('✓ Successfully uploaded additional questions:', result);
    } else {
      const error = await response.text();
      console.error('✗ Failed to upload questions:', error);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the upload
uploadMoreQuestions();