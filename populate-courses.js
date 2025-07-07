// Using built-in fetch (Node.js 18+)

// Course data based on the website content
const courses = [
  {
    title: "ATI TEAS 7 Test Preparation",
    description: "Comprehensive TEAS preparation course with practice questions, study guides, and exam strategies. Covers all four sections: Mathematics, Science, Reading, and English & Language Usage.",
    shortDescription: "Complete TEAS 7 prep with practice tests and study materials",
    category: "TEAS",
    level: "Intermediate",
    duration: 40,
    price: 7900, // price in cents
    imageUrl: "https://example.com/teas-course.jpg",
    instructorName: "Dr. Sarah Johnson",
    instructorTitle: "RN, MSN, Nursing Education Specialist",
    instructorBio: "Dr. Sarah Johnson is a registered nurse with over 15 years of experience in nursing education and TEAS preparation. She has helped thousands of students achieve their goals.",
    instructorImage: "https://example.com/instructor-sarah.jpg",
    rating: 48, // rating out of 100
    studentCount: 1245,
    modules: [
      "TEAS Mathematics Review",
      "Science Fundamentals", 
      "Reading Comprehension",
      "English & Language Usage"
    ],
    features: [
      "2000+ practice questions",
      "Detailed explanations",
      "Timed practice tests",
      "Study guides and flashcards"
    ]
  },
  {
    title: "NCLEX-RN Comprehensive Review",
    description: "Complete NCLEX-RN preparation course with Next Generation NCLEX format questions, critical thinking exercises, and comprehensive review of all nursing concepts.",
    shortDescription: "Master NCLEX-RN with NGN questions and comprehensive review",
    category: "NCLEX",
    level: "Advanced",
    duration: 60,
    price: 12900, // price in cents
    imageUrl: "https://example.com/nclex-course.jpg", 
    instructorName: "Professor Maria Rodriguez",
    instructorTitle: "RN, PhD, NCLEX Specialist",
    instructorBio: "Professor Maria Rodriguez is a PhD-prepared nurse with extensive experience in NCLEX preparation and nursing education. She has published numerous articles on nursing test preparation.",
    instructorImage: "https://example.com/instructor-maria.jpg",
    rating: 49, // rating out of 100
    studentCount: 3852,
    modules: [
      "Fundamentals of Nursing",
      "Medical-Surgical Nursing",
      "Pharmacology",
      "Mental Health Nursing",
      "Maternal-Newborn Nursing",
      "Pediatric Nursing",
      "Next Generation NCLEX Practice"
    ],
    features: [
      "3500+ NCLEX questions",
      "NGN case studies", 
      "Adaptive testing",
      "Performance analytics"
    ]
  },
  {
    title: "HESI A2 Entrance Exam Prep",
    description: "Complete HESI A2 preparation covering all test areas including Math, Reading, Vocabulary, Grammar, Biology, Chemistry, Anatomy & Physiology, and Physics.",
    shortDescription: "Comprehensive HESI A2 prep for nursing school admission",
    category: "HESI",
    level: "Beginner",
    duration: 35,
    price: 6900, // price in cents
    imageUrl: "https://example.com/hesi-course.jpg",
    instructorName: "Dr. Michael Chen",
    instructorTitle: "RN, MSN, HESI Preparation Expert",
    instructorBio: "Dr. Michael Chen specializes in HESI A2 preparation and has helped hundreds of students gain admission to nursing programs with his comprehensive review methods.",
    instructorImage: "https://example.com/instructor-michael.jpg",
    rating: 47, // rating out of 100
    studentCount: 892,
    modules: [
      "Mathematics",
      "Reading Comprehension", 
      "Vocabulary & General Knowledge",
      "Grammar",
      "Biology",
      "Chemistry",
      "Anatomy & Physiology",
      "Physics"
    ],
    features: [
      "1800+ practice questions",
      "Subject-specific quizzes",
      "Study schedules",
      "Progress tracking"
    ]
  },
  {
    title: "NCLEX-PN Preparation Course",
    description: "Focused preparation for the NCLEX-PN exam with practice questions, study materials, and exam strategies specifically designed for practical nursing students.",
    shortDescription: "Complete NCLEX-PN prep for practical nursing graduates",
    category: "NCLEX",
    level: "Intermediate",
    duration: 45,
    price: 9900, // price in cents
    imageUrl: "https://example.com/nclex-pn-course.jpg",
    instructorName: "Linda Thompson",
    instructorTitle: "RN, LPN Educator",
    instructorBio: "Linda Thompson is a registered nurse with specialized experience in practical nursing education and NCLEX-PN preparation. She has been teaching for over 12 years.",
    instructorImage: "https://example.com/instructor-linda.jpg",
    rating: 46, // rating out of 100
    studentCount: 567,
    modules: [
      "Safe and Effective Care Environment",
      "Health Promotion and Maintenance", 
      "Psychosocial Integrity",
      "Physiological Integrity"
    ],
    features: [
      "2500+ PN-specific questions",
      "Test-taking strategies",
      "Comprehensive review",
      "Mobile app access"
    ]
  },
  {
    title: "Nursing Fundamentals Bootcamp",
    description: "Intensive review of nursing fundamentals covering basic nursing skills, patient care, medication administration, and essential nursing concepts.",
    shortDescription: "Essential nursing fundamentals for new students",
    category: "Fundamentals",
    level: "Beginner", 
    duration: 25,
    price: 4900, // price in cents
    imageUrl: "https://example.com/fundamentals-course.jpg",
    instructorName: "Janet Wilson",
    instructorTitle: "RN, MSN, Nursing Fundamentals Specialist",
    instructorBio: "Janet Wilson is a Master's-prepared nurse with extensive experience in teaching nursing fundamentals. She has developed innovative methods for skill development.",
    instructorImage: "https://example.com/instructor-janet.jpg",
    rating: 45, // rating out of 100
    studentCount: 1123,
    modules: [
      "Introduction to Nursing",
      "Patient Care Basics",
      "Medication Administration",
      "Infection Control",
      "Documentation"
    ],
    features: [
      "Video demonstrations",
      "Skill checklists", 
      "Case studies",
      "Certification prep"
    ]
  }
];

async function populateCourses() {
  console.log('Starting to populate courses...');
  
  for (const course of courses) {
    try {
      console.log(`Adding course: ${course.title}`);
      
      const response = await fetch('http://localhost:5000/api/admin/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(course)
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`✓ Successfully added: ${course.title}`);
      } else {
        const error = await response.text();
        console.error(`✗ Failed to add ${course.title}:`, error);
      }
    } catch (error) {
      console.error(`Error adding ${course.title}:`, error.message);
    }
  }
  
  console.log('Course population complete!');
}

populateCourses();