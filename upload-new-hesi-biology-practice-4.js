import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function uploadHESIBiologyPractice4() {
  try {
    // First delete existing questions for this practice
    await sql`DELETE FROM questions WHERE topic_id = 'hesi-a2-biology-practice-4'`;
    console.log('Deleted existing HESI Biology Practice 4 questions');

    const questions = [
      {
        question: "What structure regulates the passage of substances into and out of the nucleus?",
        options: ["Mitochondrial membrane", "Nuclear envelope", "Cell membrane", "Endoplasmic reticulum"],
        correct: 1,
        explanation: "The nuclear envelope is a double membrane structure that surrounds the nucleus in eukaryotic cells. It contains nuclear pores, which regulate the movement of molecules such as RNA and proteins between the nucleus and cytoplasm. This selective transport maintains the integrity of the genetic material while allowing essential molecules to move in and out.",
        hasImage: true
      },
      {
        question: "Which of the following is NOT a function of proteins embedded in the plasma membrane?",
        options: ["Cell recognition", "Energy storage", "Signal transduction", "Transport of molecules"],
        correct: 1,
        explanation: "Proteins in the plasma membrane perform various functions, such as transport of molecules, cell recognition, and signal transduction. However, energy storage is primarily the role of macromolecules like lipids and carbohydrates rather than membrane proteins."
      },
      {
        question: "What happens to an animal cell placed in a hypotonic solution?",
        options: ["It shrinks.", "It swells and may burst.", "It remains unchanged.", "It actively pumps water out to maintain balance."],
        correct: 1,
        explanation: "In a hypotonic solution, the concentration of solutes outside the cell is lower than inside. Water moves into the cell via osmosis, causing it to swell. If excessive water enters, the cell may burst (lyse) due to the lack of a rigid cell wall, unlike plant cells, which can withstand the pressure.",
        hasImage: true
      },
      {
        question: "What type of cellular transport requires ATP?",
        options: ["Osmosis", "Facilitated diffusion", "Passive transport", "Active transport"],
        correct: 3,
        explanation: "Active transport requires ATP to move molecules against their concentration gradient, from low to high concentration. This process is carried out by membrane proteins like the sodium-potassium pump, which maintains proper cellular function by regulating ion concentrations."
      },
      {
        question: "In which phase of mitosis do sister chromatids separate?",
        options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
        correct: 2,
        explanation: "During anaphase, the sister chromatids are pulled apart by spindle fibers toward opposite poles of the cell. This ensures that each daughter cell receives an identical set of chromosomes during cell division."
      },
      {
        question: "Which part of the cell synthesizes ribosomal RNA (rRNA)?",
        options: ["Rough endoplasmic reticulum", "Nucleolus", "Golgi apparatus", "Lysosome"],
        correct: 1,
        explanation: "The nucleolus, located within the nucleus, is the site where ribosomal RNA (rRNA) is synthesized and assembled with proteins to form ribosomal subunits, which later function in protein synthesis."
      },
      {
        question: "What is the final electron acceptor in the electron transport chain?",
        options: ["Carbon dioxide", "Oxygen", "ATP", "Glucose"],
        correct: 1,
        explanation: "Oxygen serves as the final electron acceptor in the electron transport chain, a key step in aerobic respiration. It combines with electrons and hydrogen ions to form water, allowing the chain to continue generating ATP efficiently."
      },
      {
        question: "Which macromolecule provides the most energy per gram when metabolized?",
        options: ["Carbohydrates", "Proteins", "Lipids", "Nucleic acids"],
        correct: 2,
        explanation: "Lipids provide the most energy per gram because they have more carbon-hydrogen bonds than carbohydrates or proteins. Each gram of fat yields approximately 9 kcal of energy, while carbohydrates and proteins provide around 4 kcal per gram."
      },
      {
        question: "Which process is responsible for the movement of water across a selectively permeable membrane?",
        options: ["Active transport", "Endocytosis", "Osmosis", "Exocytosis"],
        correct: 2,
        explanation: "Osmosis is the passive movement of water across a selectively permeable membrane from an area of lower solute concentration to an area of higher solute concentration. This process is crucial for maintaining cellular homeostasis."
      },
      {
        question: "Where does photosynthesis take place in a plant cell?",
        options: ["Mitochondria", "Chloroplasts", "Nucleus", "Ribosomes"],
        correct: 1,
        explanation: "Photosynthesis occurs in chloroplasts, where light energy is captured and converted into chemical energy in the form of glucose. Chloroplasts contain chlorophyll, the pigment responsible for absorbing light necessary for the process."
      },
      {
        question: "What is the primary function of ribosomes?",
        options: ["DNA replication", "Protein synthesis", "Lipid metabolism", "Energy production"],
        correct: 1,
        explanation: "Ribosomes are responsible for protein synthesis by translating messenger RNA (mRNA) into polypeptide chains. These proteins play essential roles in cellular structure and function."
      },
      {
        question: "Which of the following best describes a eukaryotic cell?",
        options: ["Lacks a nucleus", "Has membrane-bound organelles", "Lacks DNA", "Includes bacteria"],
        correct: 1,
        explanation: "Eukaryotic cells have membrane-bound organelles, including a nucleus, mitochondria, and the endoplasmic reticulum. This distinguishes them from prokaryotic cells, which lack membrane-bound organelles."
      },
      {
        question: "What cellular organelle modifies and packages proteins for transport?",
        options: ["Ribosome", "Golgi apparatus", "Endoplasmic reticulum", "Lysosome"],
        correct: 1,
        explanation: "The Golgi apparatus modifies, sorts, and packages proteins for transport within the cell or for secretion. It is essential for proper protein processing and distribution."
      },
      {
        question: "What is the main function of the lysosome?",
        options: ["Energy production", "Protein synthesis", "Digestion of cellular waste", "DNA replication"],
        correct: 2,
        explanation: "Lysosomes contain digestive enzymes that break down cellular waste, damaged organelles, and foreign invaders like bacteria. They play a key role in cellular cleanup and recycling."
      },
      {
        question: "Which structure allows bacteria to move?",
        options: ["Pili", "Nucleus", "Flagellum", "Capsule"],
        correct: 2,
        explanation: "The flagellum is a whip-like structure that enables bacterial cells to move through their environment. It rotates like a propeller, allowing bacteria to navigate toward nutrients or away from harmful conditions."
      },
      {
        question: "In an ecosystem, what term describes the role an organism plays in its environment?",
        options: ["Habitat", "Biome", "Niche", "Community"],
        correct: 2,
        explanation: "A niche refers to the role an organism plays in its ecosystem, including its interactions with other organisms, its diet, and its behavior. It encompasses how the organism fits into the ecosystem's structure and function."
      },
      {
        question: "Which organelle is primarily responsible for the production of ATP in eukaryotic cells?",
        options: ["Ribosome", "Lysosome", "Mitochondrion", "Golgi apparatus"],
        correct: 2,
        explanation: "The mitochondrion is often referred to as the 'powerhouse of the cell' because it is the primary site of ATP production in eukaryotic cells. ATP is the main energy currency of the cell, required for various cellular processes such as active transport, muscle contraction, and chemical synthesis.",
        hasImage: true
      },
      {
        question: "Which macromolecule serves as the primary structural component of the plasma membrane?",
        options: ["Nucleic acids", "Proteins", "Carbohydrates", "Lipids"],
        correct: 3,
        explanation: "Lipids, specifically phospholipids, serve as the primary structural component of the plasma membrane. The plasma membrane is composed of a phospholipid bilayer, where hydrophilic heads face outward toward the aqueous environment, and hydrophobic tails face inward, forming a selective barrier.",
        hasImage: true
      },
      {
        question: "What is the purpose of the sodium-potassium pump in cells?",
        options: ["To move molecules down their concentration gradient", "To generate ATP for cellular energy", "To establish an electrochemical gradient across the cell membrane", "To break down large molecules into smaller ones"],
        correct: 2,
        explanation: "The sodium-potassium pump is an essential active transport mechanism that helps establish and maintain an electrochemical gradient across the cell membrane. It actively transports sodium ions out of the cell and potassium ions into the cell against their concentration gradients, using ATP as an energy source.",
        hasImage: true
      },
      {
        question: "What term describes the process by which a cell engulfs large particles or other cells?",
        options: ["Pinocytosis", "Exocytosis", "Phagocytosis", "Diffusion"],
        correct: 2,
        explanation: "Phagocytosis is a form of endocytosis in which a cell engulfs large particles, such as bacteria, dead cells, or cellular debris, by surrounding them with its plasma membrane. This process is commonly performed by specialized immune cells called macrophages and neutrophils."
      }
    ];

    // Insert questions one by one
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      await sql`
        INSERT INTO questions (topic_id, topic_name, category, question_text, options, correct_answer, explanation, difficulty)
        VALUES (
          'hesi-a2-biology-practice-4',
          'HESI A2 Biology Practice 4',
          'HESI A2 Biology',
          ${q.question},
          ${JSON.stringify(q.options)},
          ${q.correct},
          ${q.explanation},
          'medium'
        )
      `;
    }

    console.log(`Successfully uploaded ${questions.length} questions for HESI Biology Practice 4`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
    throw error;
  }
}

// Run the upload
uploadHESIBiologyPractice4().catch(console.error);