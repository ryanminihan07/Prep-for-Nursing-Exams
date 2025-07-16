import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const sciencePractice6Questions = [
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'A group of students conducted an experiment to measure how the number of stacked coffee filters affects the speed at which they reach terminal velocity. Based on the data, which conclusion is best supported by the results?',
    options: [
      { id: 'a', text: 'Terminal velocity occurs when gravitational force equals air resistance.' },
      { id: 'b', text: 'Heavier objects require more time to reach terminal velocity.' },
      { id: 'c', text: 'As the number of filters increases, the terminal velocity decreases.' },
      { id: 'd', text: 'Objects with greater mass fall faster than lighter ones.' }
    ],
    correctAnswer: 'd',
    explanation: 'Terminal velocity is the maximum speed an object reaches when falling through a fluid, where gravitational force and air resistance balance. The data show that as mass increases, terminal velocity also increases, supporting the conclusion that heavier objects fall faster than lighter ones.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following correctly identifies the two main divisions of the nervous system?',
    options: [
      { id: 'a', text: 'Autonomic nervous system and central nervous system' },
      { id: 'b', text: 'Peripheral nervous system and central nervous system' },
      { id: 'c', text: 'Peripheral nervous system and somatic nervous system' },
      { id: 'd', text: 'Autonomic nervous system and somatic nervous system' }
    ],
    correctAnswer: 'b',
    explanation: 'The nervous system is divided into the central nervous system (CNS), which includes the brain and spinal cord, and the peripheral nervous system (PNS), which consists of all nerves outside the CNS.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'A myocardial infarction results from a blockage in which of the following blood vessels?',
    options: [
      { id: 'a', text: 'Pulmonary artery' },
      { id: 'b', text: 'Aorta' },
      { id: 'c', text: 'Vena cava' },
      { id: 'd', text: 'Coronary artery' }
    ],
    correctAnswer: 'd',
    explanation: 'A myocardial infarction, or heart attack, occurs when blood flow to the heart muscle is obstructed, typically due to plaque buildup in the coronary arteries.',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which endocrine organ regulates milk production after childbirth?',
    options: [
      { id: 'a', text: 'Thyroid gland' },
      { id: 'b', text: 'Pituitary gland' },
      { id: 'c', text: 'Adrenal glands' },
      { id: 'd', text: 'Ovaries' }
    ],
    correctAnswer: 'b',
    explanation: 'The pituitary gland secretes prolactin, the hormone responsible for stimulating milk production in the mammary glands.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Why is nitrogen gas highly stable?',
    options: [
      { id: 'a', text: 'It forms ionic bonds.' },
      { id: 'b', text: 'It has triple covalent bonds.' },
      { id: 'c', text: 'It undergoes resonance bonding.' },
      { id: 'd', text: 'It forms hydrogen bonds.' }
    ],
    correctAnswer: 'b',
    explanation: 'Nitrogen gas (N₂) consists of two nitrogen atoms held together by a strong triple covalent bond, making it highly stable and resistant to breaking apart.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'In a plant species where fuzzy leaves (F) are dominant over smooth leaves (f), which cross will produce only offspring with smooth leaves?',
    options: [
      { id: 'a', text: 'ff × ff' },
      { id: 'b', text: 'Ff × Ff' },
      { id: 'c', text: 'Ff × ff' },
      { id: 'd', text: 'FF × FF' }
    ],
    correctAnswer: 'a',
    explanation: 'To produce only smooth-leafed offspring, both parents must carry only the recessive allele (ff). Since the allele for smooth leaves is recessive, only plants with two copies of the "f" allele will exhibit this trait.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following laboratory techniques is best suited for separating DNA fragments based on size?',
    options: [
      { id: 'a', text: 'Filtration' },
      { id: 'b', text: 'Spectrophotometry' },
      { id: 'c', text: 'Titration' },
      { id: 'd', text: 'Electrophoresis' }
    ],
    correctAnswer: 'd',
    explanation: 'Gel electrophoresis is the standard method for separating DNA fragments by size. DNA molecules migrate through a gel matrix based on their charge and size, with smaller fragments traveling farther.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following ions binds to the troponin complex, initiating muscle contraction?',
    options: [
      { id: 'a', text: 'Sodium' },
      { id: 'b', text: 'Potassium' },
      { id: 'c', text: 'Calcium' },
      { id: 'd', text: 'Phosphorus' }
    ],
    correctAnswer: 'c',
    explanation: 'Muscle contraction is triggered when calcium ions (Ca²⁺) bind to the troponin complex on actin filaments. This binding causes a conformational change that exposes the active sites on actin.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'In a hypertonic solution, water flows out of a cell through aquaporins. This process is best described as:',
    options: [
      { id: 'a', text: 'Osmosis' },
      { id: 'b', text: 'Diffusion' },
      { id: 'c', text: 'Facilitated diffusion' },
      { id: 'd', text: 'Active transport' }
    ],
    correctAnswer: 'a',
    explanation: 'Osmosis is the movement of water across a selectively permeable membrane from an area of lower solute concentration to an area of higher solute concentration. In a hypertonic solution, water moves out of the cell through aquaporins.',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the role of a catalyst in a chemical reaction?',
    options: [
      { id: 'a', text: 'It increases the reaction speed by lowering activation energy.' },
      { id: 'b', text: 'It increases the amount of product formed.' },
      { id: 'c', text: 'It changes the equilibrium point of the reaction.' },
      { id: 'd', text: 'It provides additional reactants to the reaction.' }
    ],
    correctAnswer: 'a',
    explanation: 'A catalyst speeds up a chemical reaction by lowering its activation energy—the minimum energy required for reactants to transform into products. However, it does not alter the equilibrium or overall yield.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the role of osteoclasts in bone remodeling?',
    options: [
      { id: 'a', text: 'They synthesize collagen and deposit calcium phosphate.' },
      { id: 'b', text: 'They break down bone matrix, releasing minerals into the bloodstream.' },
      { id: 'c', text: 'They maintain bone structure by filling in microscopic fractures.' },
      { id: 'd', text: 'They inhibit the activity of osteoblasts to regulate bone density.' }
    ],
    correctAnswer: 'b',
    explanation: 'Osteoclasts are responsible for bone resorption, breaking down bone tissue to release stored minerals, such as calcium and phosphate, into the bloodstream.',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following determines the identity of an element?',
    options: [
      { id: 'a', text: 'The number of neutrons in the nucleus' },
      { id: 'b', text: 'The total number of electrons in the atom' },
      { id: 'c', text: 'The number of protons in the nucleus' },
      { id: 'd', text: 'The ratio of protons to neutrons' }
    ],
    correctAnswer: 'c',
    explanation: 'The atomic number, which corresponds to the number of protons in an atom\'s nucleus, uniquely identifies an element. While the number of neutrons can vary, the number of protons remains constant for each element.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following natural events is least likely to generate a tsunami?',
    options: [
      { id: 'a', text: 'An undersea volcanic eruption' },
      { id: 'b', text: 'A landslide into the ocean' },
      { id: 'c', text: 'A strong hurricane' },
      { id: 'd', text: 'A large underwater earthquake' }
    ],
    correctAnswer: 'c',
    explanation: 'Tsunamis are typically triggered by sudden disturbances in large bodies of water, such as undersea earthquakes, volcanic eruptions, or landslides. Hurricanes, while capable of causing coastal flooding, do not displace large volumes of water in the same way.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the difference between bacteria and viruses?',
    options: [
      { id: 'a', text: 'Bacteria are larger than viruses and can reproduce independently.' },
      { id: 'b', text: 'Viruses contain genetic material, while bacteria do not.' },
      { id: 'c', text: 'Bacteria cause disease, while viruses are always beneficial.' },
      { id: 'd', text: 'Viruses can generate their own energy, while bacteria cannot.' }
    ],
    correctAnswer: 'a',
    explanation: 'Bacteria are living organisms that can reproduce independently and are typically larger than viruses. Viruses are non-living entities that require a host cell to replicate.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary function of the respiratory system?',
    options: [
      { id: 'a', text: 'To circulate blood throughout the body' },
      { id: 'b', text: 'To exchange gases between the body and environment' },
      { id: 'c', text: 'To filter waste products from the blood' },
      { id: 'd', text: 'To break down food into nutrients' }
    ],
    correctAnswer: 'b',
    explanation: 'The respiratory system is responsible for gas exchange, bringing oxygen into the body and removing carbon dioxide through the lungs.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following is a characteristic of ionic compounds?',
    options: [
      { id: 'a', text: 'They have low melting points' },
      { id: 'b', text: 'They conduct electricity in solid state' },
      { id: 'c', text: 'They are formed by the transfer of electrons' },
      { id: 'd', text: 'They are mostly insoluble in water' }
    ],
    correctAnswer: 'c',
    explanation: 'Ionic compounds are formed when electrons are transferred from one atom to another, creating positively and negatively charged ions that are held together by electrostatic forces.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the function of the endocrine system?',
    options: [
      { id: 'a', text: 'To transport oxygen and nutrients throughout the body' },
      { id: 'b', text: 'To regulate body functions through chemical messengers' },
      { id: 'c', text: 'To provide structural support and protection' },
      { id: 'd', text: 'To break down food for energy' }
    ],
    correctAnswer: 'b',
    explanation: 'The endocrine system regulates various body functions through the production and release of hormones, which are chemical messengers that travel through the bloodstream.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following processes occurs during photosynthesis?',
    options: [
      { id: 'a', text: 'Glucose is broken down to produce ATP' },
      { id: 'b', text: 'Carbon dioxide and water are converted into glucose and oxygen' },
      { id: 'c', text: 'Oxygen is consumed to produce carbon dioxide' },
      { id: 'd', text: 'Proteins are synthesized from amino acids' }
    ],
    correctAnswer: 'b',
    explanation: 'During photosynthesis, plants use light energy to convert carbon dioxide and water into glucose and oxygen. This process is the opposite of cellular respiration.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary function of the immune system?',
    options: [
      { id: 'a', text: 'To regulate body temperature' },
      { id: 'b', text: 'To protect the body from pathogens and foreign substances' },
      { id: 'c', text: 'To produce energy for cellular processes' },
      { id: 'd', text: 'To maintain water balance in the body' }
    ],
    correctAnswer: 'b',
    explanation: 'The immune system protects the body from pathogens, foreign substances, and abnormal cells through various defense mechanisms including white blood cells, antibodies, and other immune responses.',
    orderIndex: 19
  },
  {
    topicId: 'ati-teas-7-science-practice-6',
    topicName: 'TEAS 7 Science Practice 6',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the structure of DNA?',
    options: [
      { id: 'a', text: 'A single-stranded helix with four types of bases' },
      { id: 'b', text: 'A double-stranded helix with complementary base pairing' },
      { id: 'c', text: 'A linear chain of amino acids' },
      { id: 'd', text: 'A branched structure of carbohydrates' }
    ],
    correctAnswer: 'b',
    explanation: 'DNA has a double-stranded helical structure with two complementary strands connected by hydrogen bonds between complementary base pairs (A-T and G-C).',
    orderIndex: 20
  }
];

async function uploadSciencePractice6() {
  try {
    console.log('Starting to upload Science Practice 6 questions...');
    await db.insert(questions).values(sciencePractice6Questions);
    console.log(`Successfully uploaded ${sciencePractice6Questions.length} questions to Science Practice 6`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading Science Practice 6 questions:', error);
    await pool.end();
  }
}

uploadSciencePractice6();