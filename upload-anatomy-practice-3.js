import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

// HESI A2 Anatomy & Physiology Practice 3 - Integumentary, Immune, and Sensory Systems
const practice3Questions = [
  {
    question: "Which layer of the epidermis contains melanocytes?",
    options: ["Stratum corneum", "Stratum basale", "Stratum granulosum", "Stratum spinosum"],
    correct: 1,
    explanation: "Melanocytes are found in the stratum basale (basal layer) where they produce melanin to protect against UV radiation."
  },
  {
    question: "What is the primary function of sebaceous glands?",
    options: ["Temperature regulation", "Producing sebum", "Filtering blood", "Producing sweat"],
    correct: 1,
    explanation: "Sebaceous glands produce sebum, an oily substance that lubricates and waterproofs the skin and hair."
  },
  {
    question: "Which cells are responsible for adaptive immunity?",
    options: ["Neutrophils", "Lymphocytes", "Platelets", "Red blood cells"],
    correct: 1,
    explanation: "Lymphocytes (T cells and B cells) are responsible for adaptive immunity, providing specific responses to antigens."
  },
  {
    question: "What structure in the eye controls the amount of light entering?",
    options: ["Cornea", "Lens", "Iris", "Retina"],
    correct: 2,
    explanation: "The iris controls the amount of light entering the eye by adjusting the size of the pupil."
  },
  {
    question: "Which part of the ear contains the organ of Corti?",
    options: ["Outer ear", "Middle ear", "Cochlea", "Semicircular canals"],
    correct: 2,
    explanation: "The organ of Corti is located in the cochlea and contains hair cells that convert sound vibrations to nerve impulses."
  },
  {
    question: "What type of immunity is provided by antibodies?",
    options: ["Innate immunity", "Humoral immunity", "Cell-mediated immunity", "Passive immunity"],
    correct: 1,
    explanation: "Humoral immunity is provided by antibodies circulating in body fluids, produced by B cells."
  },
  {
    question: "Which structure focuses light onto the retina?",
    options: ["Cornea", "Lens", "Pupil", "Vitreous humor"],
    correct: 1,
    explanation: "The lens changes shape to focus light rays precisely onto the retina for clear vision."
  },
  {
    question: "What is the function of the arrector pili muscles?",
    options: ["Produce sweat", "Cause goosebumps", "Produce sebum", "Filter blood"],
    correct: 1,
    explanation: "Arrector pili muscles contract to cause hair to stand up, creating goosebumps in response to cold or fear."
  },
  {
    question: "Which cells engulf and destroy pathogens through phagocytosis?",
    options: ["B cells", "T cells", "Macrophages", "Plasma cells"],
    correct: 2,
    explanation: "Macrophages are large phagocytic cells that engulf and destroy pathogens, dead cells, and foreign substances."
  },
  {
    question: "What part of the eye contains photoreceptors?",
    options: ["Cornea", "Lens", "Iris", "Retina"],
    correct: 3,
    explanation: "The retina contains photoreceptors (rods and cones) that detect light and convert it to neural signals."
  },
  {
    question: "Which glands produce earwax?",
    options: ["Sebaceous glands", "Ceruminous glands", "Sudoriferous glands", "Mammary glands"],
    correct: 1,
    explanation: "Ceruminous glands in the ear canal produce cerumen (earwax) to trap debris and protect the ear."
  },
  {
    question: "What is the primary function of T cells?",
    options: ["Produce antibodies", "Cell-mediated immunity", "Blood clotting", "Oxygen transport"],
    correct: 1,
    explanation: "T cells provide cell-mediated immunity by directly attacking infected cells and coordinating immune responses."
  },
  {
    question: "Which structure of the skin is responsible for fingerprints?",
    options: ["Epidermis", "Dermis", "Hypodermis", "Stratum corneum"],
    correct: 1,
    explanation: "The dermis contains ridges that create the unique patterns we see as fingerprints on the epidermis."
  },
  {
    question: "What type of vision cells function best in low light?",
    options: ["Cones", "Rods", "Ganglion cells", "Bipolar cells"],
    correct: 1,
    explanation: "Rods are photoreceptors that function in low light conditions and are responsible for night vision."
  },
  {
    question: "Which part of the ear is responsible for hearing?",
    options: ["Semicircular canals", "Vestibule", "Cochlea", "Tympanic membrane"],
    correct: 2,
    explanation: "The cochlea contains hair cells that convert sound vibrations into electrical signals for hearing."
  },
  {
    question: "What cells produce antibodies?",
    options: ["T cells", "Plasma cells", "Neutrophils", "Macrophages"],
    correct: 1,
    explanation: "Plasma cells are activated B cells that produce and secrete antibodies specific to antigens."
  },
  {
    question: "Which layer of skin contains blood vessels and nerves?",
    options: ["Epidermis", "Dermis", "Stratum corneum", "Stratum basale"],
    correct: 1,
    explanation: "The dermis contains blood vessels, nerves, hair follicles, and glands, providing sensation and nutrition."
  },
  {
    question: "What is the clear front layer of the eye called?",
    options: ["Lens", "Iris", "Cornea", "Sclera"],
    correct: 2,
    explanation: "The cornea is the clear, dome-shaped front layer that helps focus light entering the eye."
  },
  {
    question: "Which cells are the first responders to infection?",
    options: ["Lymphocytes", "Neutrophils", "Platelets", "Red blood cells"],
    correct: 1,
    explanation: "Neutrophils are the most abundant white blood cells and are first to arrive at infection sites."
  },
  {
    question: "What part of the ear maintains balance?",
    options: ["Cochlea", "Semicircular canals", "Tympanic membrane", "Auditory canal"],
    correct: 1,
    explanation: "The semicircular canals detect rotational movement and help maintain balance and spatial orientation."
  },
  {
    question: "Which type of sweat gland is found in the armpit?",
    options: ["Eccrine glands", "Apocrine glands", "Sebaceous glands", "Ceruminous glands"],
    correct: 1,
    explanation: "Apocrine glands are found in areas like the armpit and produce thicker sweat containing proteins and lipids."
  },
  {
    question: "What gives skin its color?",
    options: ["Keratin", "Melanin", "Collagen", "Elastin"],
    correct: 1,
    explanation: "Melanin is the pigment produced by melanocytes that gives skin, hair, and eyes their color."
  },
  {
    question: "Which part of the immune system provides immediate defense?",
    options: ["Adaptive immunity", "Innate immunity", "Humoral immunity", "Cell-mediated immunity"],
    correct: 1,
    explanation: "Innate immunity provides immediate, non-specific defense against pathogens through barriers and phagocytic cells."
  },
  {
    question: "What structure vibrates in response to sound waves?",
    options: ["Cochlea", "Semicircular canals", "Tympanic membrane", "Auditory nerve"],
    correct: 2,
    explanation: "The tympanic membrane (eardrum) vibrates in response to sound waves, transmitting vibrations to the middle ear."
  },
  {
    question: "Which cells remember previous infections?",
    options: ["Neutrophils", "Memory cells", "Platelets", "Red blood cells"],
    correct: 1,
    explanation: "Memory cells are specialized lymphocytes that remember specific antigens and provide faster responses upon re-exposure."
  },
  {
    question: "What is the white part of the eye called?",
    options: ["Cornea", "Iris", "Sclera", "Retina"],
    correct: 2,
    explanation: "The sclera is the white, fibrous outer layer of the eye that provides structure and protection."
  },
  {
    question: "Which glands help regulate body temperature?",
    options: ["Sebaceous glands", "Sudoriferous glands", "Ceruminous glands", "Mammary glands"],
    correct: 1,
    explanation: "Sudoriferous (sweat) glands help regulate body temperature through evaporative cooling."
  },
  {
    question: "What type of cells detect color?",
    options: ["Rods", "Cones", "Ganglion cells", "Bipolar cells"],
    correct: 1,
    explanation: "Cones are photoreceptors that detect color and function best in bright light conditions."
  },
  {
    question: "Which component of skin provides strength and flexibility?",
    options: ["Melanin", "Keratin", "Collagen", "Sebum"],
    correct: 2,
    explanation: "Collagen fibers in the dermis provide strength, while elastin fibers provide flexibility to the skin."
  },
  {
    question: "What is the function of immunoglobulins?",
    options: ["Transport oxygen", "Fight infections", "Clot blood", "Regulate temperature"],
    correct: 1,
    explanation: "Immunoglobulins (antibodies) fight infections by binding to specific antigens and neutralizing them."
  },
  {
    question: "Which structure connects the middle ear to the throat?",
    options: ["Auditory canal", "Eustachian tube", "Cochlea", "Semicircular canals"],
    correct: 1,
    explanation: "The Eustachian tube connects the middle ear to the throat and helps equalize pressure."
  },
  {
    question: "What layer of skin is constantly shed and replaced?",
    options: ["Dermis", "Hypodermis", "Stratum corneum", "Stratum basale"],
    correct: 2,
    explanation: "The stratum corneum is the outermost layer of dead skin cells that are constantly shed and replaced."
  },
  {
    question: "Which cells coordinate the immune response?",
    options: ["B cells", "Helper T cells", "Neutrophils", "Red blood cells"],
    correct: 1,
    explanation: "Helper T cells coordinate the immune response by activating other immune cells and directing the attack."
  },
  {
    question: "What part of the eye can change shape to focus?",
    options: ["Cornea", "Lens", "Iris", "Retina"],
    correct: 1,
    explanation: "The lens can change shape (accommodate) to focus on objects at different distances."
  },
  {
    question: "Which sensory receptors detect touch and pressure?",
    options: ["Thermoreceptors", "Mechanoreceptors", "Nociceptors", "Chemoreceptors"],
    correct: 1,
    explanation: "Mechanoreceptors in the skin detect mechanical stimuli like touch, pressure, and vibration."
  },
  {
    question: "What is the function of the aqueous humor?",
    options: ["Focus light", "Maintain eye pressure", "Detect color", "Transmit nerve signals"],
    correct: 1,
    explanation: "Aqueous humor maintains intraocular pressure and provides nutrients to the eye's structures."
  },
  {
    question: "Which type of immunity is inherited?",
    options: ["Adaptive immunity", "Acquired immunity", "Innate immunity", "Humoral immunity"],
    correct: 2,
    explanation: "Innate immunity is inherited and provides immediate, non-specific defense mechanisms present from birth."
  },
  {
    question: "What structure amplifies sound in the middle ear?",
    options: ["Tympanic membrane", "Ossicles", "Cochlea", "Auditory nerve"],
    correct: 1,
    explanation: "The ossicles (malleus, incus, stapes) amplify sound vibrations from the eardrum to the inner ear."
  },
  {
    question: "Which cells destroy infected body cells?",
    options: ["B cells", "Helper T cells", "Cytotoxic T cells", "Plasma cells"],
    correct: 2,
    explanation: "Cytotoxic T cells (killer T cells) destroy infected, damaged, or cancerous body cells."
  },
  {
    question: "What gives the skin its waterproof quality?",
    options: ["Melanin", "Keratin", "Collagen", "Elastin"],
    correct: 1,
    explanation: "Keratin in the stratum corneum provides the skin's waterproof barrier and protective qualities."
  },
  {
    question: "Which part of the ear converts sound to electrical signals?",
    options: ["Tympanic membrane", "Ossicles", "Hair cells", "Auditory canal"],
    correct: 2,
    explanation: "Hair cells in the cochlea convert mechanical sound vibrations into electrical nerve signals."
  },
  {
    question: "What type of cell produces histamine during allergic reactions?",
    options: ["Neutrophils", "Basophils", "Eosinophils", "Lymphocytes"],
    correct: 1,
    explanation: "Basophils and mast cells release histamine during allergic reactions, causing inflammation and symptoms."
  }
];

async function uploadPractice3() {
  const topicId = 'hesi-a2-anatomy-physiology-practice-3';
  const topicName = 'HESI A2 Anatomy & Physiology Practice 3';
  
  // Delete existing questions for this topic
  await sql`DELETE FROM questions WHERE topic_id = ${topicId}`;
  
  for (const q of practice3Questions) {
    await sql`
      INSERT INTO questions (
        topic_id, 
        topic_name, 
        question_text, 
        options, 
        correct_answer, 
        explanation,
        category,
        difficulty
      ) VALUES (
        ${topicId}, 
        ${topicName}, 
        ${q.question}, 
        ${JSON.stringify(q.options)}, 
        ${q.correct.toString()}, 
        ${q.explanation},
        'HESI A2 Anatomy & Physiology',
        'Medium'
      )
    `;
  }
  
  console.log(`Successfully uploaded ${practice3Questions.length} questions for ${topicName}`);
}

uploadPractice3().catch(console.error);