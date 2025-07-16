import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7readingpractice2Questions = [
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Based on the passage, which of the following is a reasonable conclusion?",
    "options": [
      {
        "id": "a",
        "text": "The bookstore will only hire applicants with retail experience."
      },
      {
        "id": "b",
        "text": "Applicants must be available to work weekends."
      },
      {
        "id": "c",
        "text": "Employees will primarily work with rare books."
      },
      {
        "id": "d",
        "text": "A successful applicant must have a degree in literature."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The listing states, \"Applicants must be willing to work weekends,\" indicating that weekend availability is required.",
    "orderIndex": 1,
    "passageContext": "1. ﻿Job Listing - Bookstore Clerk"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following word pairs from the poem would be most relevant to an illustrator creating artwork based on the poem?",
    "options": [
      {
        "id": "a",
        "text": "Waltz, lullaby"
      },
      {
        "id": "b",
        "text": "Whispers, laughter"
      },
      {
        "id": "c",
        "text": "River, sky"
      },
      {
        "id": "d",
        "text": "Worries, magic"
      }
    ],
    "correctAnswer": "",
    "explanation": "\"River\" and \"sky\" provide concrete, visual imagery that an illustrator could depict, making them the most relevant choices.",
    "orderIndex": 2,
    "passageContext": "2. Poem - An Evening Walk"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the tone of the passage?",
    "options": [
      {
        "id": "a",
        "text": "Lighthearted and humorous"
      },
      {
        "id": "b",
        "text": "Suspenseful and eerie"
      },
      {
        "id": "c",
        "text": "Joyful and nostalgic"
      },
      {
        "id": "d",
        "text": "Melancholy and reflective"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage builds tension with mentions of mysterious noises, a locked attic, and the rocking chair moving on its own, creating a suspenseful and eerie atmosphere.",
    "orderIndex": 3,
    "passageContext": "3. Short Story - The Locked Attic"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following conclusions is supported by the passage?",
    "options": [
      {
        "id": "a",
        "text": "All octopuses build shelters using coconut shells."
      },
      {
        "id": "b",
        "text": "Octopuses can solve problems and use tools."
      },
      {
        "id": "c",
        "text": "Octopuses are mammals, like dolphins and whales."
      },
      {
        "id": "d",
        "text": "Octopuses have neurons only in their brains."
      },
      {
        "id": "a",
        "text": "People who read regularly score higher on creativity tests."
      },
      {
        "id": "b",
        "text": "A study found that reading before bed helps reduce stress levels by 68%."
      },
      {
        "id": "c",
        "text": "The average book contains 75,000 to 100,000 words."
      },
      {
        "id": "d",
        "text": "Watching television can be a relaxing way to wind down before bed."
      },
      {
        "id": "a",
        "text": "\"Every night, at exactly 2:13 AM, he heard footsteps echoing from the attic.\""
      },
      {
        "id": "b",
        "text": "\"Leo had always prided himself on being a rational person.\""
      },
      {
        "id": "c",
        "text": "\"His pulse quickened, but he forced himself to stay put.\""
      },
      {
        "id": "d",
        "text": "\"He set up a chair near the attic door, flashlight in hand.\""
      }
    ],
    "correctAnswer": "b",
    "explanation": "This sentence establishes Leo’s belief system and skepticism toward the supernatural, making it the strongest support for his rational mindset.",
    "orderIndex": 4,
    "passageContext": "4. Informational Passage - Octopus Intelligence"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements is false based on the passage?",
    "options": [
      {
        "id": "a",
        "text": "Sugar helps baked goods retain moisture."
      },
      {
        "id": "b",
        "text": "Artificial sweeteners caramelize the same way sugar does."
      },
      {
        "id": "c",
        "text": "Reducing sugar too much can alter the structure of baked goods."
      },
      {
        "id": "d",
        "text": "Honey contains more moisture than granulated sugar."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage explicitly states that artificial sweeteners do not caramelize the way sugar does, making this statement false.",
    "orderIndex": 5,
    "passageContext": "7. The Science of Sugar in Baking"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the primary purpose of this passage?",
    "options": [
      {
        "id": "a",
        "text": "To argue that Max would be a great class president."
      },
      {
        "id": "b",
        "text": "To entertain readers with a humorous take on school elections."
      },
      {
        "id": "c",
        "text": "To inform students about the responsibilities of class president."
      },
      {
        "id": "d",
        "text": "To instruct readers on how to run a successful campaign."
      },
      {
        "id": "a",
        "text": "She read about the current political situation in the newspaper."
      },
      {
        "id": "b",
        "text": "The battery could not power the device because the electric current was too weak."
      },
      {
        "id": "c",
        "text": "He prefers to stay informed about current events."
      },
      {
        "id": "d",
        "text": "The artist’s style reflects current trends in fashion."
      }
    ],
    "correctAnswer": "b",
    "explanation": "In both the original sentence and option B, \"current\" refers to the movement of a fluid, such as water or electricity.",
    "orderIndex": 1,
    "passageContext": "8. Max for Class President"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which word best describes Leo based on the passage?",
    "options": [
      {
        "id": "a",
        "text": "Impulsive"
      },
      {
        "id": "b",
        "text": "Adventurous"
      },
      {
        "id": "c",
        "text": "Routine-oriented"
      },
      {
        "id": "d",
        "text": "Forgetful"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage highlights Leo’s structured and consistent morning routine, making \"routine-oriented\" the best choice.",
    "orderIndex": 1,
    "passageContext": "9. Leo’s Daily Routine"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the main idea of this passage?",
    "options": [
      {
        "id": "a",
        "text": "The history of the sandwich's invention."
      },
      {
        "id": "b",
        "text": "How gambling was popular in the 18th century."
      },
      {
        "id": "c",
        "text": "The different types of sandwiches around the world."
      },
      {
        "id": "d",
        "text": "How John Montagu influenced British culture."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage focuses on how the sandwich was invented, making option A the best choice.",
    "orderIndex": 1,
    "passageContext": "10. The Origin of the Sandwich"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the most logical reason Mia was interested in the notebook?",
    "options": [
      {
        "id": "a",
        "text": "She wanted to use it as a map to find more food."
      },
      {
        "id": "b",
        "text": "She believed the symbols might provide clues about how to use the radio."
      },
      {
        "id": "c",
        "text": "She needed something to start a fire."
      },
      {
        "id": "d",
        "text": "She thought it contained recipes for cooking."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Mia is trying to find a way off the island, so she would likely be interested in the symbols if they provided information on using the radio to call for help.",
    "orderIndex": 1,
    "passageContext": "11. The Mysterious Island"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What conclusion can be drawn from this passage?",
    "options": [
      {
        "id": "a",
        "text": "Sleep deprivation only affects memory."
      },
      {
        "id": "b",
        "text": "Some animals have adapted to sleep in unique ways for survival."
      },
      {
        "id": "c",
        "text": "All animals need the same amount of sleep."
      },
      {
        "id": "d",
        "text": "People who sleep less are always more productive."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage mentions how dolphins sleep differently to stay alert, which indicates that some animals have adapted unique sleeping methods.",
    "orderIndex": 1,
    "passageContext": "12. The Science of Sleep"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following would be the best additional resource to support the information in the passage?",
    "options": [
      {
        "id": "a",
        "text": "A history book on the invention of paper."
      },
      {
        "id": "b",
        "text": "A diagram showing how origami techniques are used in engineering."
      },
      {
        "id": "c",
        "text": "A biography of a famous origami artist."
      },
      {
        "id": "d",
        "text": "A step-by-step guide on how to fold a paper crane."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage discusses the application of origami in engineering, so a diagram demonstrating its use in science would be the most relevant resource.",
    "orderIndex": 1,
    "passageContext": "13. The Art of Origami"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the significance of Mount Vesuvius' eruption?",
    "options": [
      {
        "id": "a",
        "text": "It allowed people to escape safely."
      },
      {
        "id": "b",
        "text": "It destroyed all historical evidence of Pompeii."
      },
      {
        "id": "c",
        "text": "It preserved the city in a way that helps modern historians understand ancient Roman life."
      },
      {
        "id": "d",
        "text": "It had little effect on the region."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage explains that the eruption preserved buildings and artifacts, allowing historians to study ancient Roman life.",
    "orderIndex": 1,
    "passageContext": "14. The Eruption of Mount Vesuvius"
  },
  {
    "topicId": "ati-teas-7-reading-practice-2",
    "topicName": "Ati Teas 7 Reading Practice 2",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following internal conflicts is Sarah experiencing?",
    "options": [
      {
        "id": "a",
        "text": "Choosing between two internships based on financial gain."
      },
      {
        "id": "b",
        "text": "Deciding whether to attend college or work full-time."
      },
      {
        "id": "c",
        "text": "Balancing personal passion with career advancement."
      },
      {
        "id": "d",
        "text": "Figuring out how to start her own business."
      }
    ],
    "correctAnswer": "c",
    "explanation": "Sarah must choose between a prestigious career opportunity and her personal values, which represents a conflict between passion and professional advancement.",
    "orderIndex": 1,
    "passageContext": "14. Sarah’s Decision"
  }
];

async function upload2() {
  try {
    console.log('Starting to upload ati-teas-7-reading-practice-2 questions...');
    await db.insert(questions).values(atiteas7readingpractice2Questions);
    console.log(`Successfully uploaded ${atiteas7readingpractice2Questions.length} questions to ati-teas-7-reading-practice-2`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-reading-practice-2 questions:', error);
    await pool.end();
  }
}

upload2();