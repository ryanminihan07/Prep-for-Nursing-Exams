import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7sciencepractice8Questions = [
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following parts of the digestive system connects directly to the stomach?",
    "options": [
      {
        "id": "a",
        "text": "Jejunum"
      },
      {
        "id": "b",
        "text": "Ileum"
      },
      {
        "id": "c",
        "text": "Esophagus"
      },
      {
        "id": "d",
        "text": "Duodenum"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The esophagus is the muscular tube that connects the throat (pharynx) to the stomach. It transports food through peristaltic movements, whereas the jejunum and ileum are parts of the small intestine, and the duodenum receives food from the stomach.",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following elements is most likely to form an anion?",
    "options": [
      {
        "id": "a",
        "text": "Sodium (Na), atomic number 11"
      },
      {
        "id": "b",
        "text": "Neon (Ne), atomic number 10"
      },
      {
        "id": "c",
        "text": "Chlorine (Cl), atomic number 17"
      },
      {
        "id": "d",
        "text": "Magnesium (Mg), atomic number 12"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Chlorine (Cl) is a nonmetal with seven valence electrons and readily gains one electron to achieve a full outer shell, forming an anion (Cl⁻). Sodium and magnesium are metals that tend to lose electrons to form cations, while neon is a noble gas and does not readily form ions.",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following structures is primarily responsible for filtering waste from the blood?",
    "options": [
      {
        "id": "a",
        "text": "Alveoli"
      },
      {
        "id": "b",
        "text": "Nephrons"
      },
      {
        "id": "c",
        "text": "Liver lobules"
      },
      {
        "id": "d",
        "text": "Pancreatic islets"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Nephrons, found in the kidneys, are the functional units responsible for filtering waste, excess water, and electrolytes from the blood to form urine. Alveoli function in gas exchange, liver lobules process toxins, and pancreatic islets regulate blood sugar.",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "In Mendelian genetics, what is the probability of two heterozygous (Gg) pea plants producing a homozygous recessive (gg) offspring?",
    "options": [
      {
        "id": "a",
        "text": "0%"
      },
      {
        "id": "b",
        "text": "25%"
      },
      {
        "id": "c",
        "text": "50%"
      },
      {
        "id": "d",
        "text": "75%"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A cross between two heterozygous (Gg) plants follows a Punnett square distribution: 25% GG, 50% Gg, and 25% gg. This means there is a 25% chance of producing a homozygous recessive (gg) offspring.",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which blood vessel carries oxygenated blood from the lungs to the heart?",
    "options": [
      {
        "id": "a",
        "text": "Pulmonary artery"
      },
      {
        "id": "b",
        "text": "Pulmonary vein"
      },
      {
        "id": "c",
        "text": "Aorta"
      },
      {
        "id": "d",
        "text": "Vena cava"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The pulmonary vein carries oxygenated blood from the lungs to the left atrium of the heart. The pulmonary artery carries deoxygenated blood to the lungs, the aorta distributes oxygenated blood to the body, and the vena cava returns deoxygenated blood to the heart.",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is an example of a hydrolysis reaction?",
    "options": [
      {
        "id": "a",
        "text": "Glucose and fructose combine to form sucrose."
      },
      {
        "id": "b",
        "text": "Water is removed to form a peptide bond between two amino acids."
      },
      {
        "id": "c",
        "text": "ATP is broken down into ADP and inorganic phosphate."
      },
      {
        "id": "d",
        "text": "Two monosaccharides link together to form a disaccharide."
      }
    ],
    "correctAnswer": "c",
    "explanation": "Hydrolysis involves breaking chemical bonds by adding water. The breakdown of ATP into ADP and phosphate releases energy and involves the addition of a water molecule. The other options describe dehydration synthesis reactions.",
    "orderIndex": 6
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the function of helper T-cells in the immune system?",
    "options": [
      {
        "id": "a",
        "text": "Directly attacking infected cells"
      },
      {
        "id": "b",
        "text": "Producing antibodies"
      },
      {
        "id": "c",
        "text": "Activating other immune cells"
      },
      {
        "id": "d",
        "text": "Engulfing pathogens"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Helper T-cells play a crucial role in the immune response by activating other immune cells, such as B-cells to produce antibodies and cytotoxic T-cells to kill infected cells. They do not directly attack pathogens or engulf them.",
    "orderIndex": 7
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following would most likely increase the solubility of a solid solute in a liquid solvent?",
    "options": [
      {
        "id": "a",
        "text": "Decreasing the temperature"
      },
      {
        "id": "b",
        "text": "Stirring the solution"
      },
      {
        "id": "c",
        "text": "Increasing the pressure"
      },
      {
        "id": "d",
        "text": "Adding more solute"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Stirring increases the rate at which solute particles dissolve by enhancing interactions between solute and solvent molecules. Increasing temperature can also enhance solubility, but increasing pressure typically affects gases more than solids.",
    "orderIndex": 8
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes why carbon is essential to life?",
    "options": [
      {
        "id": "a",
        "text": "It is the most abundant element in the Earth's crust."
      },
      {
        "id": "b",
        "text": "It forms four covalent bonds, allowing for diverse molecular structures."
      },
      {
        "id": "c",
        "text": "It is the only element that can form organic molecules."
      },
      {
        "id": "d",
        "text": "It easily loses electrons, making it highly reactive."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Carbon's ability to form four covalent bonds enables the creation of complex molecules, such as proteins, lipids, carbohydrates, and nucleic acids. While essential for life, carbon is not the most abundant element in the Earth's crust.",
    "orderIndex": 9
  },
  {
    "topicId": "ati-teas-7-science-practice-8",
    "topicName": "Ati Teas 7 Science Practice 8",
    "category": "science",
    "difficulty": "medium",
    "questionText": "If a DNA strand has the sequence 5’ TACGGTACG 3’, what would be the sequence of the complementary mRNA strand?",
    "options": [
      {
        "id": "a",
        "text": "3’ ATGCCATGC 5’"
      },
      {
        "id": "b",
        "text": "3’ UACGGAUGC 5’"
      },
      {
        "id": "c",
        "text": "3’ AUGCCUUGC 5’"
      },
      {
        "id": "d",
        "text": "3’ TAGCCTAGC 5’"
      }
    ],
    "correctAnswer": "b",
    "explanation": "In RNA transcription, adenine (A) pairs with uracil (U) instead of thymine (T), and cytosine (C) pairs with guanine (G). Thus, the complementary mRNA strand is 3’ UACGGAUGC 5’.",
    "orderIndex": 10
  }
];

async function upload8() {
  try {
    console.log('Starting to upload ati-teas-7-science-practice-8 questions...');
    await db.insert(questions).values(atiteas7sciencepractice8Questions);
    console.log(`Successfully uploaded ${atiteas7sciencepractice8Questions.length} questions to ati-teas-7-science-practice-8`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-science-practice-8 questions:', error);
    await pool.end();
  }
}

upload8();