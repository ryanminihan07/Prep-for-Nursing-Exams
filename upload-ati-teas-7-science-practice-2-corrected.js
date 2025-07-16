import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7sciencepractice2Questions = [
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following correctly describes the function of the salivary glands?",
    "options": [
      {
        "id": "a",
        "text": "They produce bile to aid in digestion."
      },
      {
        "id": "b",
        "text": "They secrete saliva, which contains enzymes to help break down food."
      },
      {
        "id": "c",
        "text": "They regulate the body's metabolism and hormone production."
      },
      {
        "id": "d",
        "text": "They absorb nutrients from digested food."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Salivary glands produce saliva, which contains enzymes like amylase that aid in the breakdown of carbohydrates. The major salivary glands include the parotid, sublingual, and submandibular glands.",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the primary role of the kidneys in maintaining homeostasis?",
    "options": [
      {
        "id": "a",
        "text": "Producing insulin to regulate blood sugar levels"
      },
      {
        "id": "b",
        "text": "Filtering waste and excess fluids from the blood"
      },
      {
        "id": "c",
        "text": "Breaking down food particles for digestion"
      },
      {
        "id": "d",
        "text": "Transporting oxygen to different parts of the body"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The kidneys help maintain homeostasis by filtering waste, excess fluids, and electrolytes from the blood, regulating blood pressure through renin production, and maintaining acid-base balance.",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which unit of measurement is used to express the mass of an object?",
    "options": [
      {
        "id": "a",
        "text": "Meter (m)"
      },
      {
        "id": "b",
        "text": "Kilogram (kg)"
      },
      {
        "id": "c",
        "text": "Liter (L)"
      },
      {
        "id": "d",
        "text": "Second (s)"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The kilogram (kg) is the SI unit for mass, used to measure the amount of matter in an object.",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A scientist monitors the pH level of a river over several months. This data would be most useful in analyzing:",
    "options": [
      {
        "id": "a",
        "text": "The number of fish species in the river"
      },
      {
        "id": "b",
        "text": "The effect of pollution on water quality"
      },
      {
        "id": "c",
        "text": "The movement of water currents"
      },
      {
        "id": "d",
        "text": "The speed at which water evaporates"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Monitoring pH levels helps scientists assess the impact of pollution on water quality and aquatic life. Acidic or alkaline water conditions can indicate contamination.",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the molecular formula for carbon dioxide?",
    "options": [
      {
        "id": "a",
        "text": "H₂O"
      },
      {
        "id": "b",
        "text": "CO₂"
      },
      {
        "id": "c",
        "text": "O₂"
      },
      {
        "id": "d",
        "text": "CH₄"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The chemical formula for carbon dioxide is CO₂, meaning it consists of one carbon atom and two oxygen atoms.",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the largest internal organ in the human body?",
    "options": [
      {
        "id": "a",
        "text": "Brain"
      },
      {
        "id": "b",
        "text": "Liver"
      },
      {
        "id": "c",
        "text": "Stomach"
      },
      {
        "id": "d",
        "text": "Lungs"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The liver is the largest internal organ and plays essential roles in metabolism, detoxification, and digestion.",
    "orderIndex": 6
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the role of tendons?",
    "options": [
      {
        "id": "a",
        "text": "They connect bones to other bones."
      },
      {
        "id": "b",
        "text": "They attach muscles to bones."
      },
      {
        "id": "c",
        "text": "They produce synovial fluid in joints."
      },
      {
        "id": "d",
        "text": "They facilitate nerve signal transmission."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Tendons are strong connective tissues that attach muscles to bones, enabling movement.",
    "orderIndex": 7
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What type of RNA carries genetic instructions from DNA to the ribosome for protein synthesis?",
    "options": [
      {
        "id": "a",
        "text": "rRNA"
      },
      {
        "id": "b",
        "text": "mRNA"
      },
      {
        "id": "c",
        "text": "tRNA"
      },
      {
        "id": "d",
        "text": "snRNA"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Messenger RNA (mRNA) carries genetic information from the DNA in the nucleus to the ribosome, where proteins are synthesized.",
    "orderIndex": 8
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which part of the brain is responsible for regulating involuntary breathing?",
    "options": [
      {
        "id": "a",
        "text": "Cerebrum"
      },
      {
        "id": "b",
        "text": "Medulla oblongata"
      },
      {
        "id": "c",
        "text": "Cerebellum"
      },
      {
        "id": "d",
        "text": "Hippocampus"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The medulla oblongata controls involuntary functions like breathing and heart rate, ensuring the body maintains oxygen and carbon dioxide balance.",
    "orderIndex": 9
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the term for the process by which ribosomes synthesize proteins from mRNA?",
    "options": [
      {
        "id": "a",
        "text": "Replication"
      },
      {
        "id": "b",
        "text": "Transcription"
      },
      {
        "id": "c",
        "text": "Translation"
      },
      {
        "id": "d",
        "text": "Mutation"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Translation is the process where ribosomes use the genetic code in mRNA to assemble amino acids into proteins.",
    "orderIndex": 10
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is a function of the lymphatic system?",
    "options": [
      {
        "id": "a",
        "text": "Pumping oxygen-rich blood to tissues"
      },
      {
        "id": "b",
        "text": "Filtering pathogens and toxins from the body"
      },
      {
        "id": "c",
        "text": "Breaking down food in the stomach"
      },
      {
        "id": "d",
        "text": "Producing insulin to regulate blood sugar"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The lymphatic system plays a key role in immunity by filtering out harmful substances and returning excess fluid to the bloodstream.",
    "orderIndex": 11
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A scientist studying bacterial resistance notices that some bacteria survive antibiotic treatment by altering their DNA. What process most likely caused this change?",
    "options": [
      {
        "id": "a",
        "text": "Transcription"
      },
      {
        "id": "b",
        "text": "Translation"
      },
      {
        "id": "c",
        "text": "Mutation"
      },
      {
        "id": "d",
        "text": "Osmosis"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Mutation is a change in the DNA sequence, which can lead to antibiotic resistance in bacteria by altering protein functions.",
    "orderIndex": 12
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best explains why the heart has four chambers?",
    "options": [
      {
        "id": "a",
        "text": "To separate oxygenated and deoxygenated blood for efficient circulation"
      },
      {
        "id": "b",
        "text": "To store excess blood before it is pumped through the body"
      },
      {
        "id": "c",
        "text": "To filter blood and remove toxins"
      },
      {
        "id": "d",
        "text": "To create electrical signals for nerve function"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The heart’s four chambers (two atria and two ventricles) separate oxygen-rich and oxygen-poor blood, ensuring efficient circulation.",
    "orderIndex": 13
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the primary function of platelets in the blood?",
    "options": [
      {
        "id": "a",
        "text": "Carrying oxygen to cells"
      },
      {
        "id": "b",
        "text": "Fighting infections"
      },
      {
        "id": "c",
        "text": "Clotting blood to prevent excessive bleeding"
      },
      {
        "id": "d",
        "text": "Transporting hormones"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Platelets help in blood clotting by forming plugs at injury sites, preventing excessive bleeding.",
    "orderIndex": 14
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A farmer applies a fertilizer high in nitrogen to a field. What is the most likely effect on the plants?",
    "options": [
      {
        "id": "a",
        "text": "Increased root growth but no effect on leaves"
      },
      {
        "id": "b",
        "text": "Enhanced leaf and stem growth"
      },
      {
        "id": "c",
        "text": "Reduced ability to photosynthesize"
      },
      {
        "id": "d",
        "text": "Decreased uptake of water from the soil"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Nitrogen is essential for producing chlorophyll and proteins, promoting healthy leaf and stem development.",
    "orderIndex": 15
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes an example of homeostasis?",
    "options": [
      {
        "id": "a",
        "text": "A dog panting to cool down on a hot day"
      },
      {
        "id": "b",
        "text": "A plant absorbing water through its roots"
      },
      {
        "id": "c",
        "text": "A fish swimming to find food"
      },
      {
        "id": "d",
        "text": "A person digesting a meal"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Homeostasis is the body's ability to maintain stable internal conditions. Panting helps regulate body temperature by releasing heat.",
    "orderIndex": 16
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of these is an example of a renewable energy source?",
    "options": [
      {
        "id": "a",
        "text": "Natural gas"
      },
      {
        "id": "b",
        "text": "Coal"
      },
      {
        "id": "c",
        "text": "Solar power"
      },
      {
        "id": "d",
        "text": "Nuclear energy"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Solar power is renewable because it comes from the sun, which provides a continuous and sustainable energy source.",
    "orderIndex": 17
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the main function of mitochondria in a cell?",
    "options": [
      {
        "id": "a",
        "text": "Storing genetic information"
      },
      {
        "id": "b",
        "text": "Producing energy (ATP) through cellular respiration"
      },
      {
        "id": "c",
        "text": "Controlling the movement of substances in and out of the cell"
      },
      {
        "id": "d",
        "text": "Synthesizing proteins"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Mitochondria are the \"powerhouses\" of the cell, converting glucose into ATP through cellular respiration to provide energy.",
    "orderIndex": 18
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A researcher measures the pH of three different solutions: one has a pH of 3, another has a pH of 7, and the last has a pH of 10. Which statement is correct?",
    "options": [
      {
        "id": "a",
        "text": "The solution with pH 3 is acidic."
      },
      {
        "id": "b",
        "text": "The solution with pH 7 is strongly acidic."
      },
      {
        "id": "c",
        "text": "The solution with pH 10 is neutral."
      },
      {
        "id": "d",
        "text": "The solution with pH 3 is basic."
      }
    ],
    "correctAnswer": "a",
    "explanation": "A pH of 3 is acidic, a pH of 7 is neutral, and a pH above 7 is basic or alkaline.",
    "orderIndex": 19
  },
  {
    "topicId": "ati-teas-7-science-practice-2",
    "topicName": "Ati Teas 7 Science Practice 2",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the role of hemoglobin in red blood cells?",
    "options": [
      {
        "id": "a",
        "text": "To fight infections"
      },
      {
        "id": "b",
        "text": "To transport oxygen throughout the body"
      },
      {
        "id": "c",
        "text": "To help blood clot"
      },
      {
        "id": "d",
        "text": "To regulate blood sugar levels"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Hemoglobin binds to oxygen in the lungs and carries it through the bloodstream to tissues that need it for energy production.",
    "orderIndex": 20
  }
];

async function upload2() {
  try {
    console.log('Starting to upload ati-teas-7-science-practice-2 questions...');
    await db.insert(questions).values(atiteas7sciencepractice2Questions);
    console.log(`Successfully uploaded ${atiteas7sciencepractice2Questions.length} questions to ati-teas-7-science-practice-2`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-science-practice-2 questions:', error);
    await pool.end();
  }
}

upload2();