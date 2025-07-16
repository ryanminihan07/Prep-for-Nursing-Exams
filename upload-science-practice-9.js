import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const sciencePractice9Questions = [
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the nature of scientific hypotheses?',
    options: [
      { id: 'a', text: 'A hypothesis is considered true until evidence suggests otherwise.' },
      { id: 'b', text: 'A hypothesis must be capable of being disproved through experimentation.' },
      { id: 'c', text: 'Once proven, a hypothesis is accepted as fact.' },
      { id: 'd', text: 'Some scientific ideas are beyond the scope of experimental testing.' }
    ],
    correctAnswer: 'b',
    explanation: 'A key principle of the scientific method is falsifiability—hypotheses must be testable in a way that allows for potential disproof. If a hypothesis cannot be falsified, it is not considered scientifically valid.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which tissue forms the inner lining of the heart and its valves?',
    options: [
      { id: 'a', text: 'Myocardium' },
      { id: 'b', text: 'Pericardium' },
      { id: 'c', text: 'Epicardium' },
      { id: 'd', text: 'Endocardium' }
    ],
    correctAnswer: 'd',
    explanation: 'The endocardium is a thin, smooth lining inside the heart chambers and valves, minimizing friction and facilitating efficient blood flow. The myocardium is the muscular layer, the pericardium is the protective sac, and the epicardium is the outermost layer.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What type of joint allows movement in multiple directions, such as the hip?',
    options: [
      { id: 'a', text: 'Hinge' },
      { id: 'b', text: 'Pivot' },
      { id: 'c', text: 'Gliding' },
      { id: 'd', text: 'Ball-and-socket' }
    ],
    correctAnswer: 'd',
    explanation: 'Ball-and-socket joints, like the hip and shoulder, allow for the widest range of motion, including rotation. Hinge joints allow movement in one plane, pivot joints allow rotational movement, and gliding joints allow sliding movements.',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which component primarily makes up the gray matter of the brain?',
    options: [
      { id: 'a', text: 'Neuron cell axons' },
      { id: 'b', text: 'Meninges' },
      { id: 'c', text: 'Corpus callosum' },
      { id: 'd', text: 'Neuron cell bodies' }
    ],
    correctAnswer: 'd',
    explanation: 'Gray matter consists largely of neuron cell bodies, which are responsible for processing and integrating information. Axons are primarily found in white matter, meninges are protective membranes, and the corpus callosum is white matter.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which nucleotide is unique to RNA?',
    options: [
      { id: 'a', text: 'Uracil' },
      { id: 'b', text: 'Thymine' },
      { id: 'c', text: 'Guanine' },
      { id: 'd', text: 'Adenine' }
    ],
    correctAnswer: 'a',
    explanation: 'Uracil replaces thymine in RNA and pairs with adenine. Thymine is found only in DNA, while guanine and adenine are present in both DNA and RNA.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'To confirm that an energy drink improves running speed in women, which test is best?',
    options: [
      { id: 'a', text: 'Repeat the test with men instead of women.' },
      { id: 'b', text: 'Use two different energy drinks and compare results.' },
      { id: 'c', text: 'Have one group run 2 miles and another 5 miles.' },
      { id: 'd', text: 'Give half the women water and the other half the energy drink.' }
    ],
    correctAnswer: 'd',
    explanation: 'A control group receiving water allows researchers to directly compare performance and isolate the energy drink\'s effect. Changing variables like participants, drinks, or distances introduces confounding factors.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following would increase the rate of a chemical reaction?',
    options: [
      { id: 'a', text: 'Grinding a solid reactant into powder.' },
      { id: 'b', text: 'Adding more of the product.' },
      { id: 'c', text: 'Decreasing reactant concentration.' },
      { id: 'd', text: 'Sealing the reaction in an airtight container.' }
    ],
    correctAnswer: 'a',
    explanation: 'Increasing surface area by grinding allows more reactant particles to interact, speeding up the reaction. Adding product may shift equilibrium, decreasing reactant concentration slows reactions, and sealing doesn\'t necessarily increase reaction rate.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which organ removes nitrogenous waste from the body?',
    options: [
      { id: 'a', text: 'Kidneys' },
      { id: 'b', text: 'Liver' },
      { id: 'c', text: 'Gallbladder' },
      { id: 'd', text: 'Large intestine' }
    ],
    correctAnswer: 'a',
    explanation: 'The kidneys filter nitrogenous waste (like urea) from the blood and excrete it as urine. The liver processes waste but doesn\'t excrete it, converting ammonia into urea for kidney excretion.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Where is hereditary information stored in human cells?',
    options: [
      { id: 'a', text: 'Histones' },
      { id: 'b', text: 'Chromatin' },
      { id: 'c', text: 'ATP' },
      { id: 'd', text: 'Plasmids' }
    ],
    correctAnswer: 'b',
    explanation: 'Chromatin is a combination of DNA and proteins that stores and organizes genetic material. Histones help package DNA but don\'t store information, ATP provides energy, and plasmids are found in bacteria.',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which organelle in a eukaryotic cell is primarily responsible for generating the majority of the cell\'s ATP?',
    options: [
      { id: 'a', text: 'Golgi apparatus' },
      { id: 'b', text: 'Endoplasmic reticulum' },
      { id: 'c', text: 'Mitochondria' },
      { id: 'd', text: 'Ribosome' }
    ],
    correctAnswer: 'c',
    explanation: 'Mitochondria are known as the "powerhouse of the cell" and produce ATP via cellular respiration. The Golgi apparatus packages proteins, the ER synthesizes proteins and lipids, and ribosomes synthesize proteins.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'If one strand of DNA has the sequence 5\' TACGTTAGC 3\', what would be the sequence of the complementary strand?',
    options: [
      { id: 'a', text: '5\' ATGCAATCG 3\'' },
      { id: 'b', text: '5\' GCTAACGTA 3\'' },
      { id: 'c', text: '3\' ATGCAATCG 5\'' },
      { id: 'd', text: '3\' ACGTTAGCT 5\'' }
    ],
    correctAnswer: 'c',
    explanation: 'The complementary bases follow A-T and C-G pairing in the correct antiparallel direction. The given strand is 5\' TACGTTAGC 3\', so the complement is 3\' ATGCAATCG 5\'.',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which endocrine gland plays a direct role in stimulating milk production in new mothers?',
    options: [
      { id: 'a', text: 'Hypothalamus' },
      { id: 'b', text: 'Pituitary gland' },
      { id: 'c', text: 'Pancreas' },
      { id: 'd', text: 'Adrenal gland' }
    ],
    correctAnswer: 'b',
    explanation: 'The pituitary gland secretes prolactin, which stimulates milk production after childbirth. The hypothalamus regulates hormone release but doesn\'t directly stimulate milk production.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary structural difference between endocrine and exocrine glands?',
    options: [
      { id: 'a', text: 'Their ability to store secretions' },
      { id: 'b', text: 'The use of ducts for secretion' },
      { id: 'c', text: 'The speed at which they release substances' },
      { id: 'd', text: 'The type of substances they produce' }
    ],
    correctAnswer: 'b',
    explanation: 'Endocrine glands release hormones directly into the bloodstream, while exocrine glands use ducts to release their secretions. This is the key distinguishing structural feature.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'How does the pH scale function in relation to acidity and alkalinity?',
    options: [
      { id: 'a', text: 'A pH of 2 is 100 times more acidic than a pH of 4.' },
      { id: 'b', text: 'A pH of 8 is twice as basic as a pH of 7.' },
      { id: 'c', text: 'A pH of 5 is 10 times less acidic than a pH of 4.' },
      { id: 'd', text: 'A pH of 6 is neutral.' }
    ],
    correctAnswer: 'c',
    explanation: 'Each step on the pH scale represents a tenfold difference in H⁺ ion concentration. A pH of 5 is 10 times less acidic than a pH of 4.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'In an antibiotic resistance experiment, which bacterial culture would indicate the highest resistance to the antibiotic?',
    options: [
      { id: 'a', text: 'A plate with a large clear zone around the antibiotic disk' },
      { id: 'b', text: 'A plate with bacteria growing close to the antibiotic disk' },
      { id: 'c', text: 'A plate with bacteria only growing far from the antibiotic disk' },
      { id: 'd', text: 'A plate where no bacterial growth is observed' }
    ],
    correctAnswer: 'b',
    explanation: 'Bacteria growing close to the antibiotic disk indicates high resistance, as the antibiotic cannot effectively inhibit their growth. Large clear zones indicate sensitivity.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the function of the smooth endoplasmic reticulum in a cell?',
    options: [
      { id: 'a', text: 'Synthesizing proteins with ribosomes' },
      { id: 'b', text: 'Producing lipids and metabolizing substances' },
      { id: 'c', text: 'Storing genetic information' },
      { id: 'd', text: 'Generating energy through cellular respiration' }
    ],
    correctAnswer: 'b',
    explanation: 'The smooth ER synthesizes lipids, metabolizes carbohydrates, and detoxifies harmful substances. It lacks ribosomes, unlike the rough ER which synthesizes proteins.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the process of mitosis?',
    options: [
      { id: 'a', text: 'Production of gametes with half the chromosome number' },
      { id: 'b', text: 'Division of somatic cells producing identical diploid cells' },
      { id: 'c', text: 'Fusion of two gametes to form a zygote' },
      { id: 'd', text: 'Random distribution of chromosomes during cell division' }
    ],
    correctAnswer: 'b',
    explanation: 'Mitosis is the process by which somatic cells divide to produce two identical diploid daughter cells. Meiosis produces gametes, fertilization creates zygotes, and mitosis ensures equal chromosome distribution.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary function of the lymphatic system?',
    options: [
      { id: 'a', text: 'Transporting oxygen to body tissues' },
      { id: 'b', text: 'Filtering lymph and supporting immune function' },
      { id: 'c', text: 'Producing hormones for metabolism' },
      { id: 'd', text: 'Regulating blood glucose levels' }
    ],
    correctAnswer: 'b',
    explanation: 'The lymphatic system filters lymph fluid, removes waste and toxins, and plays a crucial role in immune defense by housing immune cells and transporting white blood cells.',
    orderIndex: 18
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following describes the role of enzymes in metabolic pathways?',
    options: [
      { id: 'a', text: 'They provide energy for biochemical reactions' },
      { id: 'b', text: 'They serve as substrates for chemical reactions' },
      { id: 'c', text: 'They catalyze specific reactions by lowering activation energy' },
      { id: 'd', text: 'They transport materials across cell membranes' }
    ],
    correctAnswer: 'c',
    explanation: 'Enzymes are biological catalysts that speed up metabolic reactions by lowering the activation energy required. They are not consumed in reactions and can be reused.',
    orderIndex: 19
  },
  {
    topicId: 'ati-teas-7-science-practice-9',
    topicName: 'TEAS 7 Science Practice 9',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What is the primary difference between aerobic and anaerobic respiration?',
    options: [
      { id: 'a', text: 'Aerobic respiration occurs in plants, anaerobic in animals' },
      { id: 'b', text: 'Aerobic respiration requires oxygen, anaerobic does not' },
      { id: 'c', text: 'Aerobic respiration produces less ATP than anaerobic' },
      { id: 'd', text: 'Aerobic respiration occurs in mitochondria, anaerobic in the nucleus' }
    ],
    correctAnswer: 'b',
    explanation: 'Aerobic respiration requires oxygen and produces more ATP, while anaerobic respiration does not require oxygen and produces less ATP. Both can occur in various organisms.',
    orderIndex: 20
  }
];

async function uploadSciencePractice9() {
  try {
    console.log('Starting to upload Science Practice 9 questions...');
    await db.insert(questions).values(sciencePractice9Questions);
    console.log(`Successfully uploaded ${sciencePractice9Questions.length} questions to Science Practice 9`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading Science Practice 9 questions:', error);
    await pool.end();
  }
}

uploadSciencePractice9();