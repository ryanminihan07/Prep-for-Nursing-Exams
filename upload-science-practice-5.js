import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const sciencePractice5Questions = [
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which organelle is primarily responsible for processing and packaging proteins and lipids for distribution within or outside the cell?',
    options: [
      { id: 'a', text: 'Golgi complex' },
      { id: 'b', text: 'Mitochondrion' },
      { id: 'c', text: 'Ribosome' },
      { id: 'd', text: 'Rough Endoplasmic Reticulum' }
    ],
    correctAnswer: 'a',
    explanation: 'The Golgi complex modifies, sorts, and packages proteins and lipids into vesicles for transport. Mitochondria generate cellular energy, ribosomes synthesize proteins, and the rough ER assists in protein synthesis.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following is the correct term for a mutation where one base in the DNA sequence is replaced by another base?',
    options: [
      { id: 'a', text: 'Deletion' },
      { id: 'b', text: 'Insertion' },
      { id: 'c', text: 'Substitution' },
      { id: 'd', text: 'Inversion' }
    ],
    correctAnswer: 'c',
    explanation: 'A substitution mutation occurs when one base in the DNA sequence is replaced by another base, potentially altering the genetic code.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the control group used for in scientific studies?',
    options: [
      { id: 'a', text: 'To establish causality by isolating the effect of an independent variable.' },
      { id: 'b', text: 'To establish the effect of a dependent variable on an independent variable.' },
      { id: 'c', text: 'To control the impact of extraneous variables on the dependent variable.' },
      { id: 'd', text: 'To control the impact of extraneous variables on the independent variable.' }
    ],
    correctAnswer: 'a',
    explanation: 'A control group serves as a baseline, helping researchers isolate the effects of the independent variable to determine causality.',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the name of the process in which an atom loses or gains electrons to form an ion?',
    options: [
      { id: 'a', text: 'Ionization' },
      { id: 'b', text: 'Oxidation' },
      { id: 'c', text: 'Reduction' },
      { id: 'd', text: 'Isotopic decay' }
    ],
    correctAnswer: 'a',
    explanation: 'Ionization is the process where an atom gains or loses electrons, leading to the formation of an ion with a net electrical charge.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which process involves the fusion of male and female gametes resulting in the formation of a zygote?',
    options: [
      { id: 'a', text: 'Oogenesis' },
      { id: 'b', text: 'Fertilization' },
      { id: 'c', text: 'Meiosis' },
      { id: 'd', text: 'Mitosis' }
    ],
    correctAnswer: 'b',
    explanation: 'Fertilization is the process in which male and female gametes merge, resulting in the formation of a zygote.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which type of lymphocyte is capable of killing tumor cells and infected cells without prior sensitization?',
    options: [
      { id: 'a', text: 'Helper T cells' },
      { id: 'b', text: 'B cells' },
      { id: 'c', text: 'Natural killer cells' },
      { id: 'd', text: 'Cytotoxic T cells' }
    ],
    correctAnswer: 'c',
    explanation: 'Natural killer (NK) cells destroy infected or tumor cells without prior sensitization and are not restricted by MHC antigens.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which factor is primarily responsible for the movement of water across cell membranes in osmosis?',
    options: [
      { id: 'a', text: 'Hydrostatic pressure of the solution.' },
      { id: 'b', text: 'Concentration of solute particles in the solution.' },
      { id: 'c', text: 'Temperature of the solution.' },
      { id: 'd', text: 'Kinetic energy of liquid water molecules.' }
    ],
    correctAnswer: 'b',
    explanation: 'Osmosis is driven by solute concentration differences, causing water to move across the membrane toward a higher solute concentration.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Neurons relay information using which combination of signals?',
    options: [
      { id: 'a', text: 'Only electrical signals' },
      { id: 'b', text: 'Only chemical signals' },
      { id: 'c', text: 'Both electrical and chemical signals' },
      { id: 'd', text: 'Only pressure-based signals' }
    ],
    correctAnswer: 'c',
    explanation: 'Neurons transmit signals using both electrical impulses (along the axon) and chemical messengers (neurotransmitters) at synapses.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which part of the nephron is primarily involved in reabsorbing essential substances like glucose, water, and ions?',
    options: [
      { id: 'a', text: 'Distal convoluted tubule' },
      { id: 'b', text: 'Proximal convoluted tubule' },
      { id: 'c', text: 'Glomerulus' },
      { id: 'd', text: 'Collecting duct' }
    ],
    correctAnswer: 'b',
    explanation: 'The proximal tubule reabsorbs most nutrients, water, and ions before further processing occurs. The distal tubule regulates ion balance, the glomerulus is for filtration, and the collecting duct regulates water balance.',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the function of the neuromuscular junction in skeletal muscle contraction?',
    options: [
      { id: 'a', text: 'To link motor neurons to muscle fibers' },
      { id: 'b', text: 'To store calcium ions for muscle contraction' },
      { id: 'c', text: 'To produce neurotransmitters for nerve signaling' },
      { id: 'd', text: 'To generate ATP for muscle activity' }
    ],
    correctAnswer: 'a',
    explanation: 'The neuromuscular junction connects motor neurons to muscle fibers, allowing nerve impulses to trigger muscle contraction. Calcium ions are stored in the sarcoplasmic reticulum, neurotransmitters are produced in neurons, and ATP is produced in mitochondria.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which structure in the ovary produces progesterone to support the endometrial lining after ovulation?',
    options: [
      { id: 'a', text: 'Corpus luteum' },
      { id: 'b', text: 'Ovarian follicles' },
      { id: 'c', text: 'Fallopian tube' },
      { id: 'd', text: 'Uterine lining' }
    ],
    correctAnswer: 'a',
    explanation: 'The corpus luteum forms after ovulation and secretes progesterone to maintain the endometrium. Follicles develop eggs but don\'t primarily produce progesterone post-ovulation.',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What term describes the beneficial microbial communities that naturally inhabit the human body?',
    options: [
      { id: 'a', text: 'Resident microbiota' },
      { id: 'b', text: 'Pathogenic microbes' },
      { id: 'c', text: 'Viral capsids' },
      { id: 'd', text: 'Parasitic organisms' }
    ],
    correctAnswer: 'a',
    explanation: 'Resident microbiota (normal flora) consists of beneficial microbes in the gut, skin, and other areas that aid in health and immunity. Pathogens cause disease, viral capsids are protein coats, and parasites harm their host.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which gland, located in the upper chest cavity, is essential for the maturation of immune T-cells?',
    options: [
      { id: 'a', text: 'Thymus' },
      { id: 'b', text: 'Adrenal gland' },
      { id: 'c', text: 'Pituitary gland' },
      { id: 'd', text: 'Pancreas' }
    ],
    correctAnswer: 'a',
    explanation: 'The thymus is a lymphoid organ where T-cells mature, essential for adaptive immunity. The adrenal glands produce hormones, the pituitary regulates hormones, and the pancreas regulates blood sugar.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following is a distinguishing feature between bacteria and archaea?',
    options: [
      { id: 'a', text: 'Archaea lack a nucleus, while bacteria have one.' },
      { id: 'b', text: 'Some bacteria perform photosynthesis, but archaea do not.' },
      { id: 'c', text: 'Archaea reproduce via spores, while bacteria reproduce by binary fission.' },
      { id: 'd', text: 'Both bacteria and archaea have identical flagellar structures.' }
    ],
    correctAnswer: 'b',
    explanation: 'Some bacteria, such as cyanobacteria, can perform photosynthesis, whereas archaea lack this ability. Neither has a nucleus, both reproduce by binary fission, and their flagella have different structures.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What process allows hemodialysis to remove waste substances from the blood?',
    options: [
      { id: 'a', text: 'Active transport' },
      { id: 'b', text: 'Diffusion' },
      { id: 'c', text: 'Osmosis' },
      { id: 'd', text: 'Endocytosis' }
    ],
    correctAnswer: 'b',
    explanation: 'In hemodialysis, diffusion allows waste products to move from the bloodstream into the dialysate based on concentration gradients. Active transport requires energy, osmosis involves water movement, and endocytosis refers to engulfing substances.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following organelles plays a crucial role in modifying, sorting, and packaging proteins and lipids?',
    options: [
      { id: 'a', text: 'Nucleus' },
      { id: 'b', text: 'Golgi apparatus' },
      { id: 'c', text: 'Lysosome' },
      { id: 'd', text: 'Mitochondrion' }
    ],
    correctAnswer: 'b',
    explanation: 'The Golgi apparatus modifies, sorts, and packages proteins and lipids received from the endoplasmic reticulum for transport to their final destinations.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the function of the smooth endoplasmic reticulum?',
    options: [
      { id: 'a', text: 'Synthesizing proteins for secretion' },
      { id: 'b', text: 'Producing lipids and detoxifying substances' },
      { id: 'c', text: 'Storing genetic material' },
      { id: 'd', text: 'Generating ATP for cellular energy' }
    ],
    correctAnswer: 'b',
    explanation: 'The smooth endoplasmic reticulum synthesizes lipids, metabolizes carbohydrates, and detoxifies harmful substances. It lacks ribosomes, unlike the rough ER.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following is the primary function of the lymphatic system?',
    options: [
      { id: 'a', text: 'Transporting oxygen to tissues' },
      { id: 'b', text: 'Filtering lymph and supporting immune function' },
      { id: 'c', text: 'Producing digestive enzymes' },
      { id: 'd', text: 'Regulating blood pressure' }
    ],
    correctAnswer: 'b',
    explanation: 'The lymphatic system filters lymph fluid, removes waste and toxins, and plays a crucial role in immune defense by housing immune cells.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which hormone is responsible for stimulating the release of glucose from the liver?',
    options: [
      { id: 'a', text: 'Insulin' },
      { id: 'b', text: 'Glucagon' },
      { id: 'c', text: 'Cortisol' },
      { id: 'd', text: 'Thyroxine' }
    ],
    correctAnswer: 'b',
    explanation: 'Glucagon is produced by the pancreas and stimulates the liver to release glucose into the bloodstream, raising blood sugar levels.',
    orderIndex: 19
  },
  {
    topicId: 'ati-teas-7-science-practice-5',
    topicName: 'TEAS 7 Science Practice 5',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the role of ribosomes in protein synthesis?',
    options: [
      { id: 'a', text: 'They transport amino acids to the site of protein synthesis' },
      { id: 'b', text: 'They provide the template for protein synthesis' },
      { id: 'c', text: 'They assemble amino acids into proteins based on mRNA instructions' },
      { id: 'd', text: 'They modify and package newly synthesized proteins' }
    ],
    correctAnswer: 'c',
    explanation: 'Ribosomes read mRNA sequences and assemble amino acids in the correct order to form proteins through the process of translation.',
    orderIndex: 20
  }
];

async function uploadSciencePractice5() {
  try {
    console.log('Starting to upload Science Practice 5 questions...');
    await db.insert(questions).values(sciencePractice5Questions);
    console.log(`Successfully uploaded ${sciencePractice5Questions.length} questions to Science Practice 5`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading Science Practice 5 questions:', error);
    await pool.end();
  }
}

uploadSciencePractice5();