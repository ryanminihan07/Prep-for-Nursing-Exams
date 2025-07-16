import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const sciencePractice3Questions = [
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following correctly identifies the two primary divisions of the nervous system?',
    options: [
      { id: 'a', text: 'Autonomic nervous system and sensory nervous system' },
      { id: 'b', text: 'Peripheral nervous system and autonomic nervous system' },
      { id: 'c', text: 'Central nervous system and peripheral nervous system' },
      { id: 'd', text: 'Somatic nervous system and central nervous system' }
    ],
    correctAnswer: 'c',
    explanation: 'The nervous system is divided into the Central Nervous System (CNS), which includes the brain and spinal cord, and the Peripheral Nervous System (PNS), which connects the CNS to the rest of the body.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'easy',
    questionText: 'What is the term for a straight-line measurement passing through the center of a spherical cell?',
    options: [
      { id: 'a', text: 'Circumference' },
      { id: 'b', text: 'Diameter' },
      { id: 'c', text: 'Radius' },
      { id: 'd', text: 'Volume' }
    ],
    correctAnswer: 'b',
    explanation: 'The diameter is the full length of a straight line passing through the center of a circle or sphere. In contrast, the radius is half this length.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which ion binds to troponin to initiate muscle contraction?',
    options: [
      { id: 'a', text: 'Sodium' },
      { id: 'b', text: 'Potassium' },
      { id: 'c', text: 'Calcium' },
      { id: 'd', text: 'Magnesium' }
    ],
    correctAnswer: 'c',
    explanation: 'Calcium ions interact with troponin, leading to muscle contraction by exposing binding sites on actin for myosin attachment.',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following microorganisms lacks metabolic processes and must replicate inside a host cell?',
    options: [
      { id: 'a', text: 'Bacteria' },
      { id: 'b', text: 'Protozoa' },
      { id: 'c', text: 'Viruses' },
      { id: 'd', text: 'Fungi' }
    ],
    correctAnswer: 'c',
    explanation: 'Viruses cannot perform independent metabolism and rely on host cells to replicate by hijacking cellular machinery.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'An atom with 12 protons has which atomic number?',
    options: [
      { id: 'a', text: '6' },
      { id: 'b', text: '12' },
      { id: 'c', text: '24' },
      { id: 'd', text: '144' }
    ],
    correctAnswer: 'b',
    explanation: 'The atomic number is determined by the number of protons in an atom\'s nucleus. An element with 12 protons has an atomic number of 12, which corresponds to magnesium.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which immune cells are responsible for producing antibodies?',
    options: [
      { id: 'a', text: 'Helper T-cells' },
      { id: 'b', text: 'Cytotoxic T-cells' },
      { id: 'c', text: 'Plasma B-cells' },
      { id: 'd', text: 'Macrophages' }
    ],
    correctAnswer: 'c',
    explanation: 'Plasma B-cells are differentiated B lymphocytes responsible for producing and releasing antibodies to combat pathogens.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which macromolecules contain both an amine and carboxyl group?',
    options: [
      { id: 'a', text: 'Nucleic acids' },
      { id: 'b', text: 'Proteins' },
      { id: 'c', text: 'Lipids' },
      { id: 'd', text: 'Polysaccharides' }
    ],
    correctAnswer: 'b',
    explanation: 'Proteins are made up of amino acids, which contain both amine (-NH2) and carboxyl (-COOH) functional groups.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'hard',
    questionText: 'Which viral enzyme enables RNA viruses to produce DNA inside a host cell?',
    options: [
      { id: 'a', text: 'Ligase' },
      { id: 'b', text: 'Reverse transcriptase' },
      { id: 'c', text: 'RNA polymerase' },
      { id: 'd', text: 'DNA helicase' }
    ],
    correctAnswer: 'b',
    explanation: 'Reverse transcriptase allows RNA viruses, such as HIV, to convert their RNA into DNA for integration into the host genome.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary function of centrosomes in animal cells?',
    options: [
      { id: 'a', text: 'Transport of vesicles' },
      { id: 'b', text: 'Microtubule organization' },
      { id: 'c', text: 'Energy production' },
      { id: 'd', text: 'DNA replication' }
    ],
    correctAnswer: 'b',
    explanation: 'Centrosomes serve as microtubule-organizing centers, playing a critical role in cell division and structural organization.',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which type of group is used as a comparison in an experiment?',
    options: [
      { id: 'a', text: 'Experimental group' },
      { id: 'b', text: 'Independent variable' },
      { id: 'c', text: 'Control group' },
      { id: 'd', text: 'Dependent variable' }
    ],
    correctAnswer: 'c',
    explanation: 'A control group does not receive the independent variable, allowing researchers to compare results and determine the effect of the experimental condition.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which component determines a person\'s genetic sequence?',
    options: [
      { id: 'a', text: 'Enzymes' },
      { id: 'b', text: 'Genes' },
      { id: 'c', text: 'Hormones' },
      { id: 'd', text: 'Carbohydrates' }
    ],
    correctAnswer: 'b',
    explanation: 'Genes consist of DNA sequences that code for proteins, determining an individual\'s genetic traits.',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What macromolecule primarily makes up the cytoskeleton?',
    options: [
      { id: 'a', text: 'Lipids' },
      { id: 'b', text: 'Proteins' },
      { id: 'c', text: 'Carbohydrates' },
      { id: 'd', text: 'Nucleic acids' }
    ],
    correctAnswer: 'b',
    explanation: 'The cytoskeleton consists of structural proteins such as actin, tubulin, and intermediate filaments, providing shape and support.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which property of water explains its ability to dissolve polar substances?',
    options: [
      { id: 'a', text: 'High heat capacity' },
      { id: 'b', text: 'Polarity of water molecules' },
      { id: 'c', text: 'Low density as a solid' },
      { id: 'd', text: 'Surface tension' }
    ],
    correctAnswer: 'b',
    explanation: 'Water\'s polarity allows it to interact with and dissolve other polar molecules and ionic compounds, making it an excellent solvent.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following conclusions is supported by the terminal velocity data?',
    options: [
      { id: 'a', text: 'Terminal velocity is independent of mass.' },
      { id: 'b', text: 'Heavier objects tend to fall faster.' },
      { id: 'c', text: 'The greater the number of filters, the slower the fall.' },
      { id: 'd', text: 'Air resistance does not affect terminal velocity.' }
    ],
    correctAnswer: 'b',
    explanation: 'The data shows that as mass increases, terminal velocity also increases, demonstrating that heavier objects fall faster due to increased gravitational force overcoming air resistance.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the function of sodium bicarbonate secreted by the pancreas?',
    options: [
      { id: 'a', text: 'Breaks down carbohydrates' },
      { id: 'b', text: 'Neutralizes stomach acid' },
      { id: 'c', text: 'Stimulates stomach contractions' },
      { id: 'd', text: 'Slows enzyme activity' }
    ],
    correctAnswer: 'b',
    explanation: 'Sodium bicarbonate neutralizes acidic chyme entering the small intestine, preventing damage to the intestinal lining and optimizing pH for enzyme function.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What imbalance leads to osteoporosis?',
    options: [
      { id: 'a', text: 'Decreased osteoblast activity while osteoclast activity remains unchanged' },
      { id: 'b', text: 'Increased osteocyte activity with reduced osteoclast function' },
      { id: 'c', text: 'Equal levels of osteoclast and osteoblast activity' },
      { id: 'd', text: 'Increased osteoblast activity with declining osteocyte function' }
    ],
    correctAnswer: 'a',
    explanation: 'Osteoporosis results from reduced osteoblast activity (bone formation) while osteoclast activity (bone resorption) continues at normal levels, leading to bone loss.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which process describes the release of a mature egg from the ovary?',
    options: [
      { id: 'a', text: 'Oogenesis' },
      { id: 'b', text: 'Ovulation' },
      { id: 'c', text: 'Fertilization' },
      { id: 'd', text: 'Menstruation' }
    ],
    correctAnswer: 'b',
    explanation: 'Ovulation is the process where a mature egg is released from an ovarian follicle, allowing for potential fertilization.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following blood vessels supplies oxygen to the heart muscle?',
    options: [
      { id: 'a', text: 'Coronary arteries' },
      { id: 'b', text: 'Pulmonary veins' },
      { id: 'c', text: 'Superior vena cava' },
      { id: 'd', text: 'Carotid arteries' }
    ],
    correctAnswer: 'a',
    explanation: 'The coronary arteries supply oxygenated blood to the heart muscle. A blockage in these arteries can lead to a myocardial infarction (heart attack) due to lack of oxygen.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following structures is found in both prokaryotic and eukaryotic cells?',
    options: [
      { id: 'a', text: 'Mitochondria' },
      { id: 'b', text: 'Nucleus' },
      { id: 'c', text: 'Cell membrane' },
      { id: 'd', text: 'Golgi apparatus' }
    ],
    correctAnswer: 'c',
    explanation: 'All cells, whether prokaryotic (bacteria) or eukaryotic (animals/plants), have a cell membrane that controls what enters and exits the cell.',
    orderIndex: 19
  },
  {
    topicId: 'ati-teas-7-science-practice-3',
    topicName: 'TEAS 7 Science Practice 3',
    category: 'science',
    difficulty: 'medium',
    questionText: 'In an experiment measuring osmosis, what is the dependent variable?',
    options: [
      { id: 'a', text: 'Temperature' },
      { id: 'b', text: 'Solution type' },
      { id: 'c', text: 'Time elapsed' },
      { id: 'd', text: 'Change in bag mass' }
    ],
    correctAnswer: 'd',
    explanation: 'The dependent variable is what is measured—in this case, the change in bag mass due to water movement by osmosis.',
    orderIndex: 20
  }
];

async function uploadSciencePractice3() {
  try {
    console.log('Starting to upload Science Practice 3 questions...');
    await db.insert(questions).values(sciencePractice3Questions);
    console.log(`Successfully uploaded ${sciencePractice3Questions.length} questions to Science Practice 3`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading Science Practice 3 questions:', error);
    await pool.end();
  }
}

uploadSciencePractice3();