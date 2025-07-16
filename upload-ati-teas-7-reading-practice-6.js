import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7readingpractice6Questions = [
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the correct sequence of events in Mae Jemison’s life?",
    "options": [
      {
        "id": "a",
        "text": "Jemison graduated from medical school, joined NASA, became a Peace Corps volunteer, and flew into space."
      },
      {
        "id": "b",
        "text": "Jemison studied engineering, worked as a physician, joined NASA, and then flew aboard Endeavour."
      },
      {
        "id": "c",
        "text": "Jemison was born in Chicago, became a doctor, moved to Alabama, and then became an astronaut."
      },
      {
        "id": "d",
        "text": "Jemison went to Stanford, earned a law degree, joined NASA, and then flew into space."
      }
    ],
    "correctAnswer": "b",
    "explanation": "This option accurately reflects the chronological order of events: * Jemison studied engineering at Stanford. * She then attended medical school and worked as a physician. * She joined NASA and was later selected as an astronaut. * She flew aboard the Space Shuttle Endeavour in 1992.",
    "orderIndex": 1,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What was the major advantage of the \"safety bicycle\" over the penny-farthing?",
    "options": [
      {
        "id": "a",
        "text": "It was powered by steam."
      },
      {
        "id": "b",
        "text": "It had a more stable design with equal-sized wheels."
      },
      {
        "id": "c",
        "text": "It was cheaper to produce."
      },
      {
        "id": "d",
        "text": "It required no pedaling."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The \"safety bicycle\" introduced equal-sized wheels and a chain drive system, which made riding easier and more stable compared to the penny-farthing, which had a dangerously high front wheel.",
    "orderIndex": 2,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements best describes how chocolate changed over time?",
    "options": [
      {
        "id": "a",
        "text": "Chocolate was originally sweet but later became bitter."
      },
      {
        "id": "b",
        "text": "Chocolate has always been made into solid bars."
      },
      {
        "id": "c",
        "text": "Chocolate started as a bitter drink and was later sweetened."
      },
      {
        "id": "d",
        "text": "Chocolate was first discovered in Europe."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage explains that early civilizations made a bitter chocolate drink, but after being introduced to Europe, sugar and milk were added to make it sweeter.",
    "orderIndex": 3,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Based on the passage, which of the following conclusions is most supported by the text? A. Single-use plastics are more environmentally friendly than reusable plastics.",
    "options": [
      {
        "id": "b",
        "text": "The durability of plastic makes it an environmentally sustainable material."
      },
      {
        "id": "c",
        "text": "The inability to recycle plastic efficiently contributes to long-term pollution."
      },
      {
        "id": "d",
        "text": "The best way to address plastic waste is to increase production."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage highlights that plastic’s durability is a double-edged sword—it is useful, but it also contributes to pollution since much of it remains in the environment. This supports the conclusion that inefficient recycling leads to long-term pollution.",
    "orderIndex": 4,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best demonstrates the conflicting aspects of plastic use as mentioned in the passage?",
    "options": [
      {
        "id": "a",
        "text": "1. Plastic is durable. 2. Plastic accumulates in landfills."
      },
      {
        "id": "b",
        "text": "1. Plastic is a lightweight material. 2. Plastic production has increased."
      },
      {
        "id": "c",
        "text": "1. Plastic is used in packaging. 2. Plastic is recyclable."
      },
      {
        "id": "d",
        "text": "1. Plastic waste is thrown away. 2. Plastic benefits the economy."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage describes how plastic's durability is both an advantage and a disadvantage; it is long-lasting but difficult to dispose of properly, leading to environmental issues.",
    "orderIndex": 5,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is a reasonable conclusion based on the passage?",
    "options": [
      {
        "id": "a",
        "text": "Penguins are naturally aggressive and territorial creatures."
      },
      {
        "id": "b",
        "text": "The research station was permanently closed due to penguin interference."
      },
      {
        "id": "c",
        "text": "The researchers unintentionally attracted the penguins by leaving food outside."
      },
      {
        "id": "d",
        "text": "Penguins are known to sabotage scientific research efforts."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage states that food waste left outside the station attracted the penguins, leading to the chaos. This suggests that the researchers unintentionally caused the penguin invasion.",
    "orderIndex": 6,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which word best replaces “escalated” in the sentence “The situation escalated as the birds blocked doorways, nested inside the laboratory, and even managed to trigger some of the research equipment”?",
    "options": [
      {
        "id": "a",
        "text": "Improved"
      },
      {
        "id": "b",
        "text": "Intensified"
      },
      {
        "id": "c",
        "text": "Vanished"
      },
      {
        "id": "d",
        "text": "Simplified"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The word “escalated” implies that the situation became more intense, which matches the description of how the penguins became more disruptive over time.",
    "orderIndex": 7,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the primary focus of the passage?",
    "options": [
      {
        "id": "a",
        "text": "The discovery of a new tree species"
      },
      {
        "id": "b",
        "text": "The effects of climate change on forests"
      },
      {
        "id": "c",
        "text": "The unique survival mechanism of Old Tjikko"
      },
      {
        "id": "d",
        "text": "The economic value of ancient trees"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage explains how Old Tjikko has survived for thousands of years using clonal growth, making this the primary focus.",
    "orderIndex": 8,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the main purpose of the passage?",
    "options": [
      {
        "id": "a",
        "text": "To inform readers about an ancient tree’s survival method"
      },
      {
        "id": "b",
        "text": "To persuade readers to plant more trees"
      },
      {
        "id": "c",
        "text": "To describe the beauty of Swedish forests"
      },
      {
        "id": "d",
        "text": "To entertain readers with a fictional story"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage provides factual details about Old Tjikko’s longevity and survival mechanism, making its purpose informative.",
    "orderIndex": 9,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What can the reader infer about the movie?",
    "options": [
      {
        "id": "a",
        "text": "The film is likely to be a lighthearted comedy."
      },
      {
        "id": "b",
        "text": "The movie contains unexpected developments that surprise viewers."
      },
      {
        "id": "c",
        "text": "The director focuses mainly on romance in the story."
      },
      {
        "id": "d",
        "text": "The movie takes place in a futuristic setting."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage describes the film as a “psychological thriller” with “shocking plot twists,” indicating that the story contains surprising elements that keep the audience engaged.",
    "orderIndex": 10,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which sentence from the passage is a fact?",
    "options": [
      {
        "id": "a",
        "text": "\"The film is an unforgettable masterpiece that everyone should watch.\""
      },
      {
        "id": "b",
        "text": "\"The movie follows detective Emma Ross as she investigates a missing family.\""
      },
      {
        "id": "c",
        "text": "\"The suspense in this film is unmatched by any other thriller.\""
      },
      {
        "id": "d",
        "text": "\"Daniel Carter is the greatest director of our time.\""
      }
    ],
    "correctAnswer": "b",
    "explanation": "This statement presents factual information about the movie’s storyline, while the other options contain subjective opinions.",
    "orderIndex": 11,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sentences would be the best topic sentence for the paragraph?",
    "options": [
      {
        "id": "a",
        "text": "Strength training is only necessary for professional athletes."
      },
      {
        "id": "b",
        "text": "Lifting weights is an outdated method for maintaining fitness."
      },
      {
        "id": "c",
        "text": "Strength training provides both physical and mental health benefits."
      },
      {
        "id": "d",
        "text": "Cardiovascular exercise is more effective than strength training."
      }
    ],
    "correctAnswer": "c",
    "explanation": "This topic sentence effectively introduces the main idea of the paragraph, which discusses both the physical and mental benefits of strength training.",
    "orderIndex": 12,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following search terms would be most useful in finding information about the historical background of April Fools' Day?",
    "options": [
      {
        "id": "a",
        "text": "\"April Fools' Day pranks and jokes\""
      },
      {
        "id": "b",
        "text": "\"April Fools' Day history and traditions\""
      },
      {
        "id": "c",
        "text": "\"April Fools' Day funny videos\""
      },
      {
        "id": "d",
        "text": "\"April Fools' Day party decorations\""
      }
    ],
    "correctAnswer": "b",
    "explanation": "Searching for \"April Fools' Day history and traditions\" would yield relevant information about the origins and historical significance of the holiday.",
    "orderIndex": 13,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements is a valid conclusion based on the passage?",
    "options": [
      {
        "id": "a",
        "text": "Drinking water is only necessary when exercising."
      },
      {
        "id": "b",
        "text": "Dehydration has no impact on cognitive function."
      },
      {
        "id": "c",
        "text": "Staying hydrated is important for overall health."
      },
      {
        "id": "d",
        "text": "The human body does not require water daily."
      },
      {
        "id": "a",
        "text": "A travel blog about visiting Paris"
      },
      {
        "id": "b",
        "text": "A documentary on 19th-century architecture"
      },
      {
        "id": "c",
        "text": "A history book about French landmarks"
      },
      {
        "id": "d",
        "text": "A blueprint and engineering report of the Eiffel Tower"
      }
    ],
    "correctAnswer": "d",
    "explanation": "A blueprint and engineering report would provide the most detailed and technical information about the structural design of the Eiffel Tower.",
    "orderIndex": 14,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements best summarizes the main idea of the passage?",
    "options": [
      {
        "id": "a",
        "text": "Drinking enough water is more important than eating healthy foods."
      },
      {
        "id": "b",
        "text": "A balanced diet includes only fruits and vegetables."
      },
      {
        "id": "c",
        "text": "A balanced diet contributes to overall health and prevents disease."
      },
      {
        "id": "d",
        "text": "Cutting out all fats is necessary for a healthy diet."
      }
    ],
    "correctAnswer": "c",
    "explanation": "This statement captures the key message of the passage, which emphasizes the importance of a balanced diet in maintaining good health and preventing chronic diseases.",
    "orderIndex": 15,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following search terms would best help a student learn more about early telephone technology?",
    "options": [
      {
        "id": "a",
        "text": "\"Wireless communication and the internet\""
      },
      {
        "id": "b",
        "text": "\"Alexander Graham Bell and the first telephone patent\""
      },
      {
        "id": "c",
        "text": "\"The impact of cell phones on society\""
      },
      {
        "id": "d",
        "text": "\"Modern smartphone features and applications\""
      },
      {
        "id": "a",
        "text": "Condensation"
      },
      {
        "id": "b",
        "text": "Precipitation"
      },
      {
        "id": "c",
        "text": "Evaporation"
      },
      {
        "id": "d",
        "text": "Collection"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Evaporation is the first step in the process, as heat from the sun causes water to turn into vapor before it rises and continues through the cycle.",
    "orderIndex": 16,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following would be the most reliable source for learning more about endangered species conservation?",
    "options": [
      {
        "id": "a",
        "text": "A personal blog about a family trip to a zoo"
      },
      {
        "id": "b",
        "text": "A social media post about a rare animal sighting"
      },
      {
        "id": "c",
        "text": "A scientific journal article on wildlife preservation efforts"
      },
      {
        "id": "d",
        "text": "A fictional novel about animals in the rainforest"
      }
    ],
    "correctAnswer": "c",
    "explanation": "A scientific journal article would provide accurate, research-based information on conservation efforts and endangered species.",
    "orderIndex": 17,
    "passageContext": ""
  },
  {
    "topicId": "ati-teas-7-reading-practice-6",
    "topicName": "Ati Teas 7 Reading Practice 6",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is an example of renewable energy?",
    "options": [
      {
        "id": "a",
        "text": "Burning coal to generate electricity"
      },
      {
        "id": "b",
        "text": "Extracting oil for fuel"
      },
      {
        "id": "c",
        "text": "Harnessing wind to turn turbines"
      },
      {
        "id": "d",
        "text": "Using gasoline-powered generators"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Wind power is a renewable energy source that uses wind turbines to generate electricity without depleting natural resources.",
    "orderIndex": 18,
    "passageContext": ""
  }
];

async function upload6() {
  try {
    console.log('Starting to upload ati-teas-7-reading-practice-6 questions...');
    await db.insert(questions).values(atiteas7readingpractice6Questions);
    console.log(`Successfully uploaded ${atiteas7readingpractice6Questions.length} questions to ati-teas-7-reading-practice-6`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-reading-practice-6 questions:', error);
    await pool.end();
  }
}

upload6();