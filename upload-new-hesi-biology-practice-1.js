import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function uploadHESIBiologyPractice1() {
  try {
    // First delete existing questions for this practice
    await sql`DELETE FROM questions WHERE topic_id = 'hesi-a2-biology-practice-1'`;
    console.log('Deleted existing HESI Biology Practice 1 questions');

    const questions = [
      {
        question: "Which part of the inner ear is primarily responsible for converting sound waves into nerve signals?",
        options: ["Vestibule", "Cochlea", "Eustachian tube", "Semicircular canals"],
        correct: 1,
        explanation: "The cochlea is a spiral-shaped, fluid-filled structure in the inner ear that contains hair cells responsible for translating sound vibrations into electrical signals sent to the brain. Choice A (Vestibule) is incorrect because it is involved in balance, not hearing. Choice C (Eustachian tube) is incorrect because it helps regulate air pressure in the middle ear but does not process sound. Choice D (Semicircular canals) is incorrect because they play a role in balance and equilibrium, not hearing."
      },
      {
        question: "The hammer, anvil, and stirrup are small bones found in which part of the body?",
        options: ["Larynx", "Skull", "Middle ear", "Nasal cavity"],
        correct: 2,
        explanation: "The hammer (malleus), anvil (incus), and stirrup (stapes) are the three small bones in the middle ear responsible for transmitting sound vibrations from the eardrum to the inner ear. Choice A (Larynx) is incorrect because the larynx contains vocal cords but no bones. Choice B (Skull) is incorrect because, although the ear is located in the skull, these specific bones are only found in the middle ear. Choice D (Nasal cavity) is incorrect because the nasal cavity contains cartilage and soft tissue, not these auditory bones."
      },
      {
        question: "A person who struggles to see distant objects clearly but has no trouble reading up close is experiencing which condition?",
        options: ["Hyperopia", "Myopia", "Astigmatism", "Glaucoma"],
        correct: 1,
        explanation: "Myopia, or nearsightedness, occurs when the eye's shape causes light to focus in front of the retina, making distant objects appear blurry while near objects remain clear. Choice A (Hyperopia) is incorrect because it refers to farsightedness, where near objects appear blurry. Choice C (Astigmatism) is incorrect because it results from an irregular cornea shape, affecting vision at all distances. Choice D (Glaucoma) is incorrect because it is an eye condition that damages the optic nerve, often causing peripheral vision loss rather than blurred distance vision."
      },
      {
        question: "In which part of a long bone does growth primarily occur during childhood and adolescence?",
        options: ["Medullary cavity", "Periosteum", "Epiphyseal plate", "Compact bone"],
        correct: 2,
        explanation: "The epiphyseal plate, also known as the growth plate, is a region of cartilage at the ends of long bones where new bone tissue forms, allowing bones to lengthen during growth. Choice A (Medullary cavity) is incorrect because it houses bone marrow but does not contribute to bone lengthening. Choice B (Periosteum) is incorrect because it is the outer covering of the bone that supports growth in thickness, not length. Choice D (Compact bone) is incorrect because it provides strength and support but does not contribute to longitudinal bone growth."
      },
      {
        question: "Which hormone is primarily responsible for the development of secondary sexual characteristics in males?",
        options: ["Estrogen", "Progesterone", "Testosterone", "Oxytocin"],
        correct: 2,
        explanation: "Testosterone is an androgen hormone that stimulates male puberty changes, such as the growth of facial and body hair, deepening of the voice, and increased muscle mass. Choice A (Estrogen) is incorrect because it is the primary female sex hormone responsible for female reproductive development. Choice B (Progesterone) is incorrect because it helps regulate the menstrual cycle and pregnancy. Choice D (Oxytocin) is incorrect because it plays a role in childbirth and social bonding but does not influence puberty-related changes."
      },
      {
        question: "The tibialis anterior muscle plays a key role in which movement?",
        options: ["Extending the knee", "Flexing the elbow", "Dorsiflexing the foot", "Rotating the hip"],
        correct: 2,
        explanation: "The tibialis anterior is a muscle located in the lower leg that is responsible for dorsiflexion, which involves pulling the foot upward toward the shin. Choice A (Extending the knee) is incorrect because knee extension is primarily performed by the quadriceps. Choice B (Flexing the elbow) is incorrect because this movement is controlled by the biceps brachii and brachialis. Choice D (Rotating the hip) is incorrect because the hip rotators, such as the gluteal muscles, control this action."
      },
      {
        question: "Which component of red blood cells binds to oxygen for transport throughout the body?",
        options: ["Platelets", "Hemoglobin", "Leukocytes", "Plasma"],
        correct: 1,
        explanation: "Hemoglobin is a protein in red blood cells that binds to oxygen in the lungs and carries it to tissues throughout the body. Choice A (Platelets) is incorrect because platelets help with blood clotting, not oxygen transport. Choice C (Leukocytes) is incorrect because leukocytes (white blood cells) are involved in immune function. Choice D (Plasma) is incorrect because plasma is the liquid component of blood that transports nutrients and hormones but does not directly bind to oxygen."
      },
      {
        question: "The layer of skin that contains sensory receptors, blood vessels, and hair follicles is called the:",
        options: ["Epidermis", "Hypodermis", "Dermis", "Subcutaneous tissue"],
        correct: 2,
        explanation: "The dermis is the middle layer of skin that contains nerve endings for sensation, blood vessels for circulation, and hair follicles. Choice A (Epidermis) is incorrect because it is the outermost layer that provides protection but lacks nerve endings and blood vessels. Choice B (Hypodermis) is incorrect because it refers to a layer of fat and connective tissue beneath the dermis. Choice D (Subcutaneous tissue) is incorrect because, while it provides insulation and cushioning, it does not contain sensory receptors."
      },
      {
        question: "Which structure is positioned superior to the diaphragm and to the left of the mediastinum?",
        options: ["Liver", "Left lung", "Pancreas", "Gallbladder"],
        correct: 1,
        explanation: "The left lung is located above the diaphragm and to the left of the mediastinum, which contains the heart and major blood vessels. Choice A (Liver) is incorrect because it is found in the upper right quadrant of the abdomen, below the diaphragm. Choice C (Pancreas) is incorrect because it is located in the abdomen, behind the stomach. Choice D (Gallbladder) is incorrect because it is located beneath the liver on the right side of the body."
      },
      {
        question: "Chemoreceptors involved in respiratory regulation are primarily stimulated by which factor?",
        options: ["Decrease in blood glucose", "Rise in carbon dioxide and drop in oxygen levels", "Increase in heart rate", "Decrease in body temperature"],
        correct: 1,
        explanation: "Chemoreceptors in the carotid and aortic bodies detect high carbon dioxide and low oxygen levels in the blood, triggering an increase in breathing rate to restore balance. Choice A (Decrease in blood glucose) is incorrect because blood glucose levels are monitored by pancreatic cells, not respiratory chemoreceptors. Choice C (Increase in heart rate) is incorrect because heart rate changes are regulated by baroreceptors, not chemoreceptors. Choice D (Decrease in body temperature) is incorrect because thermoreceptors, not chemoreceptors, detect changes in body temperature."
      },
      {
        question: "Which organ is responsible for filtering waste from the blood?",
        options: ["Liver", "Lungs", "Kidneys", "Pancreas"],
        correct: 2,
        explanation: "The kidneys filter waste, excess fluids, and toxins from the blood to form urine. They also help regulate blood pressure, electrolyte balance, and red blood cell production. Choice A (Liver) is incorrect because the liver detoxifies chemicals, metabolizes drugs, and produces bile. Choice B (Lungs) is incorrect because the lungs primarily facilitate gas exchange, removing carbon dioxide from the blood. Choice D (Pancreas) is incorrect because the pancreas regulates blood sugar levels and aids digestion through enzyme production."
      },
      {
        question: "What is the primary function of red blood cells?",
        options: ["Fight infections", "Transport oxygen", "Produce antibodies", "Clot blood"],
        correct: 1,
        explanation: "Red blood cells (erythrocytes) contain hemoglobin, which binds oxygen in the lungs and delivers it to tissues throughout the body. Choice A (Fight infections) is incorrect because white blood cells are responsible for immune defense. Choice C (Produce antibodies) is incorrect because antibodies are produced by B lymphocytes, a type of white blood cell. Choice D (Clot blood) is incorrect because platelets and clotting factors, not red blood cells, are responsible for blood clotting."
      },
      {
        question: "Which part of the brain controls balance and coordination?",
        options: ["Cerebrum", "Cerebellum", "Hypothalamus", "Medulla oblongata"],
        correct: 1,
        explanation: "The cerebellum is responsible for coordinating voluntary movements, maintaining balance, and fine-tuning motor activity. Choice A (Cerebrum) is incorrect because it controls higher cognitive functions such as thought, memory, and voluntary movement. Choice C (Hypothalamus) is incorrect because it regulates homeostasis, including hunger, thirst, and body temperature. Choice D (Medulla oblongata) is incorrect because it controls involuntary functions such as breathing and heart rate."
      },
      {
        question: "Which macromolecule is the primary source of energy for the human body?",
        options: ["Proteins", "Carbohydrates", "Lipids", "Nucleic acids"],
        correct: 1,
        explanation: "Carbohydrates are the body's main energy source, as they are broken down into glucose, which fuels cellular activities. Choice A (Proteins) is incorrect because proteins primarily function in tissue repair, enzyme production, and cell signaling. Choice C (Lipids) is incorrect because lipids serve as long-term energy storage and structural components of cell membranes. Choice D (Nucleic acids) is incorrect because nucleic acids (DNA and RNA) store and transmit genetic information."
      },
      {
        question: "What is the smallest unit of life?",
        options: ["Atom", "Molecule", "Cell", "Tissue"],
        correct: 2,
        explanation: "The cell is the fundamental unit of life, capable of carrying out all life processes. Choice A (Atom) is incorrect because atoms are the smallest unit of matter but not of life. Choice B (Molecule) is incorrect because molecules are composed of atoms but do not function independently as living units. Choice D (Tissue) is incorrect because tissues are composed of multiple cells working together."
      },
      {
        question: "Which organelle is responsible for energy production in cells?",
        options: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi apparatus"],
        correct: 2,
        explanation: "The mitochondrion is known as the 'powerhouse of the cell' because it produces ATP through cellular respiration. Choice A (Nucleus) is incorrect because the nucleus stores genetic material and controls cell activities. Choice B (Ribosome) is incorrect because ribosomes synthesize proteins but do not generate energy. Choice D (Golgi apparatus) is incorrect because it modifies, packages, and distributes proteins."
      },
      {
        question: "What is the primary function of the respiratory system?",
        options: ["Transport oxygen and remove carbon dioxide", "Digest food", "Regulate body temperature", "Produce red blood cells"],
        correct: 0,
        explanation: "The respiratory system ensures oxygen enters the blood and carbon dioxide is expelled. Choice B (Digest food) is incorrect because digestion is the function of the digestive system. Choice C (Regulate body temperature) is incorrect because temperature regulation is managed by the hypothalamus and skin. Choice D (Produce red blood cells) is incorrect because red blood cells are made in the bone marrow."
      },
      {
        question: "Which type of joint allows for the greatest range of motion?",
        options: ["Hinge joint", "Ball-and-socket joint", "Pivot joint", "Gliding joint"],
        correct: 1,
        explanation: "Ball-and-socket joints (found in the shoulder and hip) allow movement in all directions, including rotation. Choice A (Hinge joint) is incorrect because hinge joints (e.g., knee, elbow) allow movement in only one plane. Choice C (Pivot joint) is incorrect because pivot joints (e.g., neck) allow rotational movement around an axis. Choice D (Gliding joint) is incorrect because gliding joints permit limited movement between flat bones."
      },
      {
        question: "Which blood vessel carries oxygen-rich blood away from the heart?",
        options: ["Vein", "Artery", "Capillary", "Lymphatic vessel"],
        correct: 1,
        explanation: "Arteries carry oxygen-rich blood from the heart to body tissues. Choice A (Vein) is incorrect because veins carry deoxygenated blood back to the heart. Choice C (Capillary) is incorrect because capillaries are small blood vessels where gas exchange occurs. Choice D (Lymphatic vessel) is incorrect because lymphatic vessels transport lymph, not blood."
      },
      {
        question: "What is the primary function of the digestive system?",
        options: ["Absorb oxygen", "Break down food and absorb nutrients", "Regulate blood sugar levels", "Produce red blood cells"],
        correct: 1,
        explanation: "The digestive system breaks down food into nutrients that the body absorbs for energy and growth. Choice A (Absorb oxygen) is incorrect because the respiratory system is responsible for gas exchange. Choice C (Regulate blood sugar levels) is incorrect because blood sugar regulation is controlled by the pancreas. Choice D (Produce red blood cells) is incorrect because red blood cells are made in the bone marrow."
      }
    ];

    // Insert questions one by one
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      await sql`
        INSERT INTO questions (topic_id, topic_name, category, question_text, options, correct_answer, explanation, difficulty)
        VALUES (
          'hesi-a2-biology-practice-1',
          'HESI A2 Biology Practice 1',
          'HESI A2 Biology',
          ${q.question},
          ${JSON.stringify(q.options)},
          ${q.correct},
          ${q.explanation},
          'medium'
        )
      `;
    }

    console.log(`Successfully uploaded ${questions.length} questions for HESI Biology Practice 1`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
    throw error;
  }
}

// Run the upload
uploadHESIBiologyPractice1().catch(console.error);