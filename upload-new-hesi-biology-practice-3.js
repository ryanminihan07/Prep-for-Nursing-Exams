import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function uploadHESIBiologyPractice3() {
  try {
    // First delete existing questions for this practice
    await sql`DELETE FROM questions WHERE topic_id = 'hesi-a2-biology-practice-3'`;
    console.log('Deleted existing HESI Biology Practice 3 questions');

    const questions = [
      {
        question: "Which of the following cell types lacks membrane-bound organelles?",
        options: ["Eukaryotic cells", "Somatic cells", "Prokaryotic cells", "Multicellular cells"],
        correct: 2,
        explanation: "Prokaryotic cells are structurally simpler than eukaryotic cells and lack membrane-bound organelles, including a true nucleus. Instead, their genetic material is found in a region called the nucleoid. Prokaryotic cells, such as bacteria and archaea, are typically unicellular and can thrive in a wide range of environments, from extreme heat to deep-sea vents."
      },
      {
        question: "In the classification of the red fox (Vulpes vulpes), which taxonomic rank represents the genus?",
        options: ["Vulpes", "Canidae", "Carnivora", "Mammalia"],
        correct: 0,
        explanation: "In biological classification, the genus is a rank above species and groups closely related organisms. In this case, Vulpes is the genus, which includes species like the red fox (Vulpes vulpes). The family (Canidae) includes foxes, wolves, and domestic dogs, while the order (Carnivora) and class (Mammalia) represent broader taxonomic levels."
      },
      {
        question: "Which biomolecule serves as the primary immediate energy source for cells?",
        options: ["Lipids", "Proteins", "Carbohydrates", "Nucleic acids"],
        correct: 2,
        explanation: "Carbohydrates are the primary source of immediate energy for cells. Glucose, a simple sugar, is broken down through glycolysis and cellular respiration to generate ATP, the cell's energy currency. While lipids provide long-term energy storage and proteins play structural and enzymatic roles, carbohydrates are most readily used for quick energy production."
      },
      {
        question: "The ability of an organism to maintain stable internal conditions, such as temperature and pH, is known as:",
        options: ["Thermoregulation", "Homeostasis", "Neutralization", "Metabolism"],
        correct: 1,
        explanation: "Homeostasis refers to the regulation of internal conditions within an organism to maintain a stable state, despite external environmental changes. Examples include body temperature regulation, blood glucose levels, and pH balance. This is achieved through feedback mechanisms involving sensors, control centers, and effectors."
      },
      {
        question: "Which nitrogenous base is found in RNA but not in DNA?",
        options: ["Thymine", "Guanine", "Uracil", "Adenine"],
        correct: 2,
        explanation: "RNA contains uracil (U) instead of thymine (T), which is found in DNA. Uracil pairs with adenine during transcription. The presence of uracil is one of the key differences between RNA and DNA, alongside the sugar component (ribose in RNA vs. deoxyribose in DNA) and RNA being typically single-stranded."
      },
      {
        question: "A genetic cross between two plants produces offspring with a 3:1 ratio of dominant to recessive traits. What does this suggest about the parental genotypes?",
        options: ["Both parents are heterozygous", "One parent is homozygous dominant, and the other is homozygous recessive", "Both parents are homozygous dominant", "One parent is heterozygous, and the other is homozygous recessive"],
        correct: 0,
        explanation: "A 3:1 phenotypic ratio in offspring suggests a classic Mendelian monohybrid cross, where both parents are heterozygous (Aa). When crossed (Aa × Aa), the offspring genotypes follow a 1:2:1 ratio (AA, Aa, Aa, aa), but since the dominant trait masks the recessive one, the phenotypic ratio is 3 dominant : 1 recessive."
      },
      {
        question: "Osmotic pressure influences the movement of which substance across a semipermeable membrane?",
        options: ["Solutes", "Proteins", "Ions", "Water"],
        correct: 3,
        explanation: "Osmotic pressure is the force that drives the movement of water across a semipermeable membrane. Water moves from an area of lower solute concentration (hypotonic) to an area of higher solute concentration (hypertonic) to achieve equilibrium. This process is crucial in maintaining cell structure and function."
      },
      {
        question: "Why do smaller cells typically have a higher surface-area-to-volume ratio than larger cells?",
        options: ["It allows for more efficient diffusion of nutrients and gases", "It increases cellular complexity", "It allows for larger organelles", "It decreases metabolic rates"],
        correct: 0,
        explanation: "A higher surface-area-to-volume ratio enables efficient exchange of nutrients, gases, and waste. As cells increase in size, their volume grows faster than their surface area, making diffusion less effective. This is why many large organisms are multicellular, allowing cells to remain small and efficient."
      },
      {
        question: "What does a capital letter represent in a Punnett square?",
        options: ["A recessive allele", "A dominant allele", "A codominant trait", "A heterozygous trait"],
        correct: 1,
        explanation: "In genetic notation, a capital letter (e.g., 'A') represents a dominant allele, which is expressed when present in either a heterozygous (Aa) or homozygous dominant (AA) genotype. A lowercase letter (e.g., 'a') represents a recessive allele, which is only expressed when homozygous recessive (aa)."
      },
      {
        question: "If a homozygous dominant individual and a homozygous recessive individual are crossed, what percentage of their offspring will express the dominant trait?",
        options: ["25%", "50%", "75%", "100%"],
        correct: 3,
        explanation: "A cross between a homozygous dominant (AA) and a homozygous recessive (aa) individual will result in all offspring having the heterozygous genotype (Aa). Since the dominant allele is expressed in heterozygotes, 100% of the offspring will exhibit the dominant trait."
      },
      {
        question: "The liver plays a role in regulating acid-base balance. If it is damaged, which process is most likely to be disrupted?",
        options: ["Cell division", "Homeostasis", "Digestion", "Photosynthesis"],
        correct: 1,
        explanation: "The liver is vital for maintaining homeostasis by metabolizing acids and bases, detoxifying substances, and regulating blood chemistry. Damage to the liver can disrupt pH balance, metabolic processes, and overall homeostasis, leading to systemic health issues."
      },
      {
        question: "Where does photosynthesis primarily occur in plant cells?",
        options: ["Mitochondria", "Golgi apparatus", "Chloroplasts", "Nucleus"],
        correct: 2,
        explanation: "Photosynthesis occurs in the chloroplasts of plant cells, where light energy is converted into chemical energy in the form of glucose. Chlorophyll, the green pigment in chloroplasts, absorbs light to drive the process. The mitochondria, by contrast, break down glucose to generate ATP during cellular respiration."
      },
      {
        question: "Which system provides both innate and adaptive responses to invading pathogens?",
        options: ["Nervous", "Cardiovascular", "Immune", "Muscular"],
        correct: 2,
        explanation: "The immune system consists of two main components: the innate (nonspecific) immune response and the adaptive (specific) immune response. The innate immune system provides immediate protection through physical barriers, phagocytic cells, and chemical mediators. The adaptive immune response involves highly specific recognition of pathogens and memory for future protection."
      },
      {
        question: "What term refers to the total of all biochemical reactions occurring in an organism?",
        options: ["Catabolism", "Anabolism", "Metabolism", "Respiration"],
        correct: 2,
        explanation: "Metabolism is the collective term for all biochemical reactions occurring in an organism. It includes catabolic reactions, which break down complex molecules into simpler ones to release energy, and anabolic reactions, which build complex molecules from simpler ones, requiring energy. Metabolism is essential for cellular function, energy production, and homeostasis."
      },
      {
        question: "Which type of infection is best treated with antibiotics?",
        options: ["Viral", "Bacterial", "Fungal", "Parasitic"],
        correct: 1,
        explanation: "Antibiotics are designed to target bacterial infections by inhibiting bacterial growth or killing bacteria outright. They interfere with essential bacterial processes such as cell wall synthesis, protein production, or DNA replication. Since viruses do not have these bacterial structures, antibiotics are ineffective against viral infections such as the flu or common cold."
      },
      {
        question: "Enzymes increase the rate of chemical reactions by:",
        options: ["Raising the activation energy", "Changing the substrate into a different molecule", "Lowering the activation energy", "Removing the product from the reaction site"],
        correct: 2,
        explanation: "Enzymes function as biological catalysts by lowering the activation energy required for a reaction to occur. This allows biochemical reactions to proceed more efficiently and at a faster rate, without requiring excessive heat or energy input. Enzymes remain unchanged after the reaction, allowing them to catalyze multiple reactions."
      },
      {
        question: "Which of the following is a qualitative observation?",
        options: ["The solution has a pH of 7.2.", "The mass of the object is 2.5 kg.", "The plant's leaves are dark green.", "The speed of the car is 60 km/h."],
        correct: 2,
        explanation: "Qualitative observations describe characteristics or qualities of an object without using numbers or measurements. The color of a plant's leaves is a qualitative property, while measurements of pH, mass, or speed are quantitative observations."
      },
      {
        question: "Which type of transport occurs without the use of cellular energy?",
        options: ["Endocytosis", "Active transport", "Passive transport", "Sodium-potassium pump"],
        correct: 2,
        explanation: "Passive transport allows substances to move across cell membranes without the need for ATP (cellular energy). It relies on concentration gradients, allowing molecules to move from areas of higher concentration to areas of lower concentration. Examples of passive transport include simple diffusion, facilitated diffusion, and osmosis."
      },
      {
        question: "Which phase of mitosis immediately precedes cytokinesis?",
        options: ["Prophase", "Anaphase", "Metaphase", "Telophase"],
        correct: 3,
        explanation: "Telophase is the final stage of mitosis before cytokinesis. During telophase, the nuclear membrane re-forms around each set of separated chromosomes, and the chromosomes begin to decondense. In animal cells, a cleavage furrow forms, leading to cytokinesis, while in plant cells, a cell plate forms between the daughter cells."
      },
      {
        question: "What process involves the movement of water across a semipermeable membrane due to concentration differences?",
        options: ["Facilitated diffusion", "Active transport", "Osmosis", "Endocytosis"],
        correct: 2,
        explanation: "Osmosis is the passive transport of water across a semipermeable membrane from an area of lower solute concentration to an area of higher solute concentration. This movement helps cells maintain homeostasis and is important in processes like hydration, kidney function, and plant water absorption."
      }
    ];

    // Insert questions one by one
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      await sql`
        INSERT INTO questions (topic_id, topic_name, category, question_text, options, correct_answer, explanation, difficulty)
        VALUES (
          'hesi-a2-biology-practice-3',
          'HESI A2 Biology Practice 3',
          'HESI A2 Biology',
          ${q.question},
          ${JSON.stringify(q.options)},
          ${q.correct},
          ${q.explanation},
          'medium'
        )
      `;
    }

    console.log(`Successfully uploaded ${questions.length} questions for HESI Biology Practice 3`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
    throw error;
  }
}

// Run the upload
uploadHESIBiologyPractice3().catch(console.error);