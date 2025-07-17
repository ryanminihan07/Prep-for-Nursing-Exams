import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const biologyPractice2Questions = [
  {
    questionText: "Which structure in plant cells provides structural support and protection?",
    options: [
      { id: 'A', text: 'Cell membrane' },
      { id: 'B', text: 'Cytoplasm' },
      { id: 'C', text: 'Cell wall' },
      { id: 'D', text: 'Vacuole' }
    ],
    correctAnswer: 'C',
    explanation: "The cell wall is a rigid structure that surrounds plant cells, providing structural support, protection, and shape. It's made primarily of cellulose and is unique to plant cells.",
    category: "Plant Biology",
    difficulty: "easy"
  },
  {
    questionText: "What is the correct sequence of phases in mitosis?",
    options: [
      { id: 'A', text: 'Prophase, Metaphase, Anaphase, Telophase' },
      { id: 'B', text: 'Metaphase, Prophase, Telophase, Anaphase' },
      { id: 'C', text: 'Anaphase, Prophase, Metaphase, Telophase' },
      { id: 'D', text: 'Telophase, Anaphase, Prophase, Metaphase' }
    ],
    correctAnswer: 'A',
    explanation: "The correct sequence of mitosis phases is Prophase (chromosome condensation), Metaphase (chromosome alignment), Anaphase (chromosome separation), and Telophase (nuclear reformation).",
    category: "Cell Division",
    difficulty: "medium"
  },
  {
    questionText: "Which gas is released as a byproduct of photosynthesis?",
    options: [
      { id: 'A', text: 'Carbon dioxide' },
      { id: 'B', text: 'Oxygen' },
      { id: 'C', text: 'Nitrogen' },
      { id: 'D', text: 'Hydrogen' }
    ],
    correctAnswer: 'B',
    explanation: "Oxygen is released as a byproduct of photosynthesis when plants convert carbon dioxide and water into glucose using light energy. This process occurs in the chloroplasts.",
    category: "Plant Biology",
    difficulty: "easy"
  },
  {
    questionText: "What is the function of hemoglobin in red blood cells?",
    options: [
      { id: 'A', text: 'Blood clotting' },
      { id: 'B', text: 'Immune defense' },
      { id: 'C', text: 'Oxygen transport' },
      { id: 'D', text: 'Nutrient storage' }
    ],
    correctAnswer: 'C',
    explanation: "Hemoglobin is a protein in red blood cells that binds to oxygen in the lungs and transports it to tissues throughout the body. It also helps transport carbon dioxide back to the lungs.",
    category: "Cardiovascular System",
    difficulty: "medium"
  },
  {
    questionText: "Which type of RNA is responsible for bringing amino acids to the ribosome?",
    options: [
      { id: 'A', text: 'mRNA' },
      { id: 'B', text: 'tRNA' },
      { id: 'C', text: 'rRNA' },
      { id: 'D', text: 'snRNA' }
    ],
    correctAnswer: 'B',
    explanation: "Transfer RNA (tRNA) brings specific amino acids to the ribosome during protein synthesis. Each tRNA molecule has an anticodon that pairs with mRNA codons and carries the corresponding amino acid.",
    category: "Genetics",
    difficulty: "hard"
  },
  {
    questionText: "What is the primary function of the large intestine?",
    options: [
      { id: 'A', text: 'Protein digestion' },
      { id: 'B', text: 'Water absorption' },
      { id: 'C', text: 'Bile production' },
      { id: 'D', text: 'Enzyme secretion' }
    ],
    correctAnswer: 'B',
    explanation: "The large intestine's primary function is to absorb water and electrolytes from indigestible food matter, forming solid waste (feces) for elimination from the body.",
    category: "Digestive System",
    difficulty: "medium"
  },
  {
    questionText: "Which organelle contains digestive enzymes and breaks down worn-out organelles?",
    options: [
      { id: 'A', text: 'Golgi apparatus' },
      { id: 'B', text: 'Endoplasmic reticulum' },
      { id: 'C', text: 'Lysosomes' },
      { id: 'D', text: 'Peroxisomes' }
    ],
    correctAnswer: 'C',
    explanation: "Lysosomes contain digestive enzymes that break down worn-out organelles, cellular waste, and foreign substances. They are often called the 'suicide bags' of the cell.",
    category: "Cell Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the difference between DNA and RNA?",
    options: [
      { id: 'A', text: 'DNA is single-stranded, RNA is double-stranded' },
      { id: 'B', text: 'DNA contains ribose, RNA contains deoxyribose' },
      { id: 'C', text: 'DNA is double-stranded, RNA is single-stranded' },
      { id: 'D', text: 'DNA contains uracil, RNA contains thymine' }
    ],
    correctAnswer: 'C',
    explanation: "DNA is typically double-stranded with deoxyribose sugar and contains thymine. RNA is usually single-stranded with ribose sugar and contains uracil instead of thymine.",
    category: "Genetics",
    difficulty: "hard"
  },
  {
    questionText: "Which hormone is produced by the thyroid gland?",
    options: [
      { id: 'A', text: 'Insulin' },
      { id: 'B', text: 'Cortisol' },
      { id: 'C', text: 'Thyroxine' },
      { id: 'D', text: 'Adrenaline' }
    ],
    correctAnswer: 'C',
    explanation: "Thyroxine (T4) is the primary hormone produced by the thyroid gland. It regulates metabolism, growth, and development throughout the body.",
    category: "Endocrine System",
    difficulty: "medium"
  },
  {
    questionText: "What is the function of the nephron in the kidney?",
    options: [
      { id: 'A', text: 'Hormone production' },
      { id: 'B', text: 'Blood filtration' },
      { id: 'C', text: 'Oxygen transport' },
      { id: 'D', text: 'Protein synthesis' }
    ],
    correctAnswer: 'B',
    explanation: "The nephron is the functional unit of the kidney responsible for filtering blood, removing waste products, and regulating water and electrolyte balance.",
    category: "Excretory System",
    difficulty: "medium"
  },
  {
    questionText: "Which process occurs in the alveoli of the lungs?",
    options: [
      { id: 'A', text: 'Gas exchange' },
      { id: 'B', text: 'Blood production' },
      { id: 'C', text: 'Enzyme secretion' },
      { id: 'D', text: 'Hormone regulation' }
    ],
    correctAnswer: 'A',
    explanation: "Gas exchange occurs in the alveoli, where oxygen from inhaled air enters the bloodstream and carbon dioxide is removed from the blood to be exhaled.",
    category: "Respiratory System",
    difficulty: "easy"
  },
  {
    questionText: "What is the role of ATP in cellular processes?",
    options: [
      { id: 'A', text: 'Genetic information storage' },
      { id: 'B', text: 'Energy currency' },
      { id: 'C', text: 'Protein structure' },
      { id: 'D', text: 'Membrane transport' }
    ],
    correctAnswer: 'B',
    explanation: "ATP (adenosine triphosphate) serves as the energy currency of cells, providing readily available energy for cellular processes when its phosphate bonds are broken.",
    category: "Biochemistry",
    difficulty: "medium"
  },
  {
    questionText: "Which type of immunity is acquired through vaccination?",
    options: [
      { id: 'A', text: 'Innate immunity' },
      { id: 'B', text: 'Passive immunity' },
      { id: 'C', text: 'Active immunity' },
      { id: 'D', text: 'Natural immunity' }
    ],
    correctAnswer: 'C',
    explanation: "Active immunity is acquired through vaccination, where the immune system is exposed to antigens and produces its own antibodies and memory cells for long-term protection.",
    category: "Immune System",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of the smooth endoplasmic reticulum?",
    options: [
      { id: 'A', text: 'Protein synthesis' },
      { id: 'B', text: 'Lipid synthesis' },
      { id: 'C', text: 'DNA replication' },
      { id: 'D', text: 'Waste disposal' }
    ],
    correctAnswer: 'B',
    explanation: "The smooth endoplasmic reticulum (SER) is responsible for lipid synthesis, steroid hormone production, and detoxification processes. It lacks ribosomes, unlike the rough ER.",
    category: "Cell Biology",
    difficulty: "hard"
  },
  {
    questionText: "Which structure connects muscle to bone?",
    options: [
      { id: 'A', text: 'Ligament' },
      { id: 'B', text: 'Tendon' },
      { id: 'C', text: 'Cartilage' },
      { id: 'D', text: 'Fascia' }
    ],
    correctAnswer: 'B',
    explanation: "Tendons are fibrous connective tissues that connect muscles to bones, allowing muscle contractions to move bones and joints.",
    category: "Muscular System",
    difficulty: "easy"
  },
  {
    questionText: "What is the function of the myelin sheath around neurons?",
    options: [
      { id: 'A', text: 'Nutrient transport' },
      { id: 'B', text: 'Insulation and signal speed' },
      { id: 'C', text: 'Hormone production' },
      { id: 'D', text: 'Waste removal' }
    ],
    correctAnswer: 'B',
    explanation: "The myelin sheath provides insulation around nerve fibers and increases the speed of nerve impulse transmission through saltatory conduction.",
    category: "Nervous System",
    difficulty: "medium"
  },
  {
    questionText: "Which enzyme begins the digestion of starch in the mouth?",
    options: [
      { id: 'A', text: 'Pepsin' },
      { id: 'B', text: 'Amylase' },
      { id: 'C', text: 'Lipase' },
      { id: 'D', text: 'Trypsin' }
    ],
    correctAnswer: 'B',
    explanation: "Amylase is the enzyme in saliva that begins the digestion of starch by breaking it down into smaller carbohydrate molecules in the mouth.",
    category: "Digestive System",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary male sex hormone?",
    options: [
      { id: 'A', text: 'Estrogen' },
      { id: 'B', text: 'Progesterone' },
      { id: 'C', text: 'Testosterone' },
      { id: 'D', text: 'Insulin' }
    ],
    correctAnswer: 'C',
    explanation: "Testosterone is the primary male sex hormone responsible for the development of male reproductive tissues and secondary sexual characteristics.",
    category: "Endocrine System",
    difficulty: "easy"
  },
  {
    questionText: "Which process allows substances to move from high to low concentration without energy?",
    options: [
      { id: 'A', text: 'Active transport' },
      { id: 'B', text: 'Endocytosis' },
      { id: 'C', text: 'Passive transport' },
      { id: 'D', text: 'Phagocytosis' }
    ],
    correctAnswer: 'C',
    explanation: "Passive transport allows substances to move across cell membranes from areas of high concentration to low concentration without requiring cellular energy (ATP).",
    category: "Cell Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the function of the cerebellum in the brain?",
    options: [
      { id: 'A', text: 'Memory formation' },
      { id: 'B', text: 'Balance and coordination' },
      { id: 'C', text: 'Hormone regulation' },
      { id: 'D', text: 'Visual processing' }
    ],
    correctAnswer: 'B',
    explanation: "The cerebellum is responsible for balance, coordination, and fine motor control. It helps coordinate voluntary movements and maintains posture.",
    category: "Nervous System",
    difficulty: "medium"
  }
];

async function uploadHesiA2BiologyPractice2() {
  const client = await pool.connect();
  
  try {
    const topicId = 'hesi-a2-biology-practice-2';
    const topicName = 'HESI A2 Biology Practice 2';
    
    console.log(`Uploading ${biologyPractice2Questions.length} questions for ${topicName}...`);
    
    for (let i = 0; i < biologyPractice2Questions.length; i++) {
      const question = biologyPractice2Questions[i];
      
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
    
    console.log(`\n✅ Successfully uploaded ${biologyPractice2Questions.length} questions for ${topicName}`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

uploadHesiA2BiologyPractice2();