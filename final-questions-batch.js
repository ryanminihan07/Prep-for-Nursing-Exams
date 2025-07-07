// Final batch of questions for comprehensive testing
const finalQuestions = [
  // Practice 6 - Proportions and percentages
  {
    topicId: "ati-teas-7-math-practice-6",
    topicName: "ATI TEAS 7 Math Practice 6",
    category: "Numbers and Operations",
    questionText: "What is 42% of 315?",
    options: [
      { id: "a", text: "132.3" },
      { id: "b", text: "155.6" },
      { id: "c", text: "105.8" },
      { id: "d", text: "176.4" }
    ],
    correctAnswer: "a",
    explanation: "0.42×315=132.3",
    difficulty: "easy",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-6",
    topicName: "ATI TEAS 7 Math Practice 6",
    category: "Statistics",
    questionText: "What is the median of this number set? -4, 7, 0, 2, -1",
    options: [
      { id: "a", text: "-1" },
      { id: "b", text: "0" },
      { id: "c", text: "2" },
      { id: "d", text: "7" }
    ],
    correctAnswer: "b",
    explanation: "Sorted set: -4, -1, 0, 2, 7. The middle value is 0.",
    difficulty: "medium",
    orderIndex: 2
  },

  // Practice 7 - Complex problems
  {
    topicId: "ati-teas-7-math-practice-7",
    topicName: "ATI TEAS 7 Math Practice 7",
    category: "Numbers and Operations",
    questionText: "A bakery uses 5/8 cup of sugar for every 2 1/4 cups of flour. If the baker uses 4 1/2 cups of flour, how much sugar is needed?",
    options: [
      { id: "a", text: "1 1/4 cups" },
      { id: "b", text: "1 1/2 cups" },
      { id: "c", text: "1 3/8 cups" },
      { id: "d", text: "1 5/8 cups" }
    ],
    correctAnswer: "c",
    explanation: "Set up a proportion: (5/8 cup sugar) ÷ (2 1/4 cups flour) = x ÷ (4 1/2 cups flour). Solving for x, we find that the amount of sugar needed is 1 3/8 cups.",
    difficulty: "hard",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-7",
    topicName: "ATI TEAS 7 Math Practice 7",
    category: "Probability",
    questionText: "A bag contains 4 red, 7 blue, and 5 yellow marbles. What is the probability of drawing a blue marble?",
    options: [
      { id: "a", text: "7/16" },
      { id: "b", text: "7/18" },
      { id: "c", text: "4/16" },
      { id: "d", text: "5/16" }
    ],
    correctAnswer: "b",
    explanation: "Total marbles = 4+7+5=18. Probability of blue = 7/18.",
    difficulty: "medium",
    orderIndex: 2
  },

  // Practice 8 - Application problems
  {
    topicId: "ati-teas-7-math-practice-8",
    topicName: "ATI TEAS 7 Math Practice 8",
    category: "Numbers and Operations",
    questionText: "A bakery uses 3/4 cup of sugar for every 2 1/2 cups of flour in a cake recipe. If the baker wants to use 5 cups of flour, how much sugar will be needed?",
    options: [
      { id: "a", text: "1 1/2 cups" },
      { id: "b", text: "2 cups" },
      { id: "c", text: "1 3/4 cups" },
      { id: "d", text: "1 1/4 cups" }
    ],
    correctAnswer: "a",
    explanation: "This is a proportional problem. Converting 2 1/2 into an improper fraction (5/2), we set up the proportion: (3/4) ÷ (5/2) = x/5. Cross-multiplying gives x=1.5 or 1 1/2 cups of sugar.",
    difficulty: "hard",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-8",
    topicName: "ATI TEAS 7 Math Practice 8",
    category: "Geometry",
    questionText: "A cylindrical water tank has a radius of 4 meters and a height of 10 meters. What is its volume? (Use π ≈ 3.14)",
    options: [
      { id: "a", text: "125.6 m³" },
      { id: "b", text: "502.4 m³" },
      { id: "c", text: "314 m³" },
      { id: "d", text: "452.2 m³" }
    ],
    correctAnswer: "b",
    explanation: "The volume of a cylinder is given by the formula: V=πr²h. Substituting r=4 and h=10: V=3.14×(4²)×10=502.4 m³",
    difficulty: "medium",
    orderIndex: 2
  },

  // Practice 9 - Advanced concepts
  {
    topicId: "ati-teas-7-math-practice-9",
    topicName: "ATI TEAS 7 Math Practice 9",
    category: "Geometry",
    questionText: "A cone has a radius of 5 cm and a height of 12 cm. What is its volume?",
    options: [
      { id: "a", text: "100π cm³" },
      { id: "b", text: "300π cm³" },
      { id: "c", text: "100π cm³" },
      { id: "d", text: "120π cm³" }
    ],
    correctAnswer: "a",
    explanation: "The volume of a cone is calculated using the formula: V=(1/3)πr²h. Substituting the given values: V=(1/3)π(5²)(12)=(1/3)π(25×12)=(1/3)π(300)=100π cm³",
    difficulty: "hard",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-9",
    topicName: "ATI TEAS 7 Math Practice 9",
    category: "Numbers and Operations",
    questionText: "A retailer marks up an item by 35% before selling it. If the original cost is $80, what is the selling price?",
    options: [
      { id: "a", text: "$108" },
      { id: "b", text: "$115" },
      { id: "c", text: "$100" },
      { id: "d", text: "$120" }
    ],
    correctAnswer: "a",
    explanation: "To calculate the selling price: Markup = 80×0.35=28. Selling Price = 80+28=108. Thus, the correct answer is $108.",
    difficulty: "medium",
    orderIndex: 2
  },

  // Practice 10 - Final comprehensive review
  {
    topicId: "ati-teas-7-math-practice-10",
    topicName: "ATI TEAS 7 Math Practice 10",
    category: "Numbers and Operations",
    questionText: "A store is offering a 25% discount on a jacket that originally costs $80. What is the final price after the discount?",
    options: [
      { id: "a", text: "$55" },
      { id: "b", text: "$60" },
      { id: "c", text: "$65" },
      { id: "d", text: "$70" }
    ],
    correctAnswer: "b",
    explanation: "The discount amount is 80 × 0.25 = $20. The final price is $80 - $20 = $60.",
    difficulty: "easy",
    orderIndex: 1
  },
  {
    topicId: "ati-teas-7-math-practice-10",
    topicName: "ATI TEAS 7 Math Practice 10",
    category: "Algebra",
    questionText: "If 3x - 5 = 16, what is x?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "6" },
      { id: "c", text: "7" },
      { id: "d", text: "8" }
    ],
    correctAnswer: "c",
    explanation: "Solving for x, we get 3x = 21 → x = 7.",
    difficulty: "easy",
    orderIndex: 2
  },
  {
    topicId: "ati-teas-7-math-practice-10",
    topicName: "ATI TEAS 7 Math Practice 10",
    category: "Geometry",
    questionText: "A right triangle has legs of 9 cm and 12 cm. What is the length of the hypotenuse?",
    options: [
      { id: "a", text: "13 cm" },
      { id: "b", text: "14 cm" },
      { id: "c", text: "15 cm" },
      { id: "d", text: "16 cm" }
    ],
    correctAnswer: "c",
    explanation: "Using the Pythagorean theorem: c² = 9² + 12² = 81 + 144 = 225 → c = 15 cm.",
    difficulty: "medium",
    orderIndex: 3
  }
];

// Function to upload final batch
async function uploadFinalQuestions() {
  try {
    const response = await fetch('http://localhost:5000/api/questions/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ questions: finalQuestions })
    });

    if (response.ok) {
      const result = await response.json();
      console.log('✓ Successfully uploaded final batch:', result);
    } else {
      const error = await response.text();
      console.error('✗ Failed to upload questions:', error);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

uploadFinalQuestions();