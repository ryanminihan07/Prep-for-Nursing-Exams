import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7readingpractice5Questions = [
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following events happens last?",
    "options": [
      {
        "id": "a",
        "text": "Emma purchases a tartan scarf."
      },
      {
        "id": "b",
        "text": "Emma visits Edinburgh Castle."
      },
      {
        "id": "c",
        "text": "Emma writes a letter to her uncle."
      },
      {
        "id": "d",
        "text": "Emma hikes Arthur’s Seat."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage begins with Emma writing the letter, meaning all other events happened before this moment.",
    "orderIndex": 1,
    "passageContext": "1. Dear Uncle James,"
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following can be inferred from the passage?",
    "options": [
      {
        "id": "a",
        "text": "Emma is studying architecture."
      },
      {
        "id": "b",
        "text": "Edinburgh Castle is no longer open to visitors."
      },
      {
        "id": "c",
        "text": "The tartan scarf likely has a connection to Emma’s ancestry."
      },
      {
        "id": "d",
        "text": "Emma dislikes history."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage mentions that Emma found a tartan pattern matching her family name, implying a connection to her ancestry.",
    "orderIndex": 2,
    "passageContext": "1. Dear Uncle James,"
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements can be supported by evidence from the passage?",
    "options": [
      {
        "id": "a",
        "text": "The shopping complex will only be temporary."
      },
      {
        "id": "b",
        "text": "Greenway River is already heavily polluted."
      },
      {
        "id": "c",
        "text": "The Greenway Conservation Group opposes the construction project."
      },
      {
        "id": "d",
        "text": "Local politicians unanimously support the shopping complex."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The letter explicitly states that the Greenway Conservation Group is against the shopping complex because of its environmental impact.",
    "orderIndex": 1,
    "passageContext": "2. Dear Residents,"
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Where is it most likely that readers would encounter this text?",
    "options": [
      {
        "id": "a",
        "text": "A promotional flyer for the shopping complex."
      },
      {
        "id": "b",
        "text": "A community newspaper’s editorial section."
      },
      {
        "id": "c",
        "text": "A city tourism guide."
      },
      {
        "id": "d",
        "text": "A business magazine article about local commerce."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage presents an opinion and an argument against a development project, making it most suitable for an editorial section.",
    "orderIndex": 2,
    "passageContext": "2. Dear Residents,"
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following can be inferred from the passage?",
    "options": [
      {
        "id": "a",
        "text": "The writer owns a car."
      },
      {
        "id": "b",
        "text": "The writer prefers riding a bicycle."
      },
      {
        "id": "c",
        "text": "Bicycles are more expensive than cars."
      },
      {
        "id": "d",
        "text": "The writer works in the automobile industry."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage highlights many advantages of bicycles and criticizes cars, suggesting that the writer prefers bicycles.",
    "orderIndex": 1,
    "passageContext": "3. Unlike many who see cars as the ultimate form of transportation, I believe that bicycles are superior. Bicycles are environmentally friendly, produce no pollution, and require no fuel. They also promote physical fitness, unlike cars, which encourage a sedentary lifestyle. Additionally, bicycles are more affordable than cars and eliminate the stress of finding parking in crowded cities."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is a counterclaim to the argument in the passage?",
    "options": [
      {
        "id": "a",
        "text": "Bicycles are a cost-effective way to travel."
      },
      {
        "id": "b",
        "text": "Cars allow people to travel long distances more easily."
      },
      {
        "id": "c",
        "text": "Riding a bicycle is good for physical health."
      },
      {
        "id": "d",
        "text": "Bicycles help reduce air pollution."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage argues in favor of bicycles, but the statement about cars being more suitable for long-distance travel challenges this claim.",
    "orderIndex": 2,
    "passageContext": "3. Unlike many who see cars as the ultimate form of transportation, I believe that bicycles are superior. Bicycles are environmentally friendly, produce no pollution, and require no fuel. They also promote physical fitness, unlike cars, which encourage a sedentary lifestyle. Additionally, bicycles are more affordable than cars and eliminate the stress of finding parking in crowded cities."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is evidence that supports the claim in the social media post?",
    "options": [
      {
        "id": "a",
        "text": "Space programs cost billions of dollars that could be spent elsewhere."
      },
      {
        "id": "b",
        "text": "The Artemis Program may lead to valuable scientific discoveries."
      },
      {
        "id": "c",
        "text": "The Moon lacks a suitable atmosphere for human life."
      },
      {
        "id": "d",
        "text": "Some politicians oppose funding for space missions."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The claim in the social media post emphasizes the benefits of space exploration, and the passage states that Artemis could lead to new scientific discoveries, supporting the argument.",
    "orderIndex": 1,
    "passageContext": "4. Excerpt from \"The Global Science Review\":"
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following themes do the two passages share?",
    "options": [
      {
        "id": "a",
        "text": "Scientific progress sparks debate."
      },
      {
        "id": "b",
        "text": "Space exploration has no future."
      },
      {
        "id": "c",
        "text": "Human settlement on Mars is imminent."
      },
      {
        "id": "d",
        "text": "Economic concerns outweigh scientific advancements."
      }
    ],
    "correctAnswer": "a",
    "explanation": "Both passages present differing viewpoints on space exploration, demonstrating how scientific advancements often lead to debate.",
    "orderIndex": 2,
    "passageContext": "4. Excerpt from \"The Global Science Review\":"
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is a fact stated in the advertisement?",
    "options": [
      {
        "id": "a",
        "text": "Vitality+ works faster than any other supplement on the market."
      },
      {
        "id": "b",
        "text": "The supplement improves focus and stamina for 85% of users within a week."
      },
      {
        "id": "c",
        "text": "Vitality+ tastes better than other energy supplements."
      },
      {
        "id": "d",
        "text": "The dietitians who developed Vitality+ are the most renowned in their field."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The advertisement states, \"85% of users report improved focus and stamina within one week of use,\" making this a factual statement based on the given information.",
    "orderIndex": 1,
    "passageContext": "4. Excerpt from \"The Global Science Review\":"
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which conclusion can be drawn from the passage?",
    "options": [
      {
        "id": "a",
        "text": "Bess Truman only visited hospitals in her humanitarian efforts."
      },
      {
        "id": "b",
        "text": "Bess Truman personally assisted in rebuilding European cities."
      },
      {
        "id": "c",
        "text": "Bess Truman traveled to war-affected areas before WWII ended."
      },
      {
        "id": "d",
        "text": "Bess Truman was committed to aiding post-war recovery efforts."
      }
    ],
    "correctAnswer": "d",
    "explanation": "The passage highlights Bess Truman’s humanitarian work, including her visits to hospitals and war-torn areas, showing her dedication to post-war recovery.",
    "orderIndex": 1,
    "passageContext": "6. In 1945, with war still affecting millions, First Lady Bess Truman embarked on a humanitarian tour of post-war Europe. She visited hospitals, comforted war orphans, and met with leaders to discuss rebuilding efforts. Despite concerns for her safety, she insisted on touring devastated cities, speaking with civilians, and ensuring that aid reached those in need. Witnesses recall her compassion and determination, noting how she personally wrote letters to families of wounded soldiers."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following events happens first in the firefly’s mating process?",
    "options": [
      {
        "id": "a",
        "text": "The female firefly responds with a light signal."
      },
      {
        "id": "b",
        "text": "The male firefly flashes his unique pattern."
      },
      {
        "id": "c",
        "text": "The fireflies lay eggs in the soil."
      },
      {
        "id": "d",
        "text": "The larvae hatch and burrow underground."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage explains that each firefly species has a unique flashing pattern, used by males to attract a mate. This occurs before the female responds, making B the correct choice.",
    "orderIndex": 1,
    "passageContext": "6. In 1945, with war still affecting millions, First Lady Bess Truman embarked on a humanitarian tour of post-war Europe. She visited hospitals, comforted war orphans, and met with leaders to discuss rebuilding efforts. Despite concerns for her safety, she insisted on touring devastated cities, speaking with civilians, and ensuring that aid reached those in need. Witnesses recall her compassion and determination, noting how she personally wrote letters to families of wounded soldiers."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which statement conveys the main idea of the passage?",
    "options": [
      {
        "id": "a",
        "text": "Sea turtles move quickly in shallow waters."
      },
      {
        "id": "b",
        "text": "Conservation efforts have helped protect sea turtle populations."
      },
      {
        "id": "c",
        "text": "Tracking devices make it difficult for turtles to swim naturally."
      },
      {
        "id": "d",
        "text": "Sea turtles have no natural predators."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage emphasizes conservation efforts and how they have contributed to the survival of sea turtles, making B the best choice.",
    "orderIndex": 1,
    "passageContext": "8. A Day with Sea Turtles"
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is a fact presented in the passage?",
    "options": [
      {
        "id": "a",
        "text": "The fourth leaf of a clover always brings good fortune."
      },
      {
        "id": "b",
        "text": "Druids believed that four-leaf clovers had magical properties."
      },
      {
        "id": "c",
        "text": "Finding a four-leaf clover guarantees lifelong prosperity."
      },
      {
        "id": "d",
        "text": "Every clover has a hidden fourth leaf that needs to be discovered."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that early Celtic druids believed four-leaf clovers could ward off evil spirits and provide protection. This is a fact about historical beliefs.",
    "orderIndex": 1,
    "passageContext": "9. For centuries, the four-leaf clover has been regarded as a symbol of luck and prosperity. Unlike the common three-leaf variety of clover, which represents faith, hope, and love, the rare fourth leaf is said to bring good fortune to anyone who finds it. The belief in the luck of four-leaf clovers dates back to early Celtic traditions, where druids thought they could ward off evil spirits and bring protection."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following perspectives can be inferred from the passage?",
    "options": [
      {
        "id": "a",
        "text": "Four-leaf clovers are just as common as three-leaf clovers."
      },
      {
        "id": "b",
        "text": "Science completely disproves the idea that four-leaf clovers bring luck."
      },
      {
        "id": "c",
        "text": "Four-leaf clovers are rare and hold cultural significance."
      },
      {
        "id": "d",
        "text": "Searching for four-leaf clovers is a waste of time."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage highlights that four-leaf clovers are rare (1 in 5,000) and have been considered lucky throughout history, indicating their cultural significance.",
    "orderIndex": 2,
    "passageContext": "9. For centuries, the four-leaf clover has been regarded as a symbol of luck and prosperity. Unlike the common three-leaf variety of clover, which represents faith, hope, and love, the rare fourth leaf is said to bring good fortune to anyone who finds it. The belief in the luck of four-leaf clovers dates back to early Celtic traditions, where druids thought they could ward off evil spirits and bring protection."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sources would be most useful in determining the actual probability of finding a four-leaf clover?",
    "options": [
      {
        "id": "a",
        "text": "A farmer’s personal blog about clover fields"
      },
      {
        "id": "b",
        "text": "A scientific study on genetic mutations in clover plants"
      },
      {
        "id": "c",
        "text": "A folklore book about lucky symbols around the world"
      },
      {
        "id": "d",
        "text": "A newspaper article about a record-breaking four-leaf clover collection"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A scientific study on genetic mutations in clover plants would provide reliable information on how often four-leaf clovers appear and why they occur.",
    "orderIndex": 3,
    "passageContext": "9. For centuries, the four-leaf clover has been regarded as a symbol of luck and prosperity. Unlike the common three-leaf variety of clover, which represents faith, hope, and love, the rare fourth leaf is said to bring good fortune to anyone who finds it. The belief in the luck of four-leaf clovers dates back to early Celtic traditions, where druids thought they could ward off evil spirits and bring protection."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the theme of the passage?",
    "options": [
      {
        "id": "a",
        "text": "Four-leaf clovers are purely a scientific curiosity."
      },
      {
        "id": "b",
        "text": "Four-leaf clovers are rare and continue to be a symbol of luck."
      },
      {
        "id": "c",
        "text": "Only botanists should be interested in four-leaf clovers."
      },
      {
        "id": "d",
        "text": "Searching for four-leaf clovers is more important than understanding their history."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage emphasizes the rarity of four-leaf clovers and their long-standing reputation as a lucky symbol, making this the best choice.",
    "orderIndex": 4,
    "passageContext": "9. For centuries, the four-leaf clover has been regarded as a symbol of luck and prosperity. Unlike the common three-leaf variety of clover, which represents faith, hope, and love, the rare fourth leaf is said to bring good fortune to anyone who finds it. The belief in the luck of four-leaf clovers dates back to early Celtic traditions, where druids thought they could ward off evil spirits and bring protection."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements best summarizes the warning label?",
    "options": [
      {
        "id": "a",
        "text": "This medication should only be taken with food."
      },
      {
        "id": "b",
        "text": "People who experience drowsiness should avoid this medication."
      },
      {
        "id": "c",
        "text": "Do not take this medication if you have had severe allergic reactions to antihistamines."
      },
      {
        "id": "d",
        "text": "Allergy medications are unsafe for pregnant women."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The warning label states that individuals with a history of severe allergic reactions to antihistamines should not use this medication, making option C the best choice.",
    "orderIndex": 1,
    "passageContext": "10. This label appears on a box of over-the-counter allergy medication."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following words is the best synonym for the word \"commendations\" in the sentence above?",
    "options": [
      {
        "id": "a",
        "text": "Complaints"
      },
      {
        "id": "b",
        "text": "Awards"
      },
      {
        "id": "c",
        "text": "Orders"
      },
      {
        "id": "d",
        "text": "Challenges"
      }
    ],
    "correctAnswer": "b",
    "explanation": "\"Commendations\" refers to praise or formal recognition, making \"awards\" the best synonym.",
    "orderIndex": 18,
    "passageContext": "11. The firefighter received numerous commendations for her bravery during the rescue operation."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is the purpose of the passage above?",
    "options": [
      {
        "id": "a",
        "text": "To persuade people to study stained glass"
      },
      {
        "id": "b",
        "text": "To inform readers about the history and creation of stained glass"
      },
      {
        "id": "c",
        "text": "To analyze the flaws of stained glass production"
      },
      {
        "id": "d",
        "text": "To compare different styles of glasswork"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage provides factual information about the history and process of creating stained glass, making its primary purpose to inform the reader.",
    "orderIndex": 19,
    "passageContext": "12. Stained glass has been used for centuries to create intricate windows in churches, cathedrals, and homes. This form of art became especially popular during the Middle Ages, when master artisans used different colors and shapes of glass to tell religious stories. The process of making stained glass involves melting sand and other minerals, then adding metal oxides to create vibrant colors. Even today, stained glass remains a respected form of decorative art."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sources would provide the most relevant information about the financial costs of property destruction?",
    "options": [
      {
        "id": "a",
        "text": "A government report on earthquake damage assessments"
      },
      {
        "id": "b",
        "text": "A personal diary of a person affected by the earthquake"
      },
      {
        "id": "c",
        "text": "A history textbook about past natural disasters"
      },
      {
        "id": "d",
        "text": "A social media post about earthquake relief efforts"
      },
      {
        "id": "a",
        "text": "The index"
      },
      {
        "id": "b",
        "text": "The publication page"
      },
      {
        "id": "c",
        "text": "The glossary"
      },
      {
        "id": "d",
        "text": "The introduction"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The publication page, usually located at the beginning of a book, contains copyright information, including the copyright holder and the year of publication.",
    "orderIndex": 20,
    "passageContext": "13. A major earthquake recently struck a coastal city, causing widespread destruction. Researchers want to determine the total financial impact of the disaster, including the cost of rebuilding homes and businesses."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following parts of a map provides information about symbols?",
    "options": [
      {
        "id": "a",
        "text": "The legend"
      },
      {
        "id": "b",
        "text": "The index"
      },
      {
        "id": "c",
        "text": "The glossary"
      },
      {
        "id": "d",
        "text": "The scale"
      },
      {
        "id": "a",
        "text": "The appendix"
      },
      {
        "id": "b",
        "text": "The table of contents"
      },
      {
        "id": "c",
        "text": "The preface"
      },
      {
        "id": "d",
        "text": "The bibliography"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The appendix typically contains extra materials that supplement the main content, such as charts, tables, or detailed explanations.",
    "orderIndex": 21,
    "passageContext": "15. Maps use symbols to represent different features, such as roads, rivers, and cities. To understand what each symbol means, a reader should look at a specific section of the map that explains these symbols."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following textbook features should the student use?",
    "options": [
      {
        "id": "a",
        "text": "The index"
      },
      {
        "id": "b",
        "text": "The glossary"
      },
      {
        "id": "c",
        "text": "The preface"
      },
      {
        "id": "d",
        "text": "The references"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The index lists keywords along with page numbers, helping the student efficiently find information about the solar system.",
    "orderIndex": 22,
    "passageContext": "17. A student is researching the solar system for a school project. Instead of flipping through the entire textbook, the student wants to quickly locate all pages discussing the solar system."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the main purpose of the editorial?",
    "options": [
      {
        "id": "a",
        "text": "To persuade readers to support environmental laws"
      },
      {
        "id": "b",
        "text": "To explain how forests are formed"
      },
      {
        "id": "c",
        "text": "To inform readers about a new scientific discovery"
      },
      {
        "id": "d",
        "text": "To entertain readers with a story about nature"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Editorials aim to persuade readers, and this one is trying to convince people to support environmental laws.",
    "orderIndex": 23,
    "passageContext": "18. A local newspaper publishes an editorial arguing for stricter environmental laws to protect forests and wildlife. The editorial presents reasons why government officials should take action."
  },
  {
    "topicId": "ati-teas-7-reading-practice-5",
    "topicName": "Ati Teas 7 Reading Practice 5",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which word best describes Maria’s personality?",
    "options": [
      {
        "id": "a",
        "text": "Carefree"
      },
      {
        "id": "b",
        "text": "Meticulous"
      },
      {
        "id": "c",
        "text": "Indifferent"
      },
      {
        "id": "d",
        "text": "Reckless"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Maria’s careful and organized behavior suggests that she is meticulous.",
    "orderIndex": 24,
    "passageContext": "19. Every evening, Maria carefully folds her clothes before placing them in the laundry basket. She always arranges her books in alphabetical order and double-checks that her alarm is set before going to bed."
  }
];

async function upload5() {
  try {
    console.log('Starting to upload ati-teas-7-reading-practice-5 questions...');
    await db.insert(questions).values(atiteas7readingpractice5Questions);
    console.log(`Successfully uploaded ${atiteas7readingpractice5Questions.length} questions to ati-teas-7-reading-practice-5`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-reading-practice-5 questions:', error);
    await pool.end();
  }
}

upload5();