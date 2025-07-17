import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const biologyPractice3Questions = [
  {
    questionText: "What is the primary function of white blood cells?",
    options: [
      { id: 'A', text: 'Oxygen transport' },
      { id: 'B', text: 'Blood clotting' },
      { id: 'C', text: 'Immune defense' },
      { id: 'D', text: 'Nutrient absorption' }
    ],
    correctAnswer: 'C',
    explanation: "White blood cells (leukocytes) are the primary components of the immune system, responsible for defending the body against infections, diseases, and foreign substances.",
    category: "Immune System",
    difficulty: "easy"
  },
  {
    questionText: "Which part of the flower contains the male reproductive organs?",
    options: [
      { id: 'A', text: 'Pistil' },
      { id: 'B', text: 'Stamen' },
      { id: 'C', text: 'Sepal' },
      { id: 'D', text: 'Petal' }
    ],
    correctAnswer: 'B',
    explanation: "The stamen is the male reproductive organ of a flower, consisting of the anther (which produces pollen) and the filament that supports it.",
    category: "Plant Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the function of the rough endoplasmic reticulum?",
    options: [
      { id: 'A', text: 'Lipid synthesis' },
      { id: 'B', text: 'Protein synthesis' },
      { id: 'C', text: 'DNA replication' },
      { id: 'D', text: 'Energy production' }
    ],
    correctAnswer: 'B',
    explanation: "The rough endoplasmic reticulum (RER) is studded with ribosomes and is responsible for protein synthesis, particularly proteins destined for secretion or membrane incorporation.",
    category: "Cell Biology",
    difficulty: "medium"
  },
  {
    questionText: "Which hormone is responsible for regulating the menstrual cycle?",
    options: [
      { id: 'A', text: 'Insulin' },
      { id: 'B', text: 'Estrogen' },
      { id: 'C', text: 'Cortisol' },
      { id: 'D', text: 'Thyroxine' }
    ],
    correctAnswer: 'B',
    explanation: "Estrogen, along with progesterone, is one of the primary hormones that regulate the menstrual cycle in females, controlling ovulation and uterine lining changes.",
    category: "Reproductive System",
    difficulty: "medium"
  },
  {
    questionText: "What is the basic unit of heredity?",
    options: [
      { id: 'A', text: 'Chromosome' },
      { id: 'B', text: 'Gene' },
      { id: 'C', text: 'DNA' },
      { id: 'D', text: 'Protein' }
    ],
    correctAnswer: 'B',
    explanation: "A gene is the basic unit of heredity, containing the instructions for making specific proteins and determining inherited traits.",
    category: "Genetics",
    difficulty: "easy"
  },
  {
    questionText: "Which process do plants use to transport water from roots to leaves?",
    options: [
      { id: 'A', text: 'Osmosis' },
      { id: 'B', text: 'Transpiration' },
      { id: 'C', text: 'Photosynthesis' },
      { id: 'D', text: 'Respiration' }
    ],
    correctAnswer: 'B',
    explanation: "Transpiration is the process by which water evaporates from leaf surfaces, creating a negative pressure that pulls water up from the roots through the plant's vascular system.",
    category: "Plant Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of platelets in blood?",
    options: [
      { id: 'A', text: 'Oxygen transport' },
      { id: 'B', text: 'Immune defense' },
      { id: 'C', text: 'Blood clotting' },
      { id: 'D', text: 'Nutrient transport' }
    ],
    correctAnswer: 'C',
    explanation: "Platelets (thrombocytes) are responsible for blood clotting, forming plugs at injury sites to prevent excessive bleeding.",
    category: "Cardiovascular System",
    difficulty: "easy"
  },
  {
    questionText: "Which organelle modifies and packages proteins?",
    options: [
      { id: 'A', text: 'Ribosomes' },
      { id: 'B', text: 'Mitochondria' },
      { id: 'C', text: 'Golgi apparatus' },
      { id: 'D', text: 'Lysosomes' }
    ],
    correctAnswer: 'C',
    explanation: "The Golgi apparatus modifies, packages, and ships proteins received from the endoplasmic reticulum, preparing them for transport to their final destinations.",
    category: "Cell Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the name of the process where organisms change over time?",
    options: [
      { id: 'A', text: 'Adaptation' },
      { id: 'B', text: 'Evolution' },
      { id: 'C', text: 'Natural selection' },
      { id: 'D', text: 'Mutation' }
    ],
    correctAnswer: 'B',
    explanation: "Evolution is the process by which species change over time through genetic variations and natural selection, leading to the diversity of life on Earth.",
    category: "Evolution",
    difficulty: "easy"
  },
  {
    questionText: "Which part of the neuron receives signals from other neurons?",
    options: [
      { id: 'A', text: 'Axon' },
      { id: 'B', text: 'Dendrites' },
      { id: 'C', text: 'Cell body' },
      { id: 'D', text: 'Synapse' }
    ],
    correctAnswer: 'B',
    explanation: "Dendrites are branched extensions of neurons that receive signals from other neurons and transmit them toward the cell body.",
    category: "Nervous System",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of the liver?",
    options: [
      { id: 'A', text: 'Oxygen transport' },
      { id: 'B', text: 'Blood filtration' },
      { id: 'C', text: 'Detoxification' },
      { id: 'D', text: 'Hormone production' }
    ],
    correctAnswer: 'C',
    explanation: "The liver's primary function is detoxification, removing harmful substances from the blood. It also produces bile, stores glucose, and performs many other metabolic functions.",
    category: "Digestive System",
    difficulty: "medium"
  },
  {
    questionText: "Which type of muscle is under voluntary control?",
    options: [
      { id: 'A', text: 'Cardiac muscle' },
      { id: 'B', text: 'Smooth muscle' },
      { id: 'C', text: 'Skeletal muscle' },
      { id: 'D', text: 'Involuntary muscle' }
    ],
    correctAnswer: 'C',
    explanation: "Skeletal muscle is under voluntary control, meaning we can consciously control its contraction to move our body parts.",
    category: "Muscular System",
    difficulty: "easy"
  },
  {
    questionText: "What is the function of the stomata in plant leaves?",
    options: [
      { id: 'A', text: 'Photosynthesis' },
      { id: 'B', text: 'Gas exchange' },
      { id: 'C', text: 'Water storage' },
      { id: 'D', text: 'Nutrient absorption' }
    ],
    correctAnswer: 'B',
    explanation: "Stomata are small pores in plant leaves that allow for gas exchange, permitting carbon dioxide to enter for photosynthesis and oxygen to exit.",
    category: "Plant Biology",
    difficulty: "medium"
  },
  {
    questionText: "Which process produces energy without oxygen?",
    options: [
      { id: 'A', text: 'Aerobic respiration' },
      { id: 'B', text: 'Fermentation' },
      { id: 'C', text: 'Photosynthesis' },
      { id: 'D', text: 'Glycolysis' }
    ],
    correctAnswer: 'B',
    explanation: "Fermentation is an anaerobic process that produces energy without oxygen, occurring when oxygen is not available for cellular respiration.",
    category: "Biochemistry",
    difficulty: "hard"
  },
  {
    questionText: "What is the primary function of the pancreas?",
    options: [
      { id: 'A', text: 'Bile production' },
      { id: 'B', text: 'Enzyme and hormone production' },
      { id: 'C', text: 'Blood filtration' },
      { id: 'D', text: 'Oxygen transport' }
    ],
    correctAnswer: 'B',
    explanation: "The pancreas produces digestive enzymes (exocrine function) and hormones like insulin and glucagon (endocrine function) to regulate blood sugar levels.",
    category: "Endocrine System",
    difficulty: "medium"
  },
  {
    questionText: "Which structure connects bone to bone?",
    options: [
      { id: 'A', text: 'Tendon' },
      { id: 'B', text: 'Ligament' },
      { id: 'C', text: 'Cartilage' },
      { id: 'D', text: 'Muscle' }
    ],
    correctAnswer: 'B',
    explanation: "Ligaments are fibrous connective tissues that connect bones to other bones, providing stability to joints.",
    category: "Skeletal System",
    difficulty: "easy"
  },
  {
    questionText: "What is the primary function of the spleen?",
    options: [
      { id: 'A', text: 'Oxygen transport' },
      { id: 'B', text: 'Blood filtration and immune function' },
      { id: 'C', text: 'Hormone production' },
      { id: 'D', text: 'Digestion' }
    ],
    correctAnswer: 'B',
    explanation: "The spleen filters blood, removes old or damaged red blood cells, and plays an important role in immune function by producing white blood cells.",
    category: "Immune System",
    difficulty: "medium"
  },
  {
    questionText: "Which process involves the division of the cytoplasm?",
    options: [
      { id: 'A', text: 'Mitosis' },
      { id: 'B', text: 'Meiosis' },
      { id: 'C', text: 'Cytokinesis' },
      { id: 'D', text: 'Binary fission' }
    ],
    correctAnswer: 'C',
    explanation: "Cytokinesis is the process that divides the cytoplasm, completing cell division after nuclear division (mitosis or meiosis).",
    category: "Cell Division",
    difficulty: "hard"
  },
  {
    questionText: "What is the primary function of the small intestine?",
    options: [
      { id: 'A', text: 'Water absorption' },
      { id: 'B', text: 'Nutrient absorption' },
      { id: 'C', text: 'Waste elimination' },
      { id: 'D', text: 'Bile production' }
    ],
    correctAnswer: 'B',
    explanation: "The small intestine is the primary site of nutrient absorption, where digested food molecules are absorbed into the bloodstream.",
    category: "Digestive System",
    difficulty: "easy"
  },
  {
    questionText: "Which molecule stores genetic information in prokaryotes?",
    options: [
      { id: 'A', text: 'RNA' },
      { id: 'B', text: 'DNA' },
      { id: 'C', text: 'Protein' },
      { id: 'D', text: 'Lipid' }
    ],
    correctAnswer: 'B',
    explanation: "DNA stores genetic information in prokaryotes, just as it does in eukaryotes, though prokaryotic DNA is not enclosed in a nucleus.",
    category: "Genetics",
    difficulty: "medium"
  }
];

async function uploadHesiA2BiologyPractice3() {
  const client = await pool.connect();
  
  try {
    const topicId = 'hesi-a2-biology-practice-3';
    const topicName = 'HESI A2 Biology Practice 3';
    
    console.log(`Uploading ${biologyPractice3Questions.length} questions for ${topicName}...`);
    
    for (let i = 0; i < biologyPractice3Questions.length; i++) {
      const question = biologyPractice3Questions[i];
      
      await client.query(`
        INSERT INTO questions (topic_id, topic_name, category, difficulty, question_text, options, correct_answer, explanation, order_index)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      `, [
        topicId,
        topicName,
        question.category,
        question.difficulty,
        question.questionText,
        JSON.stringify(question.options),
        question.correctAnswer,
        question.explanation,
        i + 1
      ]);
      
      console.log(`✓ Question ${i + 1}: ${question.questionText.substring(0, 50)}...`);
    }
    
    console.log(`\n✅ Successfully uploaded ${biologyPractice3Questions.length} questions for ${topicName}`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

uploadHesiA2BiologyPractice3();