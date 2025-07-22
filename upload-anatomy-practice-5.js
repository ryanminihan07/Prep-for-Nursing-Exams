import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

// HESI A2 Anatomy & Physiology Practice 5 - Advanced Integration and Clinical Applications
const practice5Questions = [
  {
    question: "Which process describes the movement of white blood cells through capillary walls?",
    options: ["Phagocytosis", "Diapedesis", "Hemolysis", "Mitosis"],
    correct: 1,
    explanation: "Diapedesis is the process by which white blood cells squeeze through capillary walls to reach infected tissues."
  },
  {
    question: "What is the term for the electrical impulse that travels along a nerve fiber?",
    options: ["Synapse", "Action potential", "Threshold", "Reflex"],
    correct: 1,
    explanation: "An action potential is the electrical impulse that travels along nerve fibers to transmit information."
  },
  {
    question: "Which type of joint is found at the base of the thumb?",
    options: ["Hinge", "Ball-and-socket", "Saddle", "Pivot"],
    correct: 2,
    explanation: "The carpometacarpal joint at the base of the thumb is a saddle joint, allowing for opposition movements."
  },
  {
    question: "What is the functional residual capacity of the lungs?",
    options: ["Air inhaled during normal breathing", "Air remaining after forced expiration", "Air remaining after normal expiration", "Maximum air capacity"],
    correct: 2,
    explanation: "Functional residual capacity is the volume of air remaining in the lungs after normal, passive expiration."
  },
  {
    question: "Which structure prevents electrical impulses from spreading between atria and ventricles?",
    options: ["Sinoatrial node", "Atrioventricular node", "Fibrous skeleton", "Bundle of His"],
    correct: 2,
    explanation: "The fibrous skeleton of the heart electrically isolates the atria from the ventricles, forcing impulses through the AV node."
  },
  {
    question: "What is the primary buffer system in blood?",
    options: ["Phosphate system", "Bicarbonate system", "Protein system", "Ammonia system"],
    correct: 1,
    explanation: "The bicarbonate buffer system is the most important buffer system in blood, maintaining pH homeostasis."
  },
  {
    question: "Which cells line the alveoli and produce surfactant?",
    options: ["Type I pneumocytes", "Type II pneumocytes", "Alveolar macrophages", "Clara cells"],
    correct: 1,
    explanation: "Type II pneumocytes produce surfactant, which reduces surface tension and prevents alveolar collapse."
  },
  {
    question: "What is the resting membrane potential of a typical neuron?",
    options: ["-40 mV", "-70 mV", "-90 mV", "-120 mV"],
    correct: 1,
    explanation: "The resting membrane potential of a typical neuron is approximately -70 mV due to the sodium-potassium pump."
  },
  {
    question: "Which hormone regulates the circadian rhythm?",
    options: ["Cortisol", "Melatonin", "Growth hormone", "Prolactin"],
    correct: 1,
    explanation: "Melatonin, produced by the pineal gland, regulates circadian rhythms and sleep-wake cycles."
  },
  {
    question: "What is the term for the stretch of cardiac muscle fibers before contraction?",
    options: ["Afterload", "Preload", "Contractility", "Stroke volume"],
    correct: 1,
    explanation: "Preload refers to the stretch of cardiac muscle fibers at the end of diastole, affecting stroke volume."
  },
  {
    question: "Which type of muscle contraction occurs when muscle length doesn't change?",
    options: ["Isotonic", "Isometric", "Isokinetic", "Eccentric"],
    correct: 1,
    explanation: "Isometric contraction occurs when muscle generates force without changing length, like holding a weight steady."
  },
  {
    question: "What is the clearance mechanism for removing particles from the respiratory tract?",
    options: ["Mucociliary escalator", "Alveolar ventilation", "Pulmonary circulation", "Lymphatic drainage"],
    correct: 0,
    explanation: "The mucociliary escalator uses coordinated ciliary action to move mucus and trapped particles upward for removal."
  },
  {
    question: "Which law describes the relationship between pressure and volume in the lungs?",
    options: ["Fick's law", "Boyle's law", "Henry's law", "Dalton's law"],
    correct: 1,
    explanation: "Boyle's law states that pressure and volume are inversely related, explaining lung ventilation mechanics."
  },
  {
    question: "What is the specialized conduction tissue in the ventricles called?",
    options: ["SA node", "AV node", "Purkinje fibers", "Bundle branches"],
    correct: 2,
    explanation: "Purkinje fibers are specialized conduction fibers that rapidly distribute electrical impulses throughout the ventricles."
  },
  {
    question: "Which process describes the movement of glucose across cell membranes?",
    options: ["Simple diffusion", "Facilitated diffusion", "Active transport", "Osmosis"],
    correct: 1,
    explanation: "Glucose crosses cell membranes via facilitated diffusion using glucose transporter proteins (GLUTs)."
  },
  {
    question: "What is the Frank-Starling mechanism?",
    options: ["Heart rate regulation", "Blood pressure control", "Stroke volume regulation", "Valve function"],
    correct: 2,
    explanation: "The Frank-Starling mechanism describes how increased venous return leads to increased stroke volume through enhanced contractility."
  },
  {
    question: "Which cells are responsible for bone remodeling?",
    options: ["Osteoblasts only", "Osteoclasts only", "Both osteoblasts and osteoclasts", "Osteocytes only"],
    correct: 2,
    explanation: "Bone remodeling involves both osteoblasts (bone formation) and osteoclasts (bone resorption) working together."
  },
  {
    question: "What is the normal ejection fraction of the heart?",
    options: ["35-45%", "50-70%", "75-85%", "90-95%"],
    correct: 1,
    explanation: "Normal ejection fraction is 50-70%, representing the percentage of blood pumped out with each heartbeat."
  },
  {
    question: "Which reflex protects the airways from aspiration?",
    options: ["Cough reflex", "Gag reflex", "Swallow reflex", "Sneeze reflex"],
    correct: 1,
    explanation: "The gag reflex protects the airway by triggering when the soft palate or back of throat is stimulated."
  },
  {
    question: "What is the primary site of calcium absorption in the intestines?",
    options: ["Stomach", "Duodenum", "Jejunum", "Colon"],
    correct: 1,
    explanation: "The duodenum is the primary site of calcium absorption, enhanced by vitamin D and parathyroid hormone."
  },
  {
    question: "Which neurotransmitter is deficient in Parkinson's disease?",
    options: ["Acetylcholine", "Dopamine", "Serotonin", "GABA"],
    correct: 1,
    explanation: "Dopamine deficiency in the substantia nigra causes the motor symptoms characteristic of Parkinson's disease."
  },
  {
    question: "What is the oxygen-carrying capacity of hemoglobin?",
    options: ["2 oxygen molecules", "4 oxygen molecules", "6 oxygen molecules", "8 oxygen molecules"],
    correct: 1,
    explanation: "Each hemoglobin molecule can carry 4 oxygen molecules, one on each of its four heme groups."
  },
  {
    question: "Which structure regulates the flow of bile into the duodenum?",
    options: ["Pyloric sphincter", "Ileocecal valve", "Sphincter of Oddi", "Lower esophageal sphincter"],
    correct: 2,
    explanation: "The sphincter of Oddi controls the flow of bile and pancreatic juice into the duodenum."
  },
  {
    question: "What is the term for programmed cell death?",
    options: ["Necrosis", "Apoptosis", "Autophagy", "Mitosis"],
    correct: 1,
    explanation: "Apoptosis is programmed cell death, a normal process that removes damaged or unnecessary cells."
  },
  {
    question: "Which hormone increases during periods of fasting?",
    options: ["Insulin", "Glucagon", "Leptin", "Ghrelin"],
    correct: 3,
    explanation: "Ghrelin, the 'hunger hormone,' increases during fasting to stimulate appetite and food intake."
  },
  {
    question: "What is the refractory period in cardiac muscle?",
    options: ["Time between action potentials", "Period of muscle relaxation", "Duration of systole", "Time of electrical silence"],
    correct: 0,
    explanation: "The refractory period prevents premature stimulation, ensuring complete cardiac muscle relaxation between contractions."
  },
  {
    question: "Which process describes the formation of red blood cells?",
    options: ["Hematopoiesis", "Erythropoiesis", "Leukopoiesis", "Thrombopoiesis"],
    correct: 1,
    explanation: "Erythropoiesis is the specific process of red blood cell formation in the bone marrow."
  },
  {
    question: "What is the normal range for intracranial pressure?",
    options: ["0-5 mmHg", "5-15 mmHg", "15-25 mmHg", "25-35 mmHg"],
    correct: 1,
    explanation: "Normal intracranial pressure ranges from 5-15 mmHg, with elevations indicating potential brain injury or pathology."
  },
  {
    question: "Which type of epithelium lines the urinary bladder?",
    options: ["Simple squamous", "Stratified squamous", "Transitional", "Pseudostratified"],
    correct: 2,
    explanation: "Transitional epithelium lines the urinary bladder, allowing it to stretch as it fills with urine."
  },
  {
    question: "What is the primary energy source for cardiac muscle?",
    options: ["Glucose", "Fatty acids", "Amino acids", "Lactate"],
    correct: 1,
    explanation: "Cardiac muscle primarily uses fatty acids for energy, though it can adapt to use glucose during stress."
  },
  {
    question: "Which mechanism maintains constant blood flow despite pressure changes?",
    options: ["Autoregulation", "Vasoconstriction", "Vasodilation", "Baroreceptor reflex"],
    correct: 0,
    explanation: "Autoregulation maintains constant blood flow to organs despite changes in systemic blood pressure."
  },
  {
    question: "What is the functional unit of skeletal muscle?",
    options: ["Myofibril", "Sarcomere", "Myofilament", "Muscle fiber"],
    correct: 1,
    explanation: "The sarcomere is the functional unit of skeletal muscle, containing actin and myosin filaments."
  },
  {
    question: "Which structure prevents backflow in veins?",
    options: ["Smooth muscle", "Elastic fibers", "Valves", "Endothelium"],
    correct: 2,
    explanation: "Venous valves prevent backflow of blood, ensuring unidirectional flow toward the heart."
  },
  {
    question: "What is the normal pH range of arterial blood?",
    options: ["7.25-7.35", "7.35-7.45", "7.45-7.55", "7.55-7.65"],
    correct: 1,
    explanation: "Normal arterial blood pH ranges from 7.35-7.45, tightly regulated by respiratory and renal mechanisms."
  },
  {
    question: "Which hormone is released in response to stretch of the atria?",
    options: ["ADH", "ANP", "Aldosterone", "Renin"],
    correct: 1,
    explanation: "Atrial natriuretic peptide (ANP) is released when atria are stretched, promoting sodium and water excretion."
  },
  {
    question: "What is the sliding filament theory?",
    options: ["Nerve conduction", "Muscle contraction", "Blood clotting", "Enzyme function"],
    correct: 1,
    explanation: "The sliding filament theory explains muscle contraction through the sliding of actin and myosin filaments."
  },
  {
    question: "Which cells produce antibodies in the immune system?",
    options: ["T cells", "Plasma cells", "Natural killer cells", "Macrophages"],
    correct: 1,
    explanation: "Plasma cells are differentiated B cells that produce and secrete antibodies specific to antigens."
  },
  {
    question: "What is the term for the volume of air moved in and out during normal breathing?",
    options: ["Vital capacity", "Tidal volume", "Residual volume", "Inspiratory reserve"],
    correct: 1,
    explanation: "Tidal volume is the amount of air inhaled and exhaled during normal, quiet breathing (approximately 500 mL)."
  },
  {
    question: "Which structure initiates the heartbeat?",
    options: ["AV node", "SA node", "Bundle of His", "Purkinje fibers"],
    correct: 1,
    explanation: "The sinoatrial (SA) node is the natural pacemaker that initiates each heartbeat."
  },
  {
    question: "What is the role of calcitonin in calcium homeostasis?",
    options: ["Increases blood calcium", "Decreases blood calcium", "Maintains calcium balance", "Stores calcium"],
    correct: 1,
    explanation: "Calcitonin, produced by the thyroid, decreases blood calcium levels by inhibiting bone resorption."
  },
  {
    question: "Which process describes the exchange of gases in the lungs?",
    options: ["Ventilation", "Perfusion", "Diffusion", "Circulation"],
    correct: 2,
    explanation: "Gas exchange in the lungs occurs through diffusion across the respiratory membrane between alveoli and capillaries."
  },
  {
    question: "What is the primary function of the lymphatic system?",
    options: ["Oxygen transport", "Nutrient absorption", "Immune defense", "Hormone regulation"],
    correct: 2,
    explanation: "The lymphatic system's primary function is immune defense, filtering pathogens and mounting immune responses."
  },
  {
    question: "Which enzyme converts angiotensin I to angiotensin II?",
    options: ["Renin", "ACE", "Aldosterone synthase", "Pepsin"],
    correct: 1,
    explanation: "Angiotensin-converting enzyme (ACE) converts angiotensin I to the active form angiotensin II."
  }
];

async function uploadPractice5() {
  const topicId = 'hesi-a2-anatomy-physiology-practice-5';
  const topicName = 'HESI A2 Anatomy & Physiology Practice 5';
  
  // Delete existing questions for this topic
  await sql`DELETE FROM questions WHERE topic_id = ${topicId}`;
  
  for (const q of practice5Questions) {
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
        'Hard'
      )
    `;
  }
  
  console.log(`Successfully uploaded ${practice5Questions.length} questions for ${topicName}`);
}

uploadPractice5().catch(console.error);