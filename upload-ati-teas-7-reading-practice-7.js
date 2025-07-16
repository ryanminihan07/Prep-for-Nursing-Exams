import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7readingpractice7Questions = [
  {
    "topicId": "ati-teas-7-reading-practice-7",
    "topicName": "Ati Teas 7 Reading Practice 7",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following details is least relevant in a summary of the passage?",
    "options": [
      {
        "id": "a",
        "text": "Some suffragists were arrested for their protests."
      },
      {
        "id": "b",
        "text": "The 19th Amendment granted women the right to vote."
      },
      {
        "id": "c",
        "text": "Susan B. Anthony and Elizabeth Cady Stanton were advocates for women’s suffrage."
      },
      {
        "id": "d",
        "text": "The Silent Sentinels picketed the White House."
      }
    ],
    "correctAnswer": "d",
    "explanation": "While the Silent Sentinels were an important part of the movement, a summary should focus on key events and outcomes. Their protest method is a supporting detail rather than a central point in the passage.",
    "orderIndex": 1,
    "passageContext": "1. In the early 20th century, women in the United States fought tirelessly for the right to vote. The suffrage movement had gained momentum in the 1800s, with advocates like Susan B. Anthony and Elizabeth Cady Stanton leading protests and campaigns. By the early 1900s, organizations like the National Woman’s Party pushed for a constitutional amendment guaranteeing women’s voting rights."
  },
  {
    "topicId": "ati-teas-7-reading-practice-7",
    "topicName": "Ati Teas 7 Reading Practice 7",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What can be inferred about why chameleons change to a darker color?",
    "options": [
      {
        "id": "a",
        "text": "To attract mates"
      },
      {
        "id": "b",
        "text": "To blend into their environment"
      },
      {
        "id": "c",
        "text": "To absorb more heat"
      },
      {
        "id": "d",
        "text": "To avoid predators"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage states that darker colors absorb more heat, helping chameleons regulate their body temperature. While camouflage is a well-known trait, this passage emphasizes the role of color change in thermoregulation. * 3 ripe avocados * 1 small onion, diced * 1 tomato, diced * 1 clove garlic, minced * Juice of 1 lime * Salt to taste",
    "orderIndex": 1,
    "passageContext": "2. Chameleons are known for their ability to change color, but the process is more complex than simply blending into their surroundings. Scientists have discovered that chameleons change color by altering the arrangement of specialized skin cells called iridophores. These cells contain nanocrystals that reflect light, allowing chameleons to shift between colors like green, yellow, and red."
  },
  {
    "topicId": "ati-teas-7-reading-practice-7",
    "topicName": "Ati Teas 7 Reading Practice 7",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which step in the recipe best supports the idea that lime juice helps maintain the quality of the guacamole?",
    "options": [
      {
        "id": "a",
        "text": "Cutting the avocados in half and removing the pit"
      },
      {
        "id": "b",
        "text": "Mashing the avocados with a fork"
      },
      {
        "id": "c",
        "text": "Stirring in lime juice along with other ingredients"
      },
      {
        "id": "d",
        "text": "Serving immediately with tortilla chips"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Lime juice helps prevent the avocados from browning due to oxidation. Adding it along with other ingredients is a key step in maintaining freshness and quality.",
    "orderIndex": 1,
    "passageContext": "5. Serve immediately with tortilla chips or as a topping for tacos."
  },
  {
    "topicId": "ati-teas-7-reading-practice-7",
    "topicName": "Ati Teas 7 Reading Practice 7",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements requires a source citation?",
    "options": [
      {
        "id": "a",
        "text": "Bees are responsible for pollinating many crops."
      },
      {
        "id": "b",
        "text": "Many factors contribute to bee population decline."
      },
      {
        "id": "c",
        "text": "Without bees, food production would decline significantly."
      },
      {
        "id": "d",
        "text": "Some people enjoy keeping bees as a hobby."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The claim that food production would decline significantly due to the loss of bees is a factual statement that needs evidence or statistical support from a credible source.",
    "orderIndex": 4,
    "passageContext": "4. Bees play a crucial role in ecosystems as pollinators. As they move from flower to flower collecting nectar, they transfer pollen, which helps plants reproduce. This process is essential for the growth of fruits, vegetables, and many other crops. Without bees, food production would decline significantly."
  },
  {
    "topicId": "ati-teas-7-reading-practice-7",
    "topicName": "Ati Teas 7 Reading Practice 7",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sources would be most useful to learn more about how penguins stay warm in cold climates?",
    "options": [
      {
        "id": "a",
        "text": "A documentary about Antarctica’s geography"
      },
      {
        "id": "b",
        "text": "A research article on the insulating properties of penguin feathers"
      },
      {
        "id": "c",
        "text": "A travel blog about visiting penguin habitats"
      },
      {
        "id": "d",
        "text": "A cookbook featuring seafood recipes"
      },
      {
        "id": "a",
        "text": "Bicycles have evolved over time, becoming more efficient and accessible."
      },
      {
        "id": "b",
        "text": "The Penny-Farthing was the most important bicycle ever created."
      },
      {
        "id": "c",
        "text": "Early bicycles were fun to ride but had no real purpose."
      },
      {
        "id": "d",
        "text": "Bicycles are no longer as relevant due to modern transportation."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage focuses on the evolution of bicycles and how they became more efficient and widely used. While the Penny-Farthing is mentioned, it is not the main focus. Options C and D are inaccurate based on the information given.",
    "orderIndex": 5,
    "passageContext": "5. Penguins are flightless birds uniquely adapted to life in Antarctica. Their thick feathers provide insulation against freezing temperatures, and their streamlined bodies allow them to swim efficiently. Unlike most birds, penguins spend much of their lives in the ocean, hunting for fish, squid, and krill."
  }
];

async function upload() {
  try {
    console.log('Starting to upload ati-teas-7-reading-practice-7 questions...');
    await db.insert(questions).values(atiteas7readingpractice7Questions);
    console.log(`Successfully uploaded ${atiteas7readingpractice7Questions.length} questions to ati-teas-7-reading-practice-7`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-reading-practice-7 questions:', error);
    await pool.end();
  }
}

upload();