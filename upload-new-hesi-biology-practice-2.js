import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function uploadHESIBiologyPractice2() {
  try {
    // First delete existing questions for this practice
    await sql`DELETE FROM questions WHERE topic_id = 'hesi-a2-biology-practice-2'`;
    console.log('Deleted existing HESI Biology Practice 2 questions');

    const questions = [
      {
        question: "Which type of blood vessel carries oxygen-rich blood away from the heart?",
        options: ["Veins", "Arteries", "Capillaries", "Venules"],
        correct: 1,
        explanation: "Arteries are blood vessels that carry oxygen-rich blood from the heart to various parts of the body. They have thick, muscular walls to withstand the high pressure of blood being pumped by the heart. The largest artery in the body is the aorta, which branches into smaller arteries that deliver oxygen and nutrients to tissues. Veins carry blood back to the heart and are typically lower in oxygen, except for the pulmonary veins. Capillaries are the smallest blood vessels where gas exchange occurs."
      },
      {
        question: "Which organ is primarily responsible for detoxifying chemicals and metabolizing drugs in the human body?",
        options: ["Kidney", "Liver", "Pancreas", "Spleen"],
        correct: 1,
        explanation: "The liver is the body's primary detoxification center, breaking down harmful substances, metabolizing drugs, and processing nutrients from food. It produces bile, which aids in fat digestion, and also helps regulate blood sugar levels. The kidneys filter waste from the blood and help maintain fluid balance, but they do not play the main role in detoxification. The pancreas produces digestive enzymes and insulin but does not detoxify the blood. The spleen filters blood and plays a role in immune function."
      },
      {
        question: "What is the primary function of the large intestine in digestion?",
        options: ["Absorbing nutrients", "Breaking down proteins", "Absorbing water and electrolytes", "Producing bile"],
        correct: 2,
        explanation: "The large intestine (colon) is mainly responsible for absorbing water and electrolytes from digested food, forming solid waste (feces) for excretion. It also houses beneficial bacteria that aid in digestion and produce certain vitamins. The small intestine is the main site for nutrient absorption. Protein breakdown occurs primarily in the stomach and small intestine. Bile production is a function of the liver, not the large intestine."
      },
      {
        question: "Which hormone regulates blood sugar levels by facilitating glucose uptake into cells?",
        options: ["Glucagon", "Insulin", "Cortisol", "Adrenaline"],
        correct: 1,
        explanation: "Insulin, produced by the pancreas, lowers blood sugar levels by allowing glucose to enter cells, where it can be used for energy or stored as glycogen. Glucagon does the opposite—it raises blood sugar by signaling the liver to release stored glucose. Cortisol is a stress hormone that influences metabolism and can raise blood sugar levels over time. Adrenaline is another stress hormone that temporarily increases blood sugar to provide quick energy."
      },
      {
        question: "Which structure in the respiratory system prevents food from entering the windpipe?",
        options: ["Larynx", "Epiglottis", "Trachea", "Bronchi"],
        correct: 1,
        explanation: "The epiglottis is a flap of cartilage located at the entrance of the larynx. When swallowing, it folds over the trachea (windpipe) to prevent food and liquids from entering the airway, directing them instead into the esophagus. The larynx, or voice box, contains the vocal cords and plays a role in sound production but does not prevent food from entering the airway. The trachea is the tube that carries air to the lungs, and the bronchi are the main airways that lead to the lungs."
      },
      {
        question: "Which part of the neuron transmits electrical signals to other neurons or muscles?",
        options: ["Dendrites", "Axon", "Myelin sheath", "Cell body"],
        correct: 1,
        explanation: "The axon carries electrical impulses away from the neuron's cell body toward other neurons, muscles, or glands. Dendrites receive signals, the cell body processes them, and the myelin sheath insulates the axon to speed up transmission."
      },
      {
        question: "Which molecule is the primary energy carrier in cells?",
        options: ["Glucose", "ATP", "DNA", "RNA"],
        correct: 1,
        explanation: "ATP (Adenosine Triphosphate) is the main energy currency of cells, providing energy for biological processes like muscle contraction and active transport. Glucose is used to generate ATP. DNA and RNA are involved in genetic coding, not energy storage."
      },
      {
        question: "Which component of the eye is responsible for focusing light onto the retina?",
        options: ["Cornea", "Pupil", "Lens", "Optic nerve"],
        correct: 2,
        explanation: "The lens adjusts its shape to focus light on the retina. The cornea also contributes to light bending but does not adjust focus. The pupil controls light entry, and the optic nerve transmits visual information to the brain."
      },
      {
        question: "What is the function of hemoglobin in red blood cells?",
        options: ["Blood clotting", "Carrying oxygen", "Fighting infection", "Transporting waste"],
        correct: 1,
        explanation: "Hemoglobin binds oxygen in the lungs and delivers it to body tissues. Blood clotting is the function of platelets. Fighting infection is the role of white blood cells. Transporting waste is done by plasma and other proteins."
      },
      {
        question: "Which organ produces bile, a substance that aids in fat digestion?",
        options: ["Stomach", "Liver", "Pancreas", "Gallbladder"],
        correct: 1,
        explanation: "The liver produces bile, which helps break down fats. The gallbladder stores bile but does not produce it. The stomach secretes acid and enzymes for digestion, and the pancreas produces digestive enzymes but not bile."
      },
      {
        question: "Which part of the heart pumps oxygenated blood to the rest of the body?",
        options: ["Right atrium", "Left ventricle", "Right ventricle", "Left atrium"],
        correct: 1,
        explanation: "The left ventricle pumps oxygen-rich blood into the aorta for systemic circulation."
      },
      {
        question: "Which vitamin is essential for calcium absorption in the body?",
        options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
        correct: 3,
        explanation: "Vitamin D enhances calcium absorption, crucial for bone strength and health."
      },
      {
        question: "Which gas is most abundant in Earth's atmosphere?",
        options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"],
        correct: 2,
        explanation: "Nitrogen makes up about 78% of Earth's atmosphere, while oxygen comprises around 21%."
      },
      {
        question: "Which part of the ear is responsible for detecting balance and motion?",
        options: ["Cochlea", "Eustachian tube", "Semicircular canals", "Tympanic membrane"],
        correct: 2,
        explanation: "The semicircular canals detect head movement and help maintain balance."
      },
      {
        question: "Which type of joint allows for the widest range of motion?",
        options: ["Hinge joint", "Ball-and-socket joint", "Pivot joint", "Gliding joint"],
        correct: 1,
        explanation: "Ball-and-socket joints (shoulder, hip) allow movement in multiple directions."
      },
      {
        question: "Which enzyme is responsible for breaking down starch into simple sugars in the mouth?",
        options: ["Pepsin", "Amylase", "Lipase", "Trypsin"],
        correct: 1,
        explanation: "Amylase, found in saliva, breaks down starch into maltose and other simple sugars. Pepsin digests proteins in the stomach. Lipase breaks down fats, while trypsin aids protein digestion in the small intestine."
      },
      {
        question: "Which type of muscle is involuntary and found in the walls of internal organs?",
        options: ["Skeletal muscle", "Cardiac muscle", "Smooth muscle", "Striated muscle"],
        correct: 2,
        explanation: "Smooth muscle is involuntary and lines organs like the stomach and intestines. Skeletal muscle is voluntary, and cardiac muscle is found only in the heart. Striated muscle refers to skeletal and cardiac muscles due to their striped appearance."
      },
      {
        question: "Which structure in the kidney is primarily responsible for filtering blood?",
        options: ["Ureter", "Nephron", "Renal artery", "Bladder"],
        correct: 1,
        explanation: "The nephron is the functional unit of the kidney that filters blood and produces urine. The ureter transports urine, the renal artery brings blood to the kidney, and the bladder stores urine."
      },
      {
        question: "Which part of the brain is responsible for regulating body temperature and hunger?",
        options: ["Cerebrum", "Hypothalamus", "Cerebellum", "Medulla oblongata"],
        correct: 1,
        explanation: "The hypothalamus maintains homeostasis by controlling temperature, hunger, thirst, and hormone release. The cerebrum handles higher thinking, the cerebellum controls coordination, and the medulla oblongata regulates involuntary functions like breathing and heart rate."
      },
      {
        question: "Which layer of the skin contains blood vessels, nerve endings, and hair follicles?",
        options: ["Epidermis", "Dermis", "Hypodermis", "Stratum corneum"],
        correct: 1,
        explanation: "The dermis is the middle skin layer, containing nerves, blood vessels, and hair follicles. The epidermis is the outer layer without blood supply. The hypodermis is the deepest layer that stores fat. The stratum corneum is part of the epidermis and consists of dead skin cells."
      }
    ];

    // Insert questions one by one
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      await sql`
        INSERT INTO questions (topic_id, topic_name, category, question_text, options, correct_answer, explanation, difficulty)
        VALUES (
          'hesi-a2-biology-practice-2',
          'HESI A2 Biology Practice 2',
          'HESI A2 Biology',
          ${q.question},
          ${JSON.stringify(q.options)},
          ${q.correct},
          ${q.explanation},
          'medium'
        )
      `;
    }

    console.log(`Successfully uploaded ${questions.length} questions for HESI Biology Practice 2`);
    
  } catch (error) {
    console.error('Error uploading questions:', error);
    throw error;
  }
}

// Run the upload
uploadHESIBiologyPractice2().catch(console.error);