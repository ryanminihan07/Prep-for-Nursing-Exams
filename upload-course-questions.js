// Upload questions directly to courses in the database
// This script creates practice questions for each course

const courseQuestions = {
  // TEAS 7 Questions (Course ID 1)
  "ATI TEAS 7 Test Preparation": [
    {
      topicId: "teas-mathematics",
      topicName: "TEAS Mathematics", 
      category: "Numbers and Operations",
      difficulty: "medium",
      questionText: "What is 25% of 80?",
      options: [
        { id: "a", text: "15" },
        { id: "b", text: "20" }, 
        { id: "c", text: "25" },
        { id: "d", text: "30" }
      ],
      correctAnswer: "b",
      explanation: "To find 25% of 80: 0.25 × 80 = 20. You can also think of 25% as 1/4, so 80 ÷ 4 = 20.",
      orderIndex: 1
    },
    {
      topicId: "teas-science",
      topicName: "TEAS Science",
      category: "Biology", 
      difficulty: "medium",
      questionText: "Which organelle is responsible for protein synthesis in a cell?",
      options: [
        { id: "a", text: "Mitochondria" },
        { id: "b", text: "Ribosomes" },
        { id: "c", text: "Nucleus" },
        { id: "d", text: "Golgi apparatus" }
      ],
      correctAnswer: "b", 
      explanation: "Ribosomes are the organelles responsible for protein synthesis. They read mRNA and translate it into proteins.",
      orderIndex: 2
    }
  ],

  // NCLEX-RN Questions (Course ID 2)
  "NCLEX-RN Comprehensive Review": [
    {
      topicId: "nclex-fundamentals",
      topicName: "NCLEX Fundamentals",
      category: "Safe and Effective Care Environment",
      difficulty: "medium", 
      questionText: "A nurse is caring for a client with a nasogastric tube. Which action should the nurse take before administering medication through the tube?",
      options: [
        { id: "a", text: "Check tube placement" },
        { id: "b", text: "Flush with water" },
        { id: "c", text: "Check vital signs" },
        { id: "d", text: "Position client upright" }
      ],
      correctAnswer: "a",
      explanation: "Before administering anything through an NG tube, the nurse must first verify proper tube placement to prevent aspiration.",
      orderIndex: 1
    },
    {
      topicId: "nclex-pharmacology", 
      topicName: "NCLEX Pharmacology",
      category: "Physiological Integrity",
      difficulty: "hard",
      questionText: "A client is prescribed warfarin (Coumadin). Which laboratory value should the nurse monitor?",
      options: [
        { id: "a", text: "PTT" },
        { id: "b", text: "INR" },
        { id: "c", text: "CBC" },
        { id: "d", text: "BUN" }
      ],
      correctAnswer: "b",
      explanation: "INR (International Normalized Ratio) is monitored for clients taking warfarin to assess clotting time and adjust dosing.",
      orderIndex: 2
    }
  ],

  // HESI A2 Questions (Course ID 3)
  "HESI A2 Entrance Exam Prep": [
    {
      topicId: "hesi-math",
      topicName: "HESI Mathematics", 
      category: "Basic Math",
      difficulty: "easy",
      questionText: "Convert 0.75 to a fraction in lowest terms.",
      options: [
        { id: "a", text: "3/4" },
        { id: "b", text: "7/8" },
        { id: "c", text: "2/3" },
        { id: "d", text: "5/6" }
      ],
      correctAnswer: "a",
      explanation: "0.75 = 75/100 = 3/4 when reduced to lowest terms by dividing both numerator and denominator by 25.",
      orderIndex: 1
    },
    {
      topicId: "hesi-biology",
      topicName: "HESI Biology",
      category: "Life Science",
      difficulty: "medium",
      questionText: "What is the main function of red blood cells?",
      options: [
        { id: "a", text: "Fight infection" },
        { id: "b", text: "Transport oxygen" },
        { id: "c", text: "Clot blood" },
        { id: "d", text: "Produce hormones" }
      ],
      correctAnswer: "b",
      explanation: "Red blood cells (erythrocytes) contain hemoglobin and are primarily responsible for transporting oxygen from the lungs to body tissues.",
      orderIndex: 2
    }
  ]
};

async function uploadCourseQuestions() {
  console.log('Starting to upload course questions...');
  
  // First, get all courses to match with questions
  try {
    const coursesResponse = await fetch('http://localhost:5000/api/courses');
    const courses = await coursesResponse.json();
    
    console.log(`Found ${courses.length} courses in database`);
    
    for (const course of courses) {
      const questionsForCourse = courseQuestions[course.title];
      
      if (questionsForCourse) {
        console.log(`\nUploading ${questionsForCourse.length} questions for: ${course.title}`);
        
        for (const question of questionsForCourse) {
          try {
            const response = await fetch('http://localhost:5000/api/questions', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(question)
            });

            if (response.ok) {
              console.log(`✓ Added question: ${question.questionText.substring(0, 50)}...`);
            } else {
              const error = await response.text();
              console.error(`✗ Failed to add question: ${error}`);
            }
          } catch (error) {
            console.error(`Error adding question:`, error.message);
          }
        }
      } else {
        console.log(`No questions defined for course: ${course.title}`);
      }
    }
    
    console.log('\n✅ Question upload complete!');
  } catch (error) {
    console.error('Error during upload:', error);
  }
}

uploadCourseQuestions();