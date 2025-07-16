import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const sciencePractice7Questions = [
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following cellular organelles is directly responsible for the synthesis of proteins?',
    options: [
      { id: 'a', text: 'Golgi apparatus' },
      { id: 'b', text: 'Lysosome' },
      { id: 'c', text: 'Ribosome' },
      { id: 'd', text: 'Peroxisome' }
    ],
    correctAnswer: 'c',
    explanation: 'Ribosomes are responsible for synthesizing proteins by translating messenger RNA (mRNA) into polypeptide chains. They can be found floating in the cytoplasm or attached to the rough endoplasmic reticulum.',
    orderIndex: 1
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following blood components is responsible for transporting oxygen?',
    options: [
      { id: 'a', text: 'Leukocytes' },
      { id: 'b', text: 'Platelets' },
      { id: 'c', text: 'Plasma' },
      { id: 'd', text: 'Erythrocytes' }
    ],
    correctAnswer: 'd',
    explanation: 'Erythrocytes, or red blood cells, contain hemoglobin, a protein that binds oxygen and transports it to tissues throughout the body.',
    orderIndex: 2
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following processes produces ATP in the absence of oxygen?',
    options: [
      { id: 'a', text: 'Glycolysis' },
      { id: 'b', text: 'Oxidative phosphorylation' },
      { id: 'c', text: 'Krebs cycle' },
      { id: 'd', text: 'Electron transport chain' }
    ],
    correctAnswer: 'a',
    explanation: 'Glycolysis is an anaerobic process that breaks down glucose into pyruvate, generating ATP without the need for oxygen.',
    orderIndex: 3
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following elements is most abundant in the Earth\'s crust?',
    options: [
      { id: 'a', text: 'Carbon' },
      { id: 'b', text: 'Iron' },
      { id: 'c', text: 'Oxygen' },
      { id: 'd', text: 'Nitrogen' }
    ],
    correctAnswer: 'c',
    explanation: 'Oxygen is the most abundant element in Earth\'s crust, primarily found in the form of oxides such as silicon dioxide (SiO₂) and iron oxides.',
    orderIndex: 4
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which part of the brain is primarily responsible for regulating balance and coordination?',
    options: [
      { id: 'a', text: 'Cerebrum' },
      { id: 'b', text: 'Cerebellum' },
      { id: 'c', text: 'Medulla oblongata' },
      { id: 'd', text: 'Thalamus' }
    ],
    correctAnswer: 'b',
    explanation: 'The cerebellum is responsible for coordinating voluntary movements, balance, and posture. It receives sensory input from the inner ear, muscles, and joints.',
    orderIndex: 5
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following best describes the function of insulin in the human body?',
    options: [
      { id: 'a', text: 'Raises blood glucose levels' },
      { id: 'b', text: 'Stimulates the breakdown of glycogen' },
      { id: 'c', text: 'Facilitates the uptake of glucose into cells' },
      { id: 'd', text: 'Inhibits the use of glucose for energy' }
    ],
    correctAnswer: 'c',
    explanation: 'Insulin is a hormone produced by the pancreas that helps regulate blood sugar by promoting glucose uptake into cells, thereby lowering blood glucose levels.',
    orderIndex: 6
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which type of rock is formed from the cooling and solidification of magma or lava?',
    options: [
      { id: 'a', text: 'Sedimentary' },
      { id: 'b', text: 'Metamorphic' },
      { id: 'c', text: 'Igneous' },
      { id: 'd', text: 'Fossiliferous' }
    ],
    correctAnswer: 'c',
    explanation: 'Igneous rocks form from the cooling and solidification of molten rock (magma or lava). Examples include granite and basalt.',
    orderIndex: 7
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following types of muscle is involuntary and non-striated?',
    options: [
      { id: 'a', text: 'Cardiac muscle' },
      { id: 'b', text: 'Skeletal muscle' },
      { id: 'c', text: 'Smooth muscle' },
      { id: 'd', text: 'Striated muscle' }
    ],
    correctAnswer: 'c',
    explanation: 'Smooth muscle is found in the walls of internal organs, such as the intestines and blood vessels. It contracts involuntarily and lacks the striations seen in skeletal and cardiac muscle.',
    orderIndex: 8
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following lung structures is the primary site of gas exchange?',
    options: [
      { id: 'a', text: 'Bronchi' },
      { id: 'b', text: 'Alveoli' },
      { id: 'c', text: 'Trachea' },
      { id: 'd', text: 'Larynx' }
    ],
    correctAnswer: 'b',
    explanation: 'Alveoli are tiny air sacs in the lungs where oxygen from inhaled air diffuses into the blood, and carbon dioxide diffuses out to be exhaled. They provide a large surface area for efficient gas exchange.',
    orderIndex: 9
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which of the following digestive organs is primarily responsible for nutrient absorption?',
    options: [
      { id: 'a', text: 'Stomach' },
      { id: 'b', text: 'Small intestine' },
      { id: 'c', text: 'Large intestine' },
      { id: 'd', text: 'Pancreas' }
    ],
    correctAnswer: 'b',
    explanation: 'The small intestine absorbs most nutrients (carbohydrates, proteins, fats, vitamins, and minerals) from food. It has villi and microvilli, which increase the surface area for absorption.',
    orderIndex: 10
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which blood vessel carries oxygenated blood from the lungs to the heart?',
    options: [
      { id: 'a', text: 'Pulmonary vein' },
      { id: 'b', text: 'Pulmonary artery' },
      { id: 'c', text: 'Inferior vena cava' },
      { id: 'd', text: 'Aorta' }
    ],
    correctAnswer: 'a',
    explanation: 'The pulmonary vein is unique because it is the only vein that carries oxygenated blood (from the lungs to the left atrium of the heart). Most veins carry deoxygenated blood.',
    orderIndex: 11
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which endocrine gland regulates metabolism and produces hormones like thyroxine?',
    options: [
      { id: 'a', text: 'Adrenal gland' },
      { id: 'b', text: 'Thyroid gland' },
      { id: 'c', text: 'Pituitary gland' },
      { id: 'd', text: 'Pancreas' }
    ],
    correctAnswer: 'b',
    explanation: 'The thyroid gland produces thyroxine (T4) and triiodothyronine (T3), which regulate metabolism, growth, and energy levels.',
    orderIndex: 12
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which structure in the kidneys is responsible for filtering blood to form urine?',
    options: [
      { id: 'a', text: 'Bladder' },
      { id: 'b', text: 'Ureter' },
      { id: 'c', text: 'Nephron' },
      { id: 'd', text: 'Urethra' }
    ],
    correctAnswer: 'c',
    explanation: 'The nephron is the functional unit of the kidney. It filters waste, excess water, and toxins from the blood to form urine.',
    orderIndex: 13
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which organelle is known as the "powerhouse of the cell" due to its role in ATP production?',
    options: [
      { id: 'a', text: 'Ribosome' },
      { id: 'b', text: 'Mitochondrion' },
      { id: 'c', text: 'Lysosome' },
      { id: 'd', text: 'Golgi apparatus' }
    ],
    correctAnswer: 'b',
    explanation: 'Mitochondria generate adenosine triphosphate (ATP), the cell\'s energy currency, through cellular respiration.',
    orderIndex: 14
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'If a homozygous dominant individual (AA) is crossed with a heterozygous individual (Aa), what percentage of the offspring will be heterozygous?',
    options: [
      { id: 'a', text: '0%' },
      { id: 'b', text: '25%' },
      { id: 'c', text: '50%' },
      { id: 'd', text: '100%' }
    ],
    correctAnswer: 'c',
    explanation: 'Using a Punnett square, crossing AA × Aa results in 50% AA (homozygous dominant) and 50% Aa (heterozygous). Since half of the offspring are heterozygous, the correct answer is 50%.',
    orderIndex: 15
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which pH value represents a basic (alkaline) solution?',
    options: [
      { id: 'a', text: '2' },
      { id: 'b', text: '5' },
      { id: 'c', text: '7' },
      { id: 'd', text: '10' }
    ],
    correctAnswer: 'd',
    explanation: 'The pH scale measures acidity and basicity: Acidic: pH < 7, Neutral: pH = 7, Basic: pH > 7. Thus, pH 10 is the correct answer.',
    orderIndex: 16
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'What force causes an object in free fall to accelerate toward the ground?',
    options: [
      { id: 'a', text: 'Friction' },
      { id: 'b', text: 'Gravity' },
      { id: 'c', text: 'Air resistance' },
      { id: 'd', text: 'Inertia' }
    ],
    correctAnswer: 'b',
    explanation: 'Gravity is the force of attraction between objects with mass. On Earth, it causes objects to accelerate at 9.8 m/s². While air resistance slows objects down, gravity is the main accelerating force.',
    orderIndex: 17
  },
  {
    topicId: 'ati-teas-7-science-practice-7',
    topicName: 'TEAS 7 Science Practice 7',
    category: 'science',
    difficulty: 'medium',
    questionText: 'Which structure prevents food from entering the trachea during swallowing?',
    options: [
      { id: 'a', text: 'Uvula' },
      { id: 'b', text: 'Epiglottis' },
      { id: 'c', text: 'Soft palate' },
      { id: 'd', text: 'Pharynx' }
    ],
    correctAnswer: 'b',
    explanation: 'The epiglottis is a flap of tissue that covers the trachea (windpipe) during swallowing to prevent choking.',
    orderIndex: 18
  }
];

async function uploadSciencePractice7() {
  try {
    console.log('Starting to upload Science Practice 7 questions...');
    await db.insert(questions).values(sciencePractice7Questions);
    console.log(`Successfully uploaded ${sciencePractice7Questions.length} questions to Science Practice 7`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading Science Practice 7 questions:', error);
    await pool.end();
  }
}

uploadSciencePractice7();