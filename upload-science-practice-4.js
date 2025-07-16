import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const sciencePractice4Questions = [
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following structures is responsible for filtering waste from the blood in the kidneys?',
    options: [
      { id: 'a', text: 'Ureter' },
      { id: 'b', text: 'Nephron' },
      { id: 'c', text: 'Urethra' },
      { id: 'd', text: 'Glomerulus' }
    ],
    correctAnswer: 'd',
    explanation: 'The glomerulus is a network of capillaries in the nephron that filters waste, excess substances, and fluids from the blood to form urine.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which organelle is responsible for producing the majority of ATP in a cell?',
    options: [
      { id: 'a', text: 'Nucleus' },
      { id: 'b', text: 'Golgi apparatus' },
      { id: 'c', text: 'Mitochondrion' },
      { id: 'd', text: 'Endoplasmic reticulum' }
    ],
    correctAnswer: 'c',
    explanation: 'The mitochondria is known as the "powerhouse of the cell" because it produces ATP through cellular respiration.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What type of joint allows for movement in all directions, such as the shoulder and hip?',
    options: [
      { id: 'a', text: 'Hinge joint' },
      { id: 'b', text: 'Ball-and-socket joint' },
      { id: 'c', text: 'Pivot joint' },
      { id: 'd', text: 'Gliding joint' }
    ],
    correctAnswer: 'b',
    explanation: 'Ball-and-socket joints allow for movement in multiple directions, including rotation, making them the most flexible type of joint in the body.',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which macromolecule is primarily responsible for storing genetic information?',
    options: [
      { id: 'a', text: 'Proteins' },
      { id: 'b', text: 'Carbohydrates' },
      { id: 'c', text: 'Nucleic acids' },
      { id: 'd', text: 'Lipids' }
    ],
    correctAnswer: 'c',
    explanation: 'Nucleic acids, such as DNA and RNA, store and transmit genetic information essential for cell function and reproduction.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which type of blood vessel carries oxygenated blood away from the heart?',
    options: [
      { id: 'a', text: 'Veins' },
      { id: 'b', text: 'Capillaries' },
      { id: 'c', text: 'Arteries' },
      { id: 'd', text: 'Venules' }
    ],
    correctAnswer: 'c',
    explanation: 'Arteries carry oxygen-rich blood away from the heart to supply the body\'s tissues, while veins return deoxygenated blood to the heart.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which process allows water molecules to move across a semipermeable membrane from an area of lower solute concentration to an area of higher solute concentration?',
    options: [
      { id: 'a', text: 'Diffusion' },
      { id: 'b', text: 'Osmosis' },
      { id: 'c', text: 'Active transport' },
      { id: 'd', text: 'Endocytosis' }
    ],
    correctAnswer: 'b',
    explanation: 'Osmosis is the passive movement of water molecules across a membrane to balance solute concentrations on both sides.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary function of hemoglobin in red blood cells?',
    options: [
      { id: 'a', text: 'To break down glucose for energy' },
      { id: 'b', text: 'To transport oxygen throughout the body' },
      { id: 'c', text: 'To aid in blood clotting' },
      { id: 'd', text: 'To fight infections' }
    ],
    correctAnswer: 'b',
    explanation: 'Hemoglobin is a protein in red blood cells that binds to oxygen in the lungs and transports it to tissues throughout the body.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which part of the brain controls involuntary functions such as heart rate and breathing?',
    options: [
      { id: 'a', text: 'Cerebrum' },
      { id: 'b', text: 'Cerebellum' },
      { id: 'c', text: 'Medulla oblongata' },
      { id: 'd', text: 'Hypothalamus' }
    ],
    correctAnswer: 'c',
    explanation: 'The medulla oblongata is part of the brainstem and regulates essential involuntary functions, including heart rate and respiration.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary role of the large intestine in digestion?',
    options: [
      { id: 'a', text: 'Breaking down proteins' },
      { id: 'b', text: 'Absorbing nutrients' },
      { id: 'c', text: 'Absorbing water and forming feces' },
      { id: 'd', text: 'Producing digestive enzymes' }
    ],
    correctAnswer: 'c',
    explanation: 'The large intestine absorbs water from undigested food and compacts waste into feces for elimination.',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following hormones helps regulate blood sugar levels by promoting the uptake of glucose into cells?',
    options: [
      { id: 'a', text: 'Glucagon' },
      { id: 'b', text: 'Insulin' },
      { id: 'c', text: 'Cortisol' },
      { id: 'd', text: 'Adrenaline' }
    ],
    correctAnswer: 'b',
    explanation: 'Insulin is a hormone produced by the pancreas that lowers blood sugar levels by facilitating glucose uptake into cells for energy storage.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following correctly describes the function of enzymes in biological systems?',
    options: [
      { id: 'a', text: 'Enzymes act as reactants in chemical reactions.' },
      { id: 'b', text: 'Enzymes speed up chemical reactions by lowering activation energy.' },
      { id: 'c', text: 'Enzymes are permanently changed after catalyzing a reaction.' },
      { id: 'd', text: 'Enzymes increase activation energy to slow down reactions.' }
    ],
    correctAnswer: 'b',
    explanation: 'Enzymes are biological catalysts that speed up chemical reactions by lowering the activation energy required for the reaction to occur. They remain unchanged after catalysis and can be reused multiple times.',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the role of innate immunity in the body?',
    options: [
      { id: 'a', text: 'It provides long-term, specific protection against pathogens.' },
      { id: 'b', text: 'It includes physical and chemical barriers that provide immediate defense.' },
      { id: 'c', text: 'It produces antibodies that specifically target pathogens.' },
      { id: 'd', text: 'It only activates when adaptive immunity fails.' }
    ],
    correctAnswer: 'b',
    explanation: 'Innate immunity serves as the body\'s first line of defense against pathogens. It consists of physical barriers and cellular responses that respond immediately in a non-specific manner.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary function of osmosis in biological systems?',
    options: [
      { id: 'a', text: 'To facilitate the movement of ions across cell membranes.' },
      { id: 'b', text: 'To balance water levels by moving water molecules through a selectively permeable membrane.' },
      { id: 'c', text: 'To transport large molecules into cells through endocytosis.' },
      { id: 'd', text: 'To generate ATP for cellular energy.' }
    ],
    correctAnswer: 'b',
    explanation: 'Osmosis is a process where water moves across a selectively permeable membrane from an area of lower solute concentration to an area of higher solute concentration.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following is an example of a chemical change?',
    options: [
      { id: 'a', text: 'Melting of ice' },
      { id: 'b', text: 'Rusting of iron' },
      { id: 'c', text: 'Dissolving sugar in water' },
      { id: 'd', text: 'Cutting a piece of paper' }
    ],
    correctAnswer: 'b',
    explanation: 'A chemical change results in the formation of new substances with different chemical properties. Rusting of iron is a chemical change because iron reacts with oxygen to form iron oxide.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which part of the plant cell contains the pigment responsible for photosynthesis?',
    options: [
      { id: 'a', text: 'Nucleus' },
      { id: 'b', text: 'Mitochondria' },
      { id: 'c', text: 'Chloroplast' },
      { id: 'd', text: 'Endoplasmic Reticulum' }
    ],
    correctAnswer: 'c',
    explanation: 'Photosynthesis occurs in the chloroplasts, which contain chlorophyll—a green pigment that captures light energy to convert carbon dioxide and water into glucose.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'How do vaccines help the immune system fight infections?',
    options: [
      { id: 'a', text: 'By introducing fully active pathogens to the body.' },
      { id: 'b', text: 'By providing pre-made antibodies that attack pathogens.' },
      { id: 'c', text: 'By exposing the body to a weakened or inactive form of the pathogen to trigger an immune response.' },
      { id: 'd', text: 'By preventing the production of immune cells.' }
    ],
    correctAnswer: 'c',
    explanation: 'Vaccines contain weakened or inactivated pathogens that stimulate the immune system to produce antibodies and memory cells without causing the actual disease.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the function of the respiratory system?',
    options: [
      { id: 'a', text: 'To circulate blood throughout the body.' },
      { id: 'b', text: 'To exchange gases (oxygen and carbon dioxide) between the body and the environment.' },
      { id: 'c', text: 'To filter waste products from the blood.' },
      { id: 'd', text: 'To break down food into nutrients for absorption.' }
    ],
    correctAnswer: 'b',
    explanation: 'The respiratory system is responsible for gas exchange, bringing oxygen into the body and removing carbon dioxide through the lungs.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following is a characteristic of acids?',
    options: [
      { id: 'a', text: 'They have a pH greater than 7.' },
      { id: 'b', text: 'They feel slippery to the touch.' },
      { id: 'c', text: 'They donate protons (H+) in solution.' },
      { id: 'd', text: 'They turn red litmus paper blue.' }
    ],
    correctAnswer: 'c',
    explanation: 'Acids are substances that donate protons (H+) in solution, have a pH less than 7, and turn blue litmus paper red.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the process of meiosis?',
    options: [
      { id: 'a', text: 'The division of somatic cells to produce identical diploid cells.' },
      { id: 'b', text: 'The division of gametes to produce genetically diverse haploid cells.' },
      { id: 'c', text: 'The replication of DNA without cell division.' },
      { id: 'd', text: 'The fusion of two gametes to form a zygote.' }
    ],
    correctAnswer: 'b',
    explanation: 'Meiosis is the process by which gametes (sex cells) are produced, resulting in four genetically diverse haploid cells from one diploid parent cell.',
    orderIndex: 19
  },
  {
    topicId: 'ati-teas-7-science-practice-4',
    topicName: 'TEAS 7 Science Practice 4',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary function of the circulatory system?',
    options: [
      { id: 'a', text: 'To digest food and absorb nutrients.' },
      { id: 'b', text: 'To transport oxygen, nutrients, and waste products throughout the body.' },
      { id: 'c', text: 'To produce hormones that regulate body functions.' },
      { id: 'd', text: 'To provide structural support for the body.' }
    ],
    correctAnswer: 'b',
    explanation: 'The circulatory system transports oxygen, nutrients, hormones, and waste products throughout the body via blood circulation.',
    orderIndex: 20
  }
];

async function uploadSciencePractice4() {
  try {
    console.log('Starting to upload Science Practice 4 questions...');
    await db.insert(questions).values(sciencePractice4Questions);
    console.log(`Successfully uploaded ${sciencePractice4Questions.length} questions to Science Practice 4`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading Science Practice 4 questions:', error);
    await pool.end();
  }
}

uploadSciencePractice4();