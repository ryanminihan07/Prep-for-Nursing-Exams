import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7sciencepractice1Questions = [
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is an example of a negative feedback mechanism?",
    "options": [
      {
        "id": "a",
        "text": "Childbirth contractions intensifying until birth"
      },
      {
        "id": "b",
        "text": "Blood clotting at an injury site"
      },
      {
        "id": "c",
        "text": "Shivering to generate heat when body temperature drops"
      },
      {
        "id": "d",
        "text": "Milk production increasing with frequent nursing"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Negative feedback mechanisms work to restore balance by counteracting changes. Shivering generates heat to bring body temperature back to normal. Positive feedback mechanisms, like childbirth contractions and blood clotting, amplify changes.",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What organ plays the most significant role in maintaining blood glucose homeostasis?",
    "options": [
      {
        "id": "a",
        "text": "Kidney"
      },
      {
        "id": "b",
        "text": "Pancreas"
      },
      {
        "id": "c",
        "text": "Liver"
      },
      {
        "id": "d",
        "text": "Heart"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The pancreas regulates blood sugar levels by secreting insulin (to lower blood sugar) and glucagon (to raise blood sugar).",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which part of the brain is primarily responsible for regulating homeostasis?",
    "options": [
      {
        "id": "a",
        "text": "Cerebrum"
      },
      {
        "id": "b",
        "text": "Cerebellum"
      },
      {
        "id": "c",
        "text": "Hypothalamus"
      },
      {
        "id": "d",
        "text": "Medulla oblongata"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The hypothalamus controls homeostatic functions like temperature regulation, hunger, thirst, and hormone release.",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of muscle tissue is involuntary and striated?",
    "options": [
      {
        "id": "a",
        "text": "Skeletal"
      },
      {
        "id": "b",
        "text": "Cardiac"
      },
      {
        "id": "c",
        "text": "Smooth"
      },
      {
        "id": "d",
        "text": "Connective"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Cardiac muscle is found in the heart, is involuntary, and has a striated appearance. Skeletal muscle is voluntary and striated, while smooth muscle is involuntary but not striated.",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Where is the tibia in relation to the femur?",
    "options": [
      {
        "id": "a",
        "text": "Superior"
      },
      {
        "id": "b",
        "text": "Inferior"
      },
      {
        "id": "c",
        "text": "Lateral"
      },
      {
        "id": "d",
        "text": "Posterior"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The tibia (shin bone) is located below the femur in the leg, making it inferior to the femur.",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the primary function of lipids in biological systems?",
    "options": [
      {
        "id": "a",
        "text": "Carry oxygen in the blood"
      },
      {
        "id": "b",
        "text": "Store energy and provide insulation"
      },
      {
        "id": "c",
        "text": "Speed up chemical reactions"
      },
      {
        "id": "d",
        "text": "Encode genetic information"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Lipids serve as long-term energy storage, insulate the body, and make up cell membranes.",
    "orderIndex": 6
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the pH of pure water?",
    "options": [
      {
        "id": "a",
        "text": "0"
      },
      {
        "id": "b",
        "text": "4"
      },
      {
        "id": "c",
        "text": "7"
      },
      {
        "id": "d",
        "text": "14"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Pure water is neutral with a pH of 7. A pH below 7 is acidic, and a pH above 7 is basic.",
    "orderIndex": 7
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which cellular organelle is responsible for producing ATP?",
    "options": [
      {
        "id": "a",
        "text": "Nucleus"
      },
      {
        "id": "b",
        "text": "Ribosome"
      },
      {
        "id": "c",
        "text": "Mitochondrion"
      },
      {
        "id": "d",
        "text": "Golgi apparatus"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The mitochondrion is known as the \"powerhouse of the cell\" because it produces ATP, the energy currency of the cell.",
    "orderIndex": 8
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which molecule carries genetic information?",
    "options": [
      {
        "id": "a",
        "text": "Protein"
      },
      {
        "id": "b",
        "text": "RNA"
      },
      {
        "id": "c",
        "text": "Lipid"
      },
      {
        "id": "d",
        "text": "Carbohydrate"
      }
    ],
    "correctAnswer": "b",
    "explanation": "RNA carries genetic instructions from DNA for protein synthesis.",
    "orderIndex": 9
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is an example of a physical change?",
    "options": [
      {
        "id": "a",
        "text": "Rusting of iron"
      },
      {
        "id": "b",
        "text": "Burning wood"
      },
      {
        "id": "c",
        "text": "Freezing water into ice"
      },
      {
        "id": "d",
        "text": "Digesting food"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Freezing water is a phase change and does not alter the chemical composition of water, making it a physical change.",
    "orderIndex": 10
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of bond involves the sharing of electrons between atoms?",
    "options": [
      {
        "id": "a",
        "text": "Ionic"
      },
      {
        "id": "b",
        "text": "Hydrogen"
      },
      {
        "id": "c",
        "text": "Covalent"
      },
      {
        "id": "d",
        "text": "Metallic"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Covalent bonds form when atoms share electrons, as seen in molecules like H₂O and CO₂.",
    "orderIndex": 11
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Identify the location where neurotransmitters are stored immediately prior to use.",
    "options": [
      {
        "id": "a",
        "text": "Axon terminal"
      },
      {
        "id": "b",
        "text": "Dendrites"
      },
      {
        "id": "c",
        "text": "Cell body"
      },
      {
        "id": "d",
        "text": "Synaptic cleft"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Neurotransmitters are stored in synaptic vesicles within the axon terminal. When a nerve impulse reaches the terminal, neurotransmitters are released into the synaptic cleft to communicate with the next neuron or muscle cell.",
    "orderIndex": 12
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Label the different layers of the skin, including the epidermis, dermis, and hypodermis.",
    "options": [
      {
        "id": "a",
        "text": "Epidermis, Dermis, Hypodermis"
      },
      {
        "id": "b",
        "text": "Epidermis, Subdermis, Hypodermis"
      },
      {
        "id": "c",
        "text": "Hypodermis, Epidermis, Dermis"
      },
      {
        "id": "d",
        "text": "Dermis, Hypodermis, Epidermis"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The epidermis is the outermost layer providing a barrier. The dermis is the middle layer containing connective tissues, nerves, and blood vessels. The hypodermis (subcutaneous tissue) contains fat and deeper blood vessels.",
    "orderIndex": 13
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is responsible for carrying oxygenated blood away from the heart?",
    "options": [
      {
        "id": "a",
        "text": "Veins"
      },
      {
        "id": "b",
        "text": "Arteries"
      },
      {
        "id": "c",
        "text": "Capillaries"
      },
      {
        "id": "d",
        "text": "Venules"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Arteries are blood vessels that carry oxygen-rich blood away from the heart to the rest of the body. Veins, on the other hand, carry oxygen-poor blood back to the heart. Capillaries are the small blood vessels that connect arteries and veins, facilitating the exchange of oxygen, nutrients, and waste products.",
    "orderIndex": 14
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A scientist is testing how the mass of an object affects its acceleration when a constant force is applied. What is the independent variable in this experiment?",
    "options": [
      {
        "id": "a",
        "text": "The mass of the object"
      },
      {
        "id": "b",
        "text": "The acceleration of the object"
      },
      {
        "id": "c",
        "text": "The force applied to the object"
      },
      {
        "id": "d",
        "text": "The gravitational pull acting on the object"
      }
    ],
    "correctAnswer": "a",
    "explanation": "In an experiment, the independent variable is the factor that is manipulated or changed. In this case, the scientist is changing the mass of the object to observe its effect on acceleration. The acceleration of the object is the dependent variable because it is the outcome being measured. The force applied is kept constant, and gravitational pull is not being tested.",
    "orderIndex": 15
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following organelles is responsible for breaking down cellular waste and recycling materials?",
    "options": [
      {
        "id": "a",
        "text": "Mitochondria"
      },
      {
        "id": "b",
        "text": "Golgi apparatus"
      },
      {
        "id": "c",
        "text": "Lysosome"
      },
      {
        "id": "d",
        "text": "Ribosome"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Lysosomes contain digestive enzymes that break down waste materials and cellular debris, acting as the cell's recycling center. Mitochondria produce ATP (energy) for the cell. The Golgi apparatus modifies and packages proteins for transport. Ribosomes are responsible for protein synthesis.",
    "orderIndex": 16
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes a chemical property?",
    "options": [
      {
        "id": "a",
        "text": "The boiling point of water is 100°C"
      },
      {
        "id": "b",
        "text": "Iron rusts when exposed to oxygen"
      },
      {
        "id": "c",
        "text": "Gold is a good conductor of electricity"
      },
      {
        "id": "d",
        "text": "Ice melts at 0°C"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A chemical property describes how a substance interacts with other substances to form new compounds. Rusting is a chemical reaction between iron and oxygen, forming iron oxide. Boiling and melting points, as well as electrical conductivity, are physical properties because they do not involve the formation of new substances.",
    "orderIndex": 17
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of bond involves the sharing of electron pairs between atoms?",
    "options": [
      {
        "id": "a",
        "text": "Ionic"
      },
      {
        "id": "b",
        "text": "Covalent"
      },
      {
        "id": "c",
        "text": "Metallic"
      },
      {
        "id": "d",
        "text": "Hydrogen"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Covalent bonds occur when two atoms share electrons to achieve stability, commonly seen in molecules like H₂O and CO₂. Ionic bonds involve the transfer of electrons between atoms, such as in NaCl. Metallic bonds occur between metal atoms and involve a \"sea of electrons.\" Hydrogen bonds are weak interactions between a hydrogen atom and an electronegative atom, often seen in water molecules.",
    "orderIndex": 18
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "If a patient has a heart rate of 50 beats per minute and experiences fatigue, what condition might they have?",
    "options": [
      {
        "id": "a",
        "text": "Tachycardia"
      },
      {
        "id": "b",
        "text": "Bradycardia"
      },
      {
        "id": "c",
        "text": "Hypertension"
      },
      {
        "id": "d",
        "text": "Hypotension"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Bradycardia is a condition where the heart rate is lower than normal, typically under 60 beats per minute, which can lead to fatigue and dizziness. Tachycardia is the opposite, where the heart beats too fast. Hypertension is high blood pressure, and hypotension is low blood pressure.",
    "orderIndex": 19
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following statements is TRUE about an ecosystem’s energy flow?",
    "options": [
      {
        "id": "a",
        "text": "Energy is completely recycled through the ecosystem"
      },
      {
        "id": "b",
        "text": "Energy flows in multiple directions through an ecosystem"
      },
      {
        "id": "c",
        "text": "Energy is transferred from producers to consumers to decomposers"
      },
      {
        "id": "d",
        "text": "Energy in an ecosystem is created and destroyed"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Energy flows through an ecosystem in a single direction: from producers (plants) to consumers (herbivores, carnivores) and finally to decomposers (fungi, bacteria). Unlike nutrients, energy is not recycled—it is lost as heat at each trophic level.",
    "orderIndex": 20
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following structures is primarily responsible for filtering waste from the blood?",
    "options": [
      {
        "id": "a",
        "text": "Liver"
      },
      {
        "id": "b",
        "text": "Lungs"
      },
      {
        "id": "c",
        "text": "Kidneys"
      },
      {
        "id": "d",
        "text": "Spleen"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The kidneys filter waste, excess water, and toxins from the blood, excreting them as urine. The liver helps detoxify chemicals and metabolize drugs, while the lungs expel carbon dioxide. The spleen is involved in immune function and blood cell recycling.",
    "orderIndex": 21
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following describes an endothermic reaction?",
    "options": [
      {
        "id": "a",
        "text": "Energy is released in the form of heat"
      },
      {
        "id": "b",
        "text": "The reaction absorbs heat from its surroundings"
      },
      {
        "id": "c",
        "text": "The reaction occurs without any energy change"
      },
      {
        "id": "d",
        "text": "The temperature of the system decreases without external input"
      }
    ],
    "correctAnswer": "b",
    "explanation": "In an endothermic reaction, heat is absorbed from the surroundings, causing the environment to feel cooler. Examples include photosynthesis and melting ice. In contrast, exotherm",
    "orderIndex": 22
  },
  {
    "topicId": "ati-teas-7-science-practice-1",
    "topicName": "Ati Teas 7 Science Practice 1",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes a function of white blood cells?",
    "options": [
      {
        "id": "a",
        "text": "Transporting oxygen"
      },
      {
        "id": "b",
        "text": "Clotting blood"
      },
      {
        "id": "c",
        "text": "Fighting infections"
      },
      {
        "id": "d",
        "text": "Carrying nutrients"
      }
    ],
    "correctAnswer": "c",
    "explanation": "White blood cells (leukocytes) are part of the immune system and help the body fight infections by attacking bacteria, viruses, and other pathogens. Red blood cells transport oxygen, platelets are responsible for clotting, and plasma carries nutrients and waste.",
    "orderIndex": 23
  }
];

async function upload1() {
  try {
    console.log('Starting to upload ati-teas-7-science-practice-1 questions...');
    await db.insert(questions).values(atiteas7sciencepractice1Questions);
    console.log(`Successfully uploaded ${atiteas7sciencepractice1Questions.length} questions to ati-teas-7-science-practice-1`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-science-practice-1 questions:', error);
    await pool.end();
  }
}

upload1();