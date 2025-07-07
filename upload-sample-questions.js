// Manual upload of sample questions for testing
const sampleQuestions = [
  {
    topicId: "ati-teas-7-math-practice-1",
    topicName: "ATI TEAS 7 Math Practice 1",
    category: "Numbers and Operations",
    questionText: "A customer at a café receives a bill for $36.80. They decide to leave a 15% tip. Which of the following is the estimated gratuity?",
    options: [
      { id: "a", text: "$5.00" },
      { id: "b", text: "$4.25" },
      { id: "c", text: "$6.00" },
      { id: "d", text: "$5.50" }
    ],
    correctAnswer: "d",
    explanation: "To determine the tip, we calculate 15% of $36.80: 0.15×36.80=5.52. The closest estimate in the answer choices is $5.50. Common mistake: Some may mistakenly calculate 10% ($3.68) and double it to get 20% ($7.36), leading to an incorrect estimate.",
    difficulty: "easy",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-1",
    topicName: "ATI TEAS 7 Math Practice 1",
    category: "Numbers and Operations",
    questionText: "A clothing store applies a 20% discount on a jacket priced at $85. What is the sale price of the jacket?",
    options: [
      { id: "a", text: "$65" },
      { id: "b", text: "$70" },
      { id: "c", text: "$68" },
      { id: "d", text: "$72" }
    ],
    correctAnswer: "c",
    explanation: "First, calculate 20% of $85: 0.20×85=17. Subtract the discount from the original price: 85−17=68. Common mistake: Some might subtract incorrectly or miscalculate 20% as $16 or $18.",
    difficulty: "easy",
    orderIndex: 2
  },
  {
    topicId: "ati-teas-7-math-practice-2",
    topicName: "ATI TEAS 7 Math Practice 2",
    category: "Geometry",
    questionText: "The hypotenuse (side C) of a triangle is 25 inches long. Which of the following pairs of measurements could be the correct lengths of the other two sides of the triangle? (Note: A² + B² = C²)",
    options: [
      { id: "a", text: "7 inches, 24 inches" },
      { id: "b", text: "9 inches, 12 inches" },
      { id: "c", text: "10 inches, 15 inches" },
      { id: "d", text: "8 inches, 20 inches" }
    ],
    correctAnswer: "a",
    explanation: "Using the Pythagorean theorem (A² + B² = C²), we check which pair satisfies the equation when C = 25 inches. The correct combination is A = 7 inches and B = 24 inches because: 7² + 24² = 49 + 576 = 625 = 25².",
    difficulty: "medium",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-2",
    topicName: "ATI TEAS 7 Math Practice 2",
    category: "Geometry",
    questionText: "What is the area of a square that measures 4.2m on each side?",
    options: [
      { id: "a", text: "8.4m²" },
      { id: "b", text: "16.8m²" },
      { id: "c", text: "17.64m²" },
      { id: "d", text: "12.5m²" }
    ],
    correctAnswer: "c",
    explanation: "The area of a square is found using the formula: Area = side × side = 4.2 × 4.2 = 17.64m².",
    difficulty: "easy",
    orderIndex: 2
  },
  {
    topicId: "ati-teas-7-math-practice-3",
    topicName: "ATI TEAS 7 Math Practice 3",
    category: "Statistics",
    questionText: "A scatter plot displays the relationship between the number of hours a student spends studying and their exam scores. What type of correlation is most likely shown?",
    options: [
      { id: "a", text: "Positive" },
      { id: "b", text: "Negative" },
      { id: "c", text: "No correlation" },
      { id: "d", text: "Both positive and negative" }
    ],
    correctAnswer: "a",
    explanation: "A positive correlation means that as one variable increases, the other also increases. In this case, more study hours generally lead to higher exam scores.",
    difficulty: "medium",
    orderIndex: 1
  }
];

// Function to upload questions via curl
async function uploadQuestions() {
  try {
    const response = await fetch('http://localhost:5000/api/questions/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer dummy-admin-token' // For testing
      },
      body: JSON.stringify({ questions: sampleQuestions })
    });

    if (response.ok) {
      const result = await response.json();
      console.log('✓ Successfully uploaded questions:', result);
    } else {
      const error = await response.text();
      console.error('✗ Failed to upload questions:', error);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the upload
uploadQuestions();