import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function uploadHESIBiologyPractice1() {
  try {
    // Delete existing questions for this practice
    await sql`DELETE FROM questions WHERE topic_id = 'hesi-a2-biology-practice-1'`;
    console.log('Deleted existing HESI Biology Practice 1 questions');

    // All 31 questions from HESI Biology Practice 1
    const questions = [
      {
        question: "Which part of the inner ear is primarily responsible for converting sound waves into nerve signals?",
        options: ["Vestibule", "Cochlea", "Eustachian tube", "Semicircular canals"],
        correct: 1,
        explanation: "The cochlea is a spiral-shaped, fluid-filled structure in the inner ear that contains hair cells responsible for translating sound vibrations into electrical signals sent to the brain."
      },
      {
        question: "The hammer, anvil, and stirrup are small bones found in which part of the body?",
        options: ["Larynx", "Skull", "Middle ear", "Nasal cavity"],
        correct: 2,
        explanation: "The hammer (malleus), anvil (incus), and stirrup (stapes) are the three small bones in the middle ear responsible for transmitting sound vibrations from the eardrum to the inner ear."
      },
      {
        question: "A person who struggles to see distant objects clearly but has no trouble reading up close is experiencing which condition?",
        options: ["Hyperopia", "Myopia", "Astigmatism", "Glaucoma"],
        correct: 1,
        explanation: "Myopia, or nearsightedness, occurs when the eye's shape causes light to focus in front of the retina, making distant objects appear blurry while near objects remain clear."
      },
      {
        question: "In which part of a long bone does growth primarily occur during childhood and adolescence?",
        options: ["Medullary cavity", "Periosteum", "Epiphyseal plate", "Compact bone"],
        correct: 2,
        explanation: "The epiphyseal plate, also known as the growth plate, is a region of cartilage at the ends of long bones where new bone tissue forms, allowing bones to lengthen during growth."
      },
      {
        question: "Which hormone is primarily responsible for the development of secondary sexual characteristics in males?",
        options: ["Estrogen", "Progesterone", "Testosterone", "Oxytocin"],
        correct: 2,
        explanation: "Testosterone is an androgen hormone that stimulates male puberty changes, such as the growth of facial and body hair, deepening of the voice, and increased muscle mass."
      },
      {
        question: "The tibialis anterior muscle plays a key role in which movement?",
        options: ["Extending the knee", "Flexing the elbow", "Dorsiflexing the foot", "Rotating the hip"],
        correct: 2,
        explanation: "The tibialis anterior is a muscle located in the lower leg that is responsible for dorsiflexion, which involves pulling the foot upward toward the shin."
      },
      {
        question: "Which component of red blood cells binds to oxygen for transport throughout the body?",
        options: ["Platelets", "Hemoglobin", "Leukocytes", "Plasma"],
        correct: 1,
        explanation: "Hemoglobin is a protein in red blood cells that binds to oxygen in the lungs and carries it to tissues throughout the body."
      },
      {
        question: "The layer of skin that contains sensory receptors, blood vessels, and hair follicles is called the:",
        options: ["Epidermis", "Hypodermis", "Dermis", "Subcutaneous tissue"],
        correct: 2,
        explanation: "The dermis is the middle layer of skin that contains nerve endings for sensation, blood vessels for circulation, and hair follicles."
      },
      {
        question: "Which structure is positioned superior to the diaphragm and to the left of the mediastinum?",
        options: ["Liver", "Left lung", "Pancreas", "Gallbladder"],
        correct: 1,
        explanation: "The left lung is located above the diaphragm and to the left of the mediastinum, which contains the heart and major blood vessels."
      },
      {
        question: "Chemoreceptors involved in respiratory regulation are primarily stimulated by which factor?",
        options: ["Decrease in blood glucose", "Rise in carbon dioxide and drop in oxygen levels", "Increase in heart rate", "Decrease in body temperature"],
        correct: 1,
        explanation: "Chemoreceptors in the carotid and aortic bodies detect high carbon dioxide and low oxygen levels in the blood, triggering an increase in breathing rate to restore balance."
      },
      {
        question: "Which organ is responsible for filtering waste from the blood?",
        options: ["Liver", "Lungs", "Kidneys", "Pancreas"],
        correct: 2,
        explanation: "The kidneys filter waste, excess fluids, and toxins from the blood to form urine. They also help regulate blood pressure, electrolyte balance, and red blood cell production."
      },
      {
        question: "What is the primary function of red blood cells?",
        options: ["Fight infections", "Transport oxygen", "Produce antibodies", "Clot blood"],
        correct: 1,
        explanation: "Red blood cells (erythrocytes) contain hemoglobin, which binds oxygen in the lungs and delivers it to tissues throughout the body."
      },
      {
        question: "Which part of the brain controls balance and coordination?",
        options: ["Cerebrum", "Cerebellum", "Hypothalamus", "Medulla oblongata"],
        correct: 1,
        explanation: "The cerebellum is responsible for coordinating voluntary movements, maintaining balance, and fine-tuning motor activity."
      },
      {
        question: "Which macromolecule is the primary source of energy for the human body?",
        options: ["Proteins", "Carbohydrates", "Lipids", "Nucleic acids"],
        correct: 1,
        explanation: "Carbohydrates are the body's main energy source, as they are broken down into glucose, which fuels cellular activities."
      },
      {
        question: "What is the smallest unit of life?",
        options: ["Atom", "Molecule", "Cell", "Tissue"],
        correct: 2,
        explanation: "The cell is the fundamental unit of life, capable of carrying out all life processes."
      },
      {
        question: "Which organelle is responsible for energy production in cells?",
        options: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi apparatus"],
        correct: 2,
        explanation: "The mitochondrion is known as the 'powerhouse of the cell' because it produces ATP through cellular respiration."
      },
      {
        question: "What is the primary function of the respiratory system?",
        options: ["Transport oxygen and remove carbon dioxide", "Digest food", "Regulate body temperature", "Produce red blood cells"],
        correct: 0,
        explanation: "The respiratory system ensures oxygen enters the blood and carbon dioxide is expelled."
      },
      {
        question: "Which type of joint allows for the greatest range of motion?",
        options: ["Hinge joint", "Ball-and-socket joint", "Pivot joint", "Gliding joint"],
        correct: 1,
        explanation: "Ball-and-socket joints (found in the shoulder and hip) allow movement in all directions, including rotation."
      },
      {
        question: "Which blood vessel carries oxygen-rich blood away from the heart?",
        options: ["Vein", "Artery", "Capillary", "Lymphatic vessel"],
        correct: 1,
        explanation: "Arteries carry oxygen-rich blood from the heart to body tissues."
      },
      {
        question: "What is the primary function of the digestive system?",
        options: ["Absorb oxygen", "Break down food and absorb nutrients", "Regulate blood sugar levels", "Produce red blood cells"],
        correct: 1,
        explanation: "The digestive system breaks down food into nutrients that the body absorbs for energy and growth."
      },
      {
        question: "What is the primary function of white blood cells?",
        options: ["Transport oxygen", "Fight infections", "Store energy", "Produce hormones"],
        correct: 1,
        explanation: "White blood cells (leukocytes) are part of the immune system and help fight infections by attacking pathogens."
      },
      {
        question: "Which type of muscle is found in the walls of internal organs?",
        options: ["Skeletal muscle", "Cardiac muscle", "Smooth muscle", "Voluntary muscle"],
        correct: 2,
        explanation: "Smooth muscle is found in the walls of internal organs and blood vessels, and it contracts involuntarily."
      },
      {
        question: "Which part of the eye regulates the amount of light entering the pupil?",
        options: ["Retina", "Cornea", "Lens", "Iris"],
        correct: 3,
        explanation: "The iris adjusts the size of the pupil to control how much light enters the eye."
      },
      {
        question: "What is the primary function of the kidneys?",
        options: ["Produce hormones", "Filter waste from the blood", "Store bile", "Absorb nutrients"],
        correct: 1,
        explanation: "The kidneys filter waste products from the blood and regulate fluid balance by producing urine."
      },
      {
        question: "Which biomolecule is primarily responsible for storing genetic information?",
        options: ["Carbohydrates", "Proteins", "Lipids", "Nucleic acids"],
        correct: 3,
        explanation: "Nucleic acids (DNA and RNA) store and transmit genetic information necessary for cell function and reproduction."
      },
      {
        question: "What is the primary function of the liver?",
        options: ["Filter blood", "Produce bile", "Store oxygen", "Regulate heart rate"],
        correct: 1,
        explanation: "The liver produces bile, which aids in fat digestion, and also detoxifies harmful substances and regulates blood sugar."
      },
      {
        question: "Which structure connects muscle to bone?",
        options: ["Ligament", "Tendon", "Cartilage", "Fascia"],
        correct: 1,
        explanation: "Tendons are fibrous connective tissues that connect muscles to bones, allowing movement when muscles contract."
      },
      {
        question: "What is the function of the pancreas?",
        options: ["Produce bile", "Filter blood", "Regulate blood sugar", "Store fat"],
        correct: 2,
        explanation: "The pancreas produces insulin and glucagon to regulate blood sugar levels and also produces digestive enzymes."
      },
      {
        question: "Which part of the neuron receives signals from other neurons?",
        options: ["Axon", "Dendrite", "Cell body", "Myelin sheath"],
        correct: 1,
        explanation: "Dendrites are branched extensions of neurons that receive signals from other neurons and transmit them to the cell body."
      },
      {
        question: "What is the primary function of the spleen?",
        options: ["Produce bile", "Filter blood and remove old red blood cells", "Store oxygen", "Regulate temperature"],
        correct: 1,
        explanation: "The spleen filters blood, removes old or damaged red blood cells, and plays a role in immune function."
      },
      {
        question: "Which hormone regulates the body's circadian rhythm?",
        options: ["Insulin", "Melatonin", "Cortisol", "Adrenaline"],
        correct: 1,
        explanation: "Melatonin, produced by the pineal gland, regulates sleep-wake cycles and circadian rhythms."
      }
    ];

    // Insert questions one by one
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      await sql`
        INSERT INTO questions (topic_id, topic_name, category, question_text, options, correct_answer, explanation, difficulty, order_index)
        VALUES (
          'hesi-a2-biology-practice-1',
          'HESI A2 Biology Practice 1',
          'HESI A2 Biology',
          ${q.question},
          ${JSON.stringify(q.options)},
          ${q.correct},
          ${q.explanation},
          'medium',
          ${i}
        )
      `;
    }

    console.log(`Successfully uploaded ${questions.length} questions for HESI Biology Practice 1`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
  }
}

uploadHESIBiologyPractice1();