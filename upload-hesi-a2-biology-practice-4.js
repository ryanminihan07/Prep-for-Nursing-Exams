import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const biologyPractice4Questions = [
  {
    questionText: "What is the primary function of the hypothalamus?",
    options: [
      { id: 'A', text: 'Memory formation' },
      { id: 'B', text: 'Hormone regulation' },
      { id: 'C', text: 'Balance and coordination' },
      { id: 'D', text: 'Visual processing' }
    ],
    correctAnswer: 'B',
    explanation: "The hypothalamus is a key brain region that regulates hormone production and release, controlling many bodily functions including temperature, hunger, and circadian rhythms.",
    category: "Endocrine System",
    difficulty: "medium"
  },
  {
    questionText: "Which type of bond holds the two strands of DNA together?",
    options: [
      { id: 'A', text: 'Covalent bonds' },
      { id: 'B', text: 'Ionic bonds' },
      { id: 'C', text: 'Hydrogen bonds' },
      { id: 'D', text: 'Peptide bonds' }
    ],
    correctAnswer: 'C',
    explanation: "Hydrogen bonds form between complementary base pairs (A-T and G-C) in the DNA double helix, holding the two strands together while allowing for replication and transcription.",
    category: "Genetics",
    difficulty: "hard"
  },
  {
    questionText: "What is the primary function of the urinary bladder?",
    options: [
      { id: 'A', text: 'Urine production' },
      { id: 'B', text: 'Urine storage' },
      { id: 'C', text: 'Blood filtration' },
      { id: 'D', text: 'Hormone secretion' }
    ],
    correctAnswer: 'B',
    explanation: "The urinary bladder is a muscular sac that stores urine until it is eliminated from the body through urination.",
    category: "Excretory System",
    difficulty: "easy"
  },
  {
    questionText: "Which process involves the uptake of large particles by cells?",
    options: [
      { id: 'A', text: 'Osmosis' },
      { id: 'B', text: 'Diffusion' },
      { id: 'C', text: 'Endocytosis' },
      { id: 'D', text: 'Exocytosis' }
    ],
    correctAnswer: 'C',
    explanation: "Endocytosis is the process by which cells take in large particles, molecules, or even other cells by engulfing them with their cell membrane.",
    category: "Cell Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of the medulla oblongata?",
    options: [
      { id: 'A', text: 'Conscious thought' },
      { id: 'B', text: 'Vital life functions' },
      { id: 'C', text: 'Sensory processing' },
      { id: 'D', text: 'Motor coordination' }
    ],
    correctAnswer: 'B',
    explanation: "The medulla oblongata controls vital life functions such as breathing, heart rate, and blood pressure. It's essential for survival.",
    category: "Nervous System",
    difficulty: "medium"
  },
  {
    questionText: "Which structure in plants is responsible for water and nutrient transport?",
    options: [
      { id: 'A', text: 'Epidermis' },
      { id: 'B', text: 'Vascular tissue' },
      { id: 'C', text: 'Ground tissue' },
      { id: 'D', text: 'Meristematic tissue' }
    ],
    correctAnswer: 'B',
    explanation: "Vascular tissue, consisting of xylem and phloem, is responsible for transporting water, nutrients, and sugars throughout the plant.",
    category: "Plant Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of antibodies?",
    options: [
      { id: 'A', text: 'Oxygen transport' },
      { id: 'B', text: 'Nutrient absorption' },
      { id: 'C', text: 'Pathogen recognition and neutralization' },
      { id: 'D', text: 'Hormone regulation' }
    ],
    correctAnswer: 'C',
    explanation: "Antibodies are proteins produced by B cells that recognize and bind to specific antigens, helping to neutralize pathogens and mark them for destruction.",
    category: "Immune System",
    difficulty: "medium"
  },
  {
    questionText: "Which organelle is known as the 'control center' of the cell?",
    options: [
      { id: 'A', text: 'Mitochondria' },
      { id: 'B', text: 'Nucleus' },
      { id: 'C', text: 'Ribosomes' },
      { id: 'D', text: 'Golgi apparatus' }
    ],
    correctAnswer: 'B',
    explanation: "The nucleus is often called the 'control center' of the cell because it contains the cell's DNA and regulates gene expression and cellular activities.",
    category: "Cell Biology",
    difficulty: "easy"
  },
  {
    questionText: "What is the primary function of the trachea?",
    options: [
      { id: 'A', text: 'Gas exchange' },
      { id: 'B', text: 'Air conduction' },
      { id: 'C', text: 'Sound production' },
      { id: 'D', text: 'Filtering air' }
    ],
    correctAnswer: 'B',
    explanation: "The trachea (windpipe) is a tube that conducts air from the larynx to the bronchi, serving as the main airway to the lungs.",
    category: "Respiratory System",
    difficulty: "easy"
  },
  {
    questionText: "Which process converts light energy into chemical energy in plants?",
    options: [
      { id: 'A', text: 'Cellular respiration' },
      { id: 'B', text: 'Photosynthesis' },
      { id: 'C', text: 'Fermentation' },
      { id: 'D', text: 'Glycolysis' }
    ],
    correctAnswer: 'B',
    explanation: "Photosynthesis is the process by which plants convert light energy into chemical energy (glucose) using carbon dioxide and water.",
    category: "Plant Biology",
    difficulty: "easy"
  },
  {
    questionText: "What is the primary function of the gallbladder?",
    options: [
      { id: 'A', text: 'Bile production' },
      { id: 'B', text: 'Bile storage' },
      { id: 'C', text: 'Enzyme production' },
      { id: 'D', text: 'Hormone secretion' }
    ],
    correctAnswer: 'B',
    explanation: "The gallbladder stores and concentrates bile produced by the liver, releasing it into the small intestine when needed for fat digestion.",
    category: "Digestive System",
    difficulty: "medium"
  },
  {
    questionText: "Which type of RNA carries amino acids to the ribosome?",
    options: [
      { id: 'A', text: 'mRNA' },
      { id: 'B', text: 'tRNA' },
      { id: 'C', text: 'rRNA' },
      { id: 'D', text: 'siRNA' }
    ],
    correctAnswer: 'B',
    explanation: "Transfer RNA (tRNA) carries specific amino acids to the ribosome during protein synthesis, matching its anticodon to the mRNA codon.",
    category: "Genetics",
    difficulty: "hard"
  },
  {
    questionText: "What is the primary function of the adrenal glands?",
    options: [
      { id: 'A', text: 'Insulin production' },
      { id: 'B', text: 'Stress hormone production' },
      { id: 'C', text: 'Growth hormone production' },
      { id: 'D', text: 'Reproductive hormone production' }
    ],
    correctAnswer: 'B',
    explanation: "The adrenal glands produce stress hormones like cortisol and adrenaline (epinephrine), which help the body respond to stress and maintain homeostasis.",
    category: "Endocrine System",
    difficulty: "medium"
  },
  {
    questionText: "Which process allows water to move across cell membranes?",
    options: [
      { id: 'A', text: 'Active transport' },
      { id: 'B', text: 'Facilitated diffusion' },
      { id: 'C', text: 'Osmosis' },
      { id: 'D', text: 'Endocytosis' }
    ],
    correctAnswer: 'C',
    explanation: "Osmosis is the passive movement of water across a selectively permeable membrane from an area of low solute concentration to high solute concentration.",
    category: "Cell Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of the parathyroid glands?",
    options: [
      { id: 'A', text: 'Metabolic regulation' },
      { id: 'B', text: 'Calcium regulation' },
      { id: 'C', text: 'Blood sugar regulation' },
      { id: 'D', text: 'Blood pressure regulation' }
    ],
    correctAnswer: 'B',
    explanation: "The parathyroid glands produce parathyroid hormone (PTH), which regulates calcium levels in the blood by affecting bone, kidneys, and intestines.",
    category: "Endocrine System",
    difficulty: "hard"
  },
  {
    questionText: "Which structure in the ear is responsible for hearing?",
    options: [
      { id: 'A', text: 'Semicircular canals' },
      { id: 'B', text: 'Cochlea' },
      { id: 'C', text: 'Vestibule' },
      { id: 'D', text: 'Eustachian tube' }
    ],
    correctAnswer: 'B',
    explanation: "The cochlea is a spiral-shaped structure in the inner ear that contains hair cells responsible for converting sound vibrations into neural signals for hearing.",
    category: "Sensory Systems",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of the epiglottis?",
    options: [
      { id: 'A', text: 'Sound production' },
      { id: 'B', text: 'Preventing food from entering the airway' },
      { id: 'C', text: 'Gas exchange' },
      { id: 'D', text: 'Filtering air' }
    ],
    correctAnswer: 'B',
    explanation: "The epiglottis is a flap of cartilage that covers the entrance to the larynx during swallowing, preventing food and liquids from entering the airway.",
    category: "Respiratory System",
    difficulty: "medium"
  },
  {
    questionText: "Which process produces two identical diploid cells?",
    options: [
      { id: 'A', text: 'Meiosis' },
      { id: 'B', text: 'Mitosis' },
      { id: 'C', text: 'Fertilization' },
      { id: 'D', text: 'Crossing over' }
    ],
    correctAnswer: 'B',
    explanation: "Mitosis produces two identical diploid cells from one parent cell, maintaining the same chromosome number for growth and tissue repair.",
    category: "Cell Division",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of the lymphatic system?",
    options: [
      { id: 'A', text: 'Hormone transport' },
      { id: 'B', text: 'Immune defense and fluid balance' },
      { id: 'C', text: 'Oxygen transport' },
      { id: 'D', text: 'Waste removal' }
    ],
    correctAnswer: 'B',
    explanation: "The lymphatic system maintains fluid balance, absorbs fats from the digestive system, and plays a crucial role in immune defense by filtering pathogens.",
    category: "Immune System",
    difficulty: "medium"
  },
  {
    questionText: "Which molecule is the primary energy currency of cells?",
    options: [
      { id: 'A', text: 'Glucose' },
      { id: 'B', text: 'ATP' },
      { id: 'C', text: 'ADP' },
      { id: 'D', text: 'NADH' }
    ],
    correctAnswer: 'B',
    explanation: "ATP (adenosine triphosphate) is the primary energy currency of cells, providing readily available energy for cellular processes when its bonds are broken.",
    category: "Biochemistry",
    difficulty: "easy"
  }
];

async function uploadHesiA2BiologyPractice4() {
  const client = await pool.connect();
  
  try {
    const topicId = 'hesi-a2-biology-practice-4';
    const topicName = 'HESI A2 Biology Practice 4';
    
    console.log(`Uploading ${biologyPractice4Questions.length} questions for ${topicName}...`);
    
    for (let i = 0; i < biologyPractice4Questions.length; i++) {
      const question = biologyPractice4Questions[i];
      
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
    
    console.log(`\n✅ Successfully uploaded ${biologyPractice4Questions.length} questions for ${topicName}`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

uploadHesiA2BiologyPractice4();