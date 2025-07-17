import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const biologyPractice1Questions = [
  {
    questionText: "Which organelle is responsible for cellular respiration and ATP production?",
    options: [
      { id: 'A', text: 'Nucleus' },
      { id: 'B', text: 'Mitochondria' },
      { id: 'C', text: 'Ribosomes' },
      { id: 'D', text: 'Endoplasmic reticulum' }
    ],
    correctAnswer: 'B',
    explanation: "Mitochondria are known as the 'powerhouses' of the cell because they produce ATP through cellular respiration. This process converts glucose and oxygen into usable energy for cellular processes.",
    category: "Cell Biology",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of DNA in cells?",
    options: [
      { id: 'A', text: 'Energy production' },
      { id: 'B', text: 'Protein synthesis' },
      { id: 'C', text: 'Storing genetic information' },
      { id: 'D', text: 'Waste removal' }
    ],
    correctAnswer: 'C',
    explanation: "DNA (deoxyribonucleic acid) stores genetic information that determines an organism's traits and provides instructions for cellular processes. It contains the hereditary material passed from parents to offspring.",
    category: "Genetics",
    difficulty: "easy"
  },
  {
    questionText: "Which type of blood vessel carries oxygenated blood away from the heart?",
    options: [
      { id: 'A', text: 'Veins' },
      { id: 'B', text: 'Arteries' },
      { id: 'C', text: 'Capillaries' },
      { id: 'D', text: 'Venules' }
    ],
    correctAnswer: 'B',
    explanation: "Arteries carry oxygenated blood away from the heart to body tissues. The exception is the pulmonary artery, which carries deoxygenated blood from the heart to the lungs.",
    category: "Cardiovascular System",
    difficulty: "medium"
  },
  {
    questionText: "What is the basic unit of life?",
    options: [
      { id: 'A', text: 'Tissue' },
      { id: 'B', text: 'Organ' },
      { id: 'C', text: 'Cell' },
      { id: 'D', text: 'Organism' }
    ],
    correctAnswer: 'C',
    explanation: "The cell is the basic unit of life. All living organisms are composed of one or more cells, and cells are the smallest units that can carry out all life processes.",
    category: "Cell Biology",
    difficulty: "easy"
  },
  {
    questionText: "Which process allows plants to convert sunlight into chemical energy?",
    options: [
      { id: 'A', text: 'Cellular respiration' },
      { id: 'B', text: 'Photosynthesis' },
      { id: 'C', text: 'Fermentation' },
      { id: 'D', text: 'Transpiration' }
    ],
    correctAnswer: 'B',
    explanation: "Photosynthesis is the process by which plants convert light energy (usually from the sun) into chemical energy stored in glucose. This process occurs in chloroplasts and requires carbon dioxide and water.",
    category: "Plant Biology",
    difficulty: "medium"
  },
  {
    questionText: "What type of bond forms between amino acids in proteins?",
    options: [
      { id: 'A', text: 'Ionic bonds' },
      { id: 'B', text: 'Hydrogen bonds' },
      { id: 'C', text: 'Peptide bonds' },
      { id: 'D', text: 'Covalent bonds' }
    ],
    correctAnswer: 'C',
    explanation: "Peptide bonds form between amino acids during protein synthesis. These bonds form when the amino group of one amino acid reacts with the carboxyl group of another, releasing a water molecule.",
    category: "Biochemistry",
    difficulty: "hard"
  },
  {
    questionText: "Which hormone regulates blood sugar levels?",
    options: [
      { id: 'A', text: 'Testosterone' },
      { id: 'B', text: 'Insulin' },
      { id: 'C', text: 'Estrogen' },
      { id: 'D', text: 'Cortisol' }
    ],
    correctAnswer: 'B',
    explanation: "Insulin is a hormone produced by the pancreas that regulates blood glucose levels by promoting glucose uptake by cells and glycogen storage in the liver.",
    category: "Endocrine System",
    difficulty: "medium"
  },
  {
    questionText: "What is the function of ribosomes in cells?",
    options: [
      { id: 'A', text: 'DNA replication' },
      { id: 'B', text: 'Protein synthesis' },
      { id: 'C', text: 'Lipid production' },
      { id: 'D', text: 'ATP generation' }
    ],
    correctAnswer: 'B',
    explanation: "Ribosomes are cellular structures responsible for protein synthesis. They read mRNA sequences and assemble amino acids into proteins according to the genetic code.",
    category: "Cell Biology",
    difficulty: "medium"
  },
  {
    questionText: "Which phase of mitosis involves chromosome alignment at the cell's equator?",
    options: [
      { id: 'A', text: 'Prophase' },
      { id: 'B', text: 'Metaphase' },
      { id: 'C', text: 'Anaphase' },
      { id: 'D', text: 'Telophase' }
    ],
    correctAnswer: 'B',
    explanation: "During metaphase, chromosomes align at the cell's equator (metaphase plate) attached to spindle fibers. This ensures proper chromosome distribution during cell division.",
    category: "Cell Division",
    difficulty: "hard"
  },
  {
    questionText: "What is the primary function of the circulatory system?",
    options: [
      { id: 'A', text: 'Gas exchange' },
      { id: 'B', text: 'Nutrient absorption' },
      { id: 'C', text: 'Transportation of materials' },
      { id: 'D', text: 'Waste production' }
    ],
    correctAnswer: 'C',
    explanation: "The circulatory system's primary function is to transport materials throughout the body, including oxygen, nutrients, hormones, and waste products. It consists of the heart, blood vessels, and blood.",
    category: "Cardiovascular System",
    difficulty: "easy"
  },
  {
    questionText: "Which macromolecule serves as the primary energy source for cells?",
    options: [
      { id: 'A', text: 'Proteins' },
      { id: 'B', text: 'Lipids' },
      { id: 'C', text: 'Carbohydrates' },
      { id: 'D', text: 'Nucleic acids' }
    ],
    correctAnswer: 'C',
    explanation: "Carbohydrates, particularly glucose, serve as the primary energy source for cells. They are broken down during cellular respiration to produce ATP, the cell's energy currency.",
    category: "Biochemistry",
    difficulty: "medium"
  },
  {
    questionText: "What is the role of enzymes in biological reactions?",
    options: [
      { id: 'A', text: 'Provide energy' },
      { id: 'B', text: 'Lower activation energy' },
      { id: 'C', text: 'Increase temperature' },
      { id: 'D', text: 'Change reaction products' }
    ],
    correctAnswer: 'B',
    explanation: "Enzymes are biological catalysts that lower the activation energy required for chemical reactions, making reactions occur more quickly and efficiently without being consumed in the process.",
    category: "Biochemistry",
    difficulty: "hard"
  },
  {
    questionText: "Which structure controls what enters and exits the cell?",
    options: [
      { id: 'A', text: 'Cell wall' },
      { id: 'B', text: 'Cytoplasm' },
      { id: 'C', text: 'Cell membrane' },
      { id: 'D', text: 'Nucleus' }
    ],
    correctAnswer: 'C',
    explanation: "The cell membrane (plasma membrane) is selectively permeable and controls what substances enter and exit the cell. It maintains cellular homeostasis and allows for cellular communication.",
    category: "Cell Biology",
    difficulty: "easy"
  },
  {
    questionText: "What is the process by which organisms maintain stable internal conditions?",
    options: [
      { id: 'A', text: 'Metabolism' },
      { id: 'B', text: 'Homeostasis' },
      { id: 'C', text: 'Evolution' },
      { id: 'D', text: 'Reproduction' }
    ],
    correctAnswer: 'B',
    explanation: "Homeostasis is the process by which organisms maintain stable internal conditions despite changes in their external environment. Examples include temperature regulation and pH balance.",
    category: "Physiology",
    difficulty: "medium"
  },
  {
    questionText: "Which type of muscle tissue is found in the heart?",
    options: [
      { id: 'A', text: 'Skeletal muscle' },
      { id: 'B', text: 'Smooth muscle' },
      { id: 'C', text: 'Cardiac muscle' },
      { id: 'D', text: 'Voluntary muscle' }
    ],
    correctAnswer: 'C',
    explanation: "Cardiac muscle is the specialized muscle tissue found only in the heart. It is involuntary, striated, and has unique intercalated discs that allow coordinated heart contractions.",
    category: "Muscular System",
    difficulty: "medium"
  },
  {
    questionText: "What is the primary function of the nervous system?",
    options: [
      { id: 'A', text: 'Hormone production' },
      { id: 'B', text: 'Blood circulation' },
      { id: 'C', text: 'Information processing and response' },
      { id: 'D', text: 'Nutrient absorption' }
    ],
    correctAnswer: 'C',
    explanation: "The nervous system's primary function is to process information from the environment and coordinate appropriate responses. It consists of the brain, spinal cord, and peripheral nerves.",
    category: "Nervous System",
    difficulty: "easy"
  },
  {
    questionText: "Which molecule carries genetic information from DNA to ribosomes?",
    options: [
      { id: 'A', text: 'tRNA' },
      { id: 'B', text: 'mRNA' },
      { id: 'C', text: 'rRNA' },
      { id: 'D', text: 'DNA polymerase' }
    ],
    correctAnswer: 'B',
    explanation: "Messenger RNA (mRNA) carries genetic information from DNA in the nucleus to ribosomes in the cytoplasm, where proteins are synthesized during translation.",
    category: "Genetics",
    difficulty: "hard"
  },
  {
    questionText: "What is the function of chlorophyll in plants?",
    options: [
      { id: 'A', text: 'Water absorption' },
      { id: 'B', text: 'Light absorption' },
      { id: 'C', text: 'Glucose storage' },
      { id: 'D', text: 'Carbon dioxide transport' }
    ],
    correctAnswer: 'B',
    explanation: "Chlorophyll is the green pigment in plants that absorbs light energy, particularly red and blue wavelengths, for use in photosynthesis. It reflects green light, giving plants their characteristic color.",
    category: "Plant Biology",
    difficulty: "medium"
  },
  {
    questionText: "Which process results in the formation of gametes?",
    options: [
      { id: 'A', text: 'Mitosis' },
      { id: 'B', text: 'Meiosis' },
      { id: 'C', text: 'Binary fission' },
      { id: 'D', text: 'Budding' }
    ],
    correctAnswer: 'B',
    explanation: "Meiosis is the process that produces gametes (sex cells) with half the chromosome number of the parent cell. This reduction division is essential for sexual reproduction.",
    category: "Cell Division",
    difficulty: "hard"
  },
  {
    questionText: "What is the primary function of the kidneys?",
    options: [
      { id: 'A', text: 'Hormone production' },
      { id: 'B', text: 'Blood filtration and waste removal' },
      { id: 'C', text: 'Protein synthesis' },
      { id: 'D', text: 'Oxygen transport' }
    ],
    correctAnswer: 'B',
    explanation: "The kidneys' primary function is to filter blood and remove waste products, excess water, and toxins from the body through urine formation. They also help maintain blood pressure and electrolyte balance.",
    category: "Excretory System",
    difficulty: "medium"
  }
];

async function uploadHesiA2BiologyPractice1() {
  const client = await pool.connect();
  
  try {
    const topicId = 'hesi-a2-biology-practice-1';
    const topicName = 'HESI A2 Biology Practice 1';
    
    console.log(`Uploading ${biologyPractice1Questions.length} questions for ${topicName}...`);
    
    for (let i = 0; i < biologyPractice1Questions.length; i++) {
      const question = biologyPractice1Questions[i];
      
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
    
    console.log(`\n✅ Successfully uploaded ${biologyPractice1Questions.length} questions for ${topicName}`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

uploadHesiA2BiologyPractice1();