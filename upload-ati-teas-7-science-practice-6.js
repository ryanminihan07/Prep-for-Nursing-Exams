import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7sciencepractice6Questions = [
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Terminal Velocity Experiment",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "01",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "74",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "99",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "48",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "02",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "04",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "00",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "50",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "01",
    "options": [],
    "correctAnswer": "",
    "explanation": "",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "80",
    "options": [
      {
        "id": "a",
        "text": "Terminal velocity occurs when gravitational force equals air resistance."
      },
      {
        "id": "b",
        "text": "Heavier objects require more time to reach terminal velocity."
      },
      {
        "id": "c",
        "text": "As the number of filters increases, the terminal velocity decreases."
      },
      {
        "id": "d",
        "text": "Objects with greater mass fall faster than lighter ones."
      }
    ],
    "correctAnswer": "d",
    "explanation": "Terminal velocity is the maximum speed an object reaches when falling through a fluid, where gravitational force and air resistance balance. The data show that as mass increases, terminal velocity also increases, supporting the conclusion that heavier objects fall faster than lighter ones.",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following correctly identifies the two main divisions of the nervous system?",
    "options": [
      {
        "id": "a",
        "text": "Autonomic nervous system and central nervous system"
      },
      {
        "id": "b",
        "text": "Peripheral nervous system and central nervous system"
      },
      {
        "id": "c",
        "text": "Peripheral nervous system and somatic nervous system"
      },
      {
        "id": "d",
        "text": "Autonomic nervous system and somatic nervous system"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The nervous system is divided into the central nervous system (CNS), which includes the brain and spinal cord, and the peripheral nervous system (PNS), which consists of all nerves outside the CNS.",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A myocardial infarction results from a blockage in which of the following blood vessels?",
    "options": [
      {
        "id": "a",
        "text": "Pulmonary artery"
      },
      {
        "id": "b",
        "text": "Aorta"
      },
      {
        "id": "c",
        "text": "Vena cava"
      },
      {
        "id": "d",
        "text": "Coronary artery"
      }
    ],
    "correctAnswer": "d",
    "explanation": "A myocardial infarction, or heart attack, occurs when blood flow to the heart muscle is obstructed, typically due to plaque buildup in the coronary arteries.",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which endocrine organ regulates milk production after childbirth?",
    "options": [
      {
        "id": "a",
        "text": "Thyroid gland"
      },
      {
        "id": "b",
        "text": "Pituitary gland"
      },
      {
        "id": "c",
        "text": "Adrenal glands"
      },
      {
        "id": "d",
        "text": "Ovaries"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The pituitary gland secretes prolactin, the hormone responsible for stimulating milk production in the mammary glands.",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Why is nitrogen gas highly stable?",
    "options": [
      {
        "id": "a",
        "text": "It forms ionic bonds."
      },
      {
        "id": "b",
        "text": "It has triple covalent bonds."
      },
      {
        "id": "c",
        "text": "It undergoes resonance bonding."
      },
      {
        "id": "d",
        "text": "It forms hydrogen bonds."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Nitrogen gas (N₂) consists of two nitrogen atoms held together by a strong triple covalent bond, making it highly stable and resistant to breaking apart.",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "In a plant species where fuzzy leaves (F) are dominant over smooth leaves (f), which cross will produce only offspring with smooth leaves?",
    "options": [
      {
        "id": "a",
        "text": "ff × ff"
      },
      {
        "id": "b",
        "text": "Ff × Ff"
      },
      {
        "id": "c",
        "text": "Ff × ff"
      },
      {
        "id": "d",
        "text": "FF × FF"
      }
    ],
    "correctAnswer": "a",
    "explanation": "To produce only smooth-leafed offspring, both parents must carry only the recessive allele (ff). Since the allele for smooth leaves is recessive, only plants with two copies of the ‘f’ allele (ff) will exhibit this trait. In contrast, crosses involving F (dominant allele) will result in at least some fuzzy-leafed offspring.",
    "orderIndex": 6
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following laboratory techniques is best suited for separating DNA fragments based on size?",
    "options": [
      {
        "id": "a",
        "text": "Filtration"
      },
      {
        "id": "b",
        "text": "Spectrophotometry"
      },
      {
        "id": "c",
        "text": "Titration"
      },
      {
        "id": "d",
        "text": "Electrophoresis"
      }
    ],
    "correctAnswer": "d",
    "explanation": "Gel electrophoresis is the standard method for separating DNA fragments by size. DNA molecules are placed in a gel matrix and subjected to an electric field, causing them to migrate based on their charge and size. Smaller fragments travel faster and farther through the gel, allowing for size-based separation. This technique is widely used in genetics, forensics, and molecular biology research.",
    "orderIndex": 7
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following ions binds to the troponin complex, initiating muscle contraction?",
    "options": [
      {
        "id": "a",
        "text": "Sodium"
      },
      {
        "id": "b",
        "text": "Potassium"
      },
      {
        "id": "c",
        "text": "Calcium"
      },
      {
        "id": "d",
        "text": "Phosphorus"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Muscle contraction is triggered when calcium ions (Ca²⁺) bind to the troponin complex on actin filaments. This binding causes a conformational change that exposes the active sites on actin, allowing myosin heads to attach and generate movement. The release of calcium from the sarcoplasmic reticulum is regulated by nerve impulses, ensuring precise muscle function.",
    "orderIndex": 8
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "In a hypertonic solution, water flows out of a cell through aquaporins. This process is best described as:",
    "options": [
      {
        "id": "a",
        "text": "Osmosis"
      },
      {
        "id": "b",
        "text": "Diffusion"
      },
      {
        "id": "c",
        "text": "Facilitated diffusion"
      },
      {
        "id": "d",
        "text": "Active transport"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Osmosis is the movement of water across a selectively permeable membrane from an area of lower solute concentration to an area of higher solute concentration. In a hypertonic solution, the extracellular environment has a higher solute concentration than the cell's interior, causing water to move out of the cell through specialized channels called aquaporins. This can lead to cell shrinkage, known as crenation in animal cells or plasmolysis in plant cells.",
    "orderIndex": 9
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the role of a catalyst in a chemical reaction?",
    "options": [
      {
        "id": "a",
        "text": "It increases the reaction speed by lowering activation energy."
      },
      {
        "id": "b",
        "text": "It increases the amount of product formed."
      },
      {
        "id": "c",
        "text": "It changes the equilibrium point of the reaction."
      },
      {
        "id": "d",
        "text": "It provides additional reactants to the reaction."
      }
    ],
    "correctAnswer": "a",
    "explanation": "A catalyst speeds up a chemical reaction by lowering its activation energy—the minimum energy required for reactants to transform into products. However, a catalyst does not alter the equilibrium or the overall yield of the reaction. Enzymes, which are biological catalysts, function similarly by increasing reaction rates in biological systems.",
    "orderIndex": 10
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the role of osteoclasts in bone remodeling?",
    "options": [
      {
        "id": "a",
        "text": "They synthesize collagen and deposit calcium phosphate."
      },
      {
        "id": "b",
        "text": "They break down bone matrix, releasing minerals into the bloodstream."
      },
      {
        "id": "c",
        "text": "They maintain bone structure by filling in microscopic fractures."
      },
      {
        "id": "d",
        "text": "They inhibit the activity of osteoblasts to regulate bone density."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Osteoclasts are responsible for bone resorption, a process in which they break down bone tissue to release stored minerals, such as calcium and phosphate, into the bloodstream. This activity is balanced by osteoblasts, which build new bone. In osteoporosis, osteoclast activity continues as normal while osteoblast activity declines, leading to bone loss.",
    "orderIndex": 11
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following determines the identity of an element?",
    "options": [
      {
        "id": "a",
        "text": "The number of neutrons in the nucleus"
      },
      {
        "id": "b",
        "text": "The total number of electrons in the atom"
      },
      {
        "id": "c",
        "text": "The number of protons in the nucleus"
      },
      {
        "id": "d",
        "text": "The ratio of protons to neutrons"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The atomic number, which corresponds to the number of protons in an atom’s nucleus, uniquely identifies an element. While the number of neutrons can vary (leading to",
    "orderIndex": 12
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following natural events is least likely to generate a tsunami?",
    "options": [
      {
        "id": "a",
        "text": "An undersea volcanic eruption"
      },
      {
        "id": "b",
        "text": "A landslide into the ocean"
      },
      {
        "id": "c",
        "text": "A strong hurricane"
      },
      {
        "id": "d",
        "text": "A large underwater earthquake"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Tsunamis are typically triggered by sudden disturbances in large bodies of water, such as undersea earthquakes, volcanic eruptions, or landslides. Hurricanes, while capable of causing coastal flooding, do not displace large volumes of water in the same way and thus are not a direct cause of tsunamis.",
    "orderIndex": 13
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following distinguishes viruses from bacteria?",
    "options": [
      {
        "id": "a",
        "text": "Viruses have cell walls, while bacteria do not."
      },
      {
        "id": "b",
        "text": "Viruses rely on host cells to replicate, while bacteria reproduce independently."
      },
      {
        "id": "c",
        "text": "Viruses contain both DNA and RNA, while bacteria contain only RNA."
      },
      {
        "id": "d",
        "text": "Viruses can generate their own energy, while bacteria cannot."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Viruses lack the necessary cellular machinery to reproduce on their own and must infect a host cell to replicate. In contrast, bacteria are living organisms that can reproduce independently through processes like binary fission.",
    "orderIndex": 14
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "If a person's blood pH drops below normal, which of the following is most likely to occur?",
    "options": [
      {
        "id": "a",
        "text": "The kidneys will excrete more bicarbonate ions."
      },
      {
        "id": "b",
        "text": "The body will produce more carbonic acid."
      },
      {
        "id": "c",
        "text": "The respiratory system will increase breathing rate to expel CO2."
      },
      {
        "id": "d",
        "text": "The body will stop producing hydrogen ions."
      }
    ],
    "correctAnswer": "c",
    "explanation": "When blood pH drops (becomes more acidic), the body compensates by increasing respiration to expel CO2, which shifts the equilibrium in the bicarbonate buffer system to reduce the concentration of hydrogen ions and restore normal pH.",
    "orderIndex": 15
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the purpose of a Punnett square?",
    "options": [
      {
        "id": "a",
        "text": "To determine the exact DNA sequence of an organism"
      },
      {
        "id": "b",
        "text": "To predict the probability of offspring inheriting certain traits"
      },
      {
        "id": "c",
        "text": "To measure the rate of genetic mutations in a population"
      },
      {
        "id": "d",
        "text": "To identify the number of chromosomes in an organism"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A Punnett square is a tool used in genetics to predict the probability of different genotypes and phenotypes in offspring based on the genetic makeup of the parents.",
    "orderIndex": 16
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following systems is responsible for transporting oxygen and nutrients to body tissues?",
    "options": [
      {
        "id": "a",
        "text": "Nervous system"
      },
      {
        "id": "b",
        "text": "Endocrine system"
      },
      {
        "id": "c",
        "text": "Circulatory system"
      },
      {
        "id": "d",
        "text": "Digestive system"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The circulatory system, consisting of the heart, blood vessels, and blood, is responsible for transporting oxygen, nutrients, and waste products throughout the body. The heart pumps oxygenated blood to tissues and returns deoxygenated blood to the lungs for gas exchange.",
    "orderIndex": 17
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organelle is responsible for packaging and distributing proteins in a eukaryotic cell?",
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
        "text": "Ribosomes"
      },
      {
        "id": "d",
        "text": "Nucleus"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The Golgi apparatus modifies, sorts, and packages proteins and lipids for transport within the cell or for secretion outside the cell. It plays a critical role in cellular communication and function.",
    "orderIndex": 18
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A solution with a pH of 2 is considered to be which of the following?",
    "options": [
      {
        "id": "a",
        "text": "Neutral"
      },
      {
        "id": "b",
        "text": "Weakly acidic"
      },
      {
        "id": "c",
        "text": "Strongly acidic"
      },
      {
        "id": "d",
        "text": "Basic"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The pH scale measures the acidity or basicity of a solution. A pH of 7 is neutral, values below 7 are acidic, and values above 7 are basic. A pH of 2 is strongly acidic, meaning it has a high concentration of hydrogen ions (H⁺).",
    "orderIndex": 19
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is an example of a biotic factor in an ecosystem?",
    "options": [
      {
        "id": "a",
        "text": "Soil composition"
      },
      {
        "id": "b",
        "text": "Temperature"
      },
      {
        "id": "c",
        "text": "Sunlight"
      },
      {
        "id": "d",
        "text": "A population of deer"
      }
    ],
    "correctAnswer": "d",
    "explanation": "Biotic factors refer to living components of an ecosystem, such as plants, animals, fungi, and bacteria. Abiotic factors, like temperature, sunlight, and soil, are non-living components that affect the ecosystem.",
    "orderIndex": 20
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of energy transformation occurs when a roller coaster moves from the top of a hill downward?",
    "options": [
      {
        "id": "a",
        "text": "Kinetic energy to potential energy"
      },
      {
        "id": "b",
        "text": "Chemical energy to thermal energy"
      },
      {
        "id": "c",
        "text": "Electrical energy to kinetic energy"
      },
      {
        "id": "d",
        "text": "Potential energy to kinetic energy"
      }
    ],
    "correctAnswer": "d",
    "explanation": "At the top of the hill, the roller coaster has maximum potential energy due to its height. As it moves downward, this potential energy is converted into kinetic energy as it gains speed.",
    "orderIndex": 21
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is a key characteristic of bacterial reproduction?",
    "options": [
      {
        "id": "a",
        "text": "It occurs through binary fission"
      },
      {
        "id": "b",
        "text": "It requires a host cell for replication"
      },
      {
        "id": "c",
        "text": "It involves mitosis and meiosis"
      },
      {
        "id": "d",
        "text": "It only happens in the presence of oxygen"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Most bacteria reproduce asexually through binary fission, a process in which a single bacterial cell divides into two identical daughter cells. Unlike viruses, bacteria do not require a host cell to replicate.",
    "orderIndex": 22
  },
  {
    "topicId": "ati-teas-7-science-practice-6",
    "topicName": "Ati Teas 7 Science Practice 6",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following atmospheric layers contains the ozone layer?",
    "options": [
      {
        "id": "a",
        "text": "Troposphere"
      },
      {
        "id": "b",
        "text": "Stratosphere"
      },
      {
        "id": "c",
        "text": "Mesosphere"
      },
      {
        "id": "d",
        "text": "Thermosphere"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The ozone layer is found in the stratosphere, where it absorbs and protects the Earth from harmful ultraviolet (UV) radiation from the sun. This layer plays a crucial role in maintaining life on Earth.",
    "orderIndex": 23
  }
];

async function upload6() {
  try {
    console.log('Starting to upload ati-teas-7-science-practice-6 questions...');
    await db.insert(questions).values(atiteas7sciencepractice6Questions);
    console.log(`Successfully uploaded ${atiteas7sciencepractice6Questions.length} questions to ati-teas-7-science-practice-6`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-science-practice-6 questions:', error);
    await pool.end();
  }
}

upload6();