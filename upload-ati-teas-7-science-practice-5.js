import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7sciencepractice5Questions = [
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organelle is primarily responsible for processing and packaging proteins and lipids for distribution within or outside the cell?",
    "options": [
      {
        "id": "a",
        "text": "Golgi complex"
      },
      {
        "id": "b",
        "text": "Mitochondrion"
      },
      {
        "id": "c",
        "text": "Ribosome"
      },
      {
        "id": "d",
        "text": "Rough Endoplasmic Reticulum"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The Golgi complex modifies, sorts, and packages proteins and lipids into vesicles for transport. * B is incorrect because mitochondria generate cellular energy (ATP). * C is incorrect because ribosomes synthesize proteins but do not modify or package them. * D is incorrect because the rough ER assists in protein synthesis but does not primarily package proteins.",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is the correct term for this type of mutation?",
    "options": [
      {
        "id": "a",
        "text": "Deletion"
      },
      {
        "id": "b",
        "text": "Insertion"
      },
      {
        "id": "c",
        "text": "Substitution"
      },
      {
        "id": "d",
        "text": "Inversion"
      }
    ],
    "correctAnswer": "c",
    "explanation": "A substitution mutation occurs when one base in the DNA sequence is replaced by another base, potentially altering the genetic code.",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the control group used for in scientific studies?",
    "options": [
      {
        "id": "a",
        "text": "To establish causality by isolating the effect of an independent variable."
      },
      {
        "id": "b",
        "text": "To establish the effect of a dependent variable on an independent variable."
      },
      {
        "id": "c",
        "text": "To control the impact of extraneous variables on the dependent variable."
      },
      {
        "id": "d",
        "text": "To control the impact of extraneous variables on the independent variable."
      }
    ],
    "correctAnswer": "a",
    "explanation": "A control group serves as a baseline, helping researchers isolate the effects of the independent variable to determine causality.",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the name of the process in which an atom loses or gains electrons to form an ion?",
    "options": [
      {
        "id": "a",
        "text": "Ionization"
      },
      {
        "id": "b",
        "text": "Oxidation"
      },
      {
        "id": "c",
        "text": "Reduction"
      },
      {
        "id": "d",
        "text": "Isotopic decay"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Ionization is the process where an atom gains or loses electrons, leading to the formation of an ion with a net electrical charge.",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which process involves the fusion of male and female gametes resulting in the formation of a zygote?",
    "options": [
      {
        "id": "a",
        "text": "Oogenesis"
      },
      {
        "id": "b",
        "text": "Fertilization"
      },
      {
        "id": "c",
        "text": "Meiosis"
      },
      {
        "id": "d",
        "text": "Mitosis"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Fertilization is the process in which male and female gametes merge, resulting in the formation of a zygote.",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of lymphocyte is capable of killing tumor cells and infected cells without prior sensitization?",
    "options": [
      {
        "id": "a",
        "text": "Helper T cells"
      },
      {
        "id": "b",
        "text": "B cells"
      },
      {
        "id": "c",
        "text": "Natural killer cells"
      },
      {
        "id": "d",
        "text": "Cytotoxic T cells"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Natural killer (NK) cells destroy infected or tumor cells without prior sensitization and are not restricted by MHC antigens.",
    "orderIndex": 6
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which factor is primarily responsible for the movement of water across cell membranes in osmosis?",
    "options": [
      {
        "id": "a",
        "text": "Hydrostatic pressure of the solution."
      },
      {
        "id": "b",
        "text": "Concentration of solute particles in the solution."
      },
      {
        "id": "c",
        "text": "Temperature of the solution."
      },
      {
        "id": "d",
        "text": "Kinetic energy of liquid water molecules."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Osmosis is driven by solute concentration differences, causing water to move across the membrane toward a higher solute concentration.",
    "orderIndex": 7
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Neurons relay information using which combination of signals?",
    "options": [
      {
        "id": "a",
        "text": "Only electrical signals"
      },
      {
        "id": "b",
        "text": "Only chemical signals"
      },
      {
        "id": "c",
        "text": "Both electrical and chemical signals"
      },
      {
        "id": "d",
        "text": "Only pressure-based signals"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Neurons transmit signals using both electrical impulses (along the axon) and chemical messengers (neurotransmitters) at synapses.Diagram * A is incorrect because neurons also rely on chemical synapses. * B is incorrect because electrical signals are essential for signal transmission. * D is incorrect because neurons do not use mechanical pressure for communication.",
    "orderIndex": 8
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which part of the nephron is primarily involved in reabsorbing essential substances like glucose, water, and ions?",
    "options": [
      {
        "id": "a",
        "text": "Distal convoluted tubule"
      },
      {
        "id": "b",
        "text": "Proximal convoluted tubule"
      },
      {
        "id": "c",
        "text": "Glomerulus"
      },
      {
        "id": "d",
        "text": "Collecting duct"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The proximal tubule reabsorbs most nutrients, water, and ions before further processing occurs.Diagram * A is incorrect because the distal tubule mainly regulates ion balance. * C is incorrect because the glomerulus is responsible for filtration, not reabsorption. * D is incorrect because the collecting duct regulates water balance rather than primary reabsorption.",
    "orderIndex": 9
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the function of the neuromuscular junction in skeletal muscle contraction?",
    "options": [
      {
        "id": "a",
        "text": "To link motor neurons to muscle fibers"
      },
      {
        "id": "b",
        "text": "To store calcium ions for muscle contraction"
      },
      {
        "id": "c",
        "text": "To produce neurotransmitters for nerve signaling"
      },
      {
        "id": "d",
        "text": "To generate ATP for muscle activity"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The neuromuscular junction connects motor neurons to muscle fibers, allowing nerve impulses to trigger muscle contraction. * B is incorrect because calcium ions are stored in the sarcoplasmic reticulum. * C is incorrect because neurotransmitters are produced in neurons, not the neuromuscular junction itself. * D is incorrect because ATP production occurs in the mitochondria, not at the neuromuscular junction.",
    "orderIndex": 10
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which structure in the ovary produces progesterone to support the endometrial lining after ovulation?",
    "options": [
      {
        "id": "a",
        "text": "Corpus luteum"
      },
      {
        "id": "b",
        "text": "Ovarian follicles"
      },
      {
        "id": "c",
        "text": "Fallopian tube"
      },
      {
        "id": "d",
        "text": "Uterine lining"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The corpus luteum forms after ovulation and secretes progesterone to maintain the endometrium. * B is incorrect because follicles develop eggs but do not primarily produce progesterone post-ovulation. * C is incorrect because the fallopian tube transports the egg but does not produce hormones. * D is incorrect because the uterine lining does not synthesize hormones but responds to hormonal changes.",
    "orderIndex": 11
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What term describes the beneficial microbial communities that naturally inhabit the human body?",
    "options": [
      {
        "id": "a",
        "text": "Resident microbiota"
      },
      {
        "id": "b",
        "text": "Pathogenic microbes"
      },
      {
        "id": "c",
        "text": "Viral capsids"
      },
      {
        "id": "d",
        "text": "Parasitic organisms"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Resident microbiota (normal flora) consists of beneficial microbes in the gut, skin, and other areas that aid in health and immunity. * B is incorrect because pathogens cause disease, while normal flora is beneficial. * C is incorrect because viral capsids are protein coats surrounding viruses, unrelated to human microbiota. * D is incorrect because parasites harm their host, unlike normal flora, which is mostly beneficial.",
    "orderIndex": 12
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which gland, located in the upper chest cavity, is essential for the maturation of immune T-cells?",
    "options": [
      {
        "id": "a",
        "text": "Thymus"
      },
      {
        "id": "b",
        "text": "Adrenal gland"
      },
      {
        "id": "c",
        "text": "Pituitary gland"
      },
      {
        "id": "d",
        "text": "Pancreas"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The thymus is a lymphoid organ where T-cells mature, essential for adaptive immunity. * B is incorrect because the adrenal glands produce hormones like adrenaline and cortisol but do not aid in T-cell development. * C is incorrect because the pituitary gland regulates hormones but is not part of the immune system. * D is incorrect because the pancreas regulates blood sugar but does not play a role in T-cell maturation.",
    "orderIndex": 13
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is a distinguishing feature between bacteria and archaea?",
    "options": [
      {
        "id": "a",
        "text": "Archaea lack a nucleus, while bacteria have one."
      },
      {
        "id": "b",
        "text": "Some bacteria perform photosynthesis, but archaea do not."
      },
      {
        "id": "c",
        "text": "Archaea reproduce via spores, while bacteria reproduce by binary fission."
      },
      {
        "id": "d",
        "text": "Both bacteria and archaea have identical flagellar structures."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Some bacteria, such as cyanobacteria, can perform photosynthesis, whereas archaea lack this ability. * A is incorrect because neither bacteria nor archaea have a nucleus; both are prokaryotic. * C is incorrect because archaea reproduce via binary fission or budding, not spores. * D is incorrect because bacterial and archaeal flagella have different structural compositions.",
    "orderIndex": 14
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What process allows hemodialysis to remove waste substances from the blood?",
    "options": [
      {
        "id": "a",
        "text": "Active transport"
      },
      {
        "id": "b",
        "text": "Diffusion"
      },
      {
        "id": "c",
        "text": "Osmosis"
      },
      {
        "id": "d",
        "text": "Endocytosis"
      }
    ],
    "correctAnswer": "b",
    "explanation": "In hemodialysis, diffusion allows waste products to move from the bloodstream into the dialysate based on concentration gradients. * A is incorrect because active transport requires energy, whereas diffusion is a passive process. * C is incorrect because osmosis only involves water movement, not waste filtration. * D is incorrect because endocytosis refers to the engulfing of substances by cells, not waste removal in dialysis.",
    "orderIndex": 15
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following organelles plays a crucial role in modifying, sorting, and packaging proteins and lipids?",
    "options": [
      {
        "id": "a",
        "text": "Nucleus"
      },
      {
        "id": "b",
        "text": "Golgi apparatus"
      },
      {
        "id": "c",
        "text": "Lysosome"
      },
      {
        "id": "d",
        "text": "Mitochondrion"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The Golgi apparatus is responsible for modifying, sorting, and packaging proteins and lipids for transport. The nucleus (A) houses genetic material, lysosomes (C) contain digestive enzymes, and mitochondria (D) generate energy.",
    "orderIndex": 16
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Neurons primarily communicate with each other using:",
    "options": [
      {
        "id": "a",
        "text": "Electrical signals only"
      },
      {
        "id": "b",
        "text": "Chemical signals only"
      },
      {
        "id": "c",
        "text": "Both electrical and chemical signals"
      },
      {
        "id": "d",
        "text": "Mechanical signals"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Neurons use both electrical signals (action potentials) and chemical signals (neurotransmitters) at synapses to communicate.",
    "orderIndex": 17
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which part of the nephron is primarily responsible for the reabsorption of water, ions, and nutrients?",
    "options": [
      {
        "id": "a",
        "text": "Loop of Henle"
      },
      {
        "id": "b",
        "text": "Proximal tubule"
      },
      {
        "id": "c",
        "text": "Glomerulus"
      },
      {
        "id": "d",
        "text": "Collecting duct"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The proximal tubule is essential for the reabsorption of nutrients, ions, and water, while the Loop of Henle (A) concentrates urine, the glomerulus (C) filters blood, and the collecting duct (D) manages water balance.",
    "orderIndex": 18
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "During the menstrual cycle, which ovarian structure produces progesterone to prepare the uterus for implantation?",
    "options": [
      {
        "id": "a",
        "text": "Corpus luteum"
      },
      {
        "id": "b",
        "text": "Fallopian tube"
      },
      {
        "id": "c",
        "text": "Follicle"
      },
      {
        "id": "d",
        "text": "Ovarian ligament"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Diagram   The corpus luteum secretes progesterone to maintain the uterine lining, while the follicle (C) houses the developing egg, and the ovarian ligament (D) connects the ovary to the uterus.",
    "orderIndex": 19
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the role of the neuromuscular junction?",
    "options": [
      {
        "id": "a",
        "text": "To connect muscle fibers to motor neurons"
      },
      {
        "id": "b",
        "text": "To produce acetylcholine"
      },
      {
        "id": "c",
        "text": "To store calcium ions"
      },
      {
        "id": "d",
        "text": "To regulate blood flow to muscles"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The neuromuscular junction is where motor neurons transmit signals to muscles, leading to contraction. Acetylcholine (B) is involved in this process, but its production is not the primary function of the junction.",
    "orderIndex": 20
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which gland located in the mediastinum plays a key role in T-lymphocyte maturation?",
    "options": [
      {
        "id": "a",
        "text": "Thymus"
      },
      {
        "id": "b",
        "text": "Parathyroid"
      },
      {
        "id": "c",
        "text": "Adrenal"
      },
      {
        "id": "d",
        "text": "Pituitary"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Diagram  The thymus is crucial for T-cell development, while the parathyroid (B) regulates calcium, the adrenal glands (C) produce hormones like cortisol, and the pituitary (D) regulates other endocrine glands.",
    "orderIndex": 21
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following statements about bacteria and archaea is true?",
    "options": [
      {
        "id": "a",
        "text": "Archaea have a true nucleus, while bacteria do not."
      },
      {
        "id": "b",
        "text": "Archaea reproduce by spores, while bacteria reproduce by fission."
      },
      {
        "id": "c",
        "text": "Bacteria can perform photosynthesis, while archaea generally cannot."
      },
      {
        "id": "d",
        "text": "Bacterial and archaeal flagella are structurally identical."
      }
    ],
    "correctAnswer": "c",
    "explanation": "Some bacteria can perform photosynthesis, whereas archaea typically do not. Both groups lack a true nucleus, and their flagella differ structurally.",
    "orderIndex": 22
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "During hemodialysis, how are waste products and excess fluids removed from the patient’s blood?",
    "options": [
      {
        "id": "a",
        "text": "Active transport"
      },
      {
        "id": "b",
        "text": "Osmosis"
      },
      {
        "id": "c",
        "text": "Diffusion"
      },
      {
        "id": "d",
        "text": "Facilitated diffusion"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Diffusion allows waste products to move from the blood to the dialysis fluid, while osmosis (B) controls water balance, and active transport (A) requires energy.",
    "orderIndex": 23
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Additional Complex Question: Which statement best describes the role of enzymes in biochemical reactions?",
    "options": [
      {
        "id": "a",
        "text": "Enzymes are consumed in the reactions they catalyze."
      },
      {
        "id": "b",
        "text": "Enzymes decrease the activation energy required for reactions."
      },
      {
        "id": "c",
        "text": "Enzymes slow down reactions by stabilizing substrates."
      },
      {
        "id": "d",
        "text": "Enzymes function independently of temperature and pH."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Enzymes speed up reactions by lowering activation energy. They are not consumed (A) and their activity depends on temperature and pH (D).",
    "orderIndex": 24
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following factors affects the terminal velocity of a falling object?",
    "options": [
      {
        "id": "a",
        "text": "The shape and surface area of the object."
      },
      {
        "id": "b",
        "text": "The mass and volume of the object."
      },
      {
        "id": "c",
        "text": "The acceleration and momentum of the object."
      },
      {
        "id": "d",
        "text": "The height and distance of the fall."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The terminal velocity of a falling object is influenced by its shape and surface area, as these factors determine the air resistance it encounters. Mass and volume, acceleration, and height are not primary determinants of terminal velocity.",
    "orderIndex": 25
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the organelle that encapsulates the contents of the cell and plays a vital role in regulating the movement of substances in and out of the cell?",
    "options": [
      {
        "id": "a",
        "text": "Ribosome"
      },
      {
        "id": "b",
        "text": "Nucleus"
      },
      {
        "id": "c",
        "text": "Mitochondria"
      },
      {
        "id": "d",
        "text": "Plasma membrane"
      }
    ],
    "correctAnswer": "d",
    "explanation": "The plasma membrane regulates the movement of substances into and out of the cell. It acts as a selectively permeable barrier separating the internal and external environments of the cell.",
    "orderIndex": 26
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A patient who has been hospitalized for several weeks develops a urinary tract infection caused by bacteria that are normally present in the gut but have entered the urinary tract.",
    "options": [
      {
        "id": "a",
        "text": "Pathogenic bacteria"
      },
      {
        "id": "b",
        "text": "Normal flora"
      },
      {
        "id": "c",
        "text": "Virulent microorganisms"
      },
      {
        "id": "d",
        "text": "Autoimmune bacteria"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Normal flora consists of microorganisms that naturally reside on and within the human body, providing protective and beneficial functions. However, if these bacteria enter areas where they are not normally found, such as the urinary tract, they can cause infections.",
    "orderIndex": 27
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A newborn baby is found to have a weakened immune system due to an underdeveloped gland in the mediastinum, leading to frequent infections.",
    "options": [
      {
        "id": "a",
        "text": "Thymus"
      },
      {
        "id": "b",
        "text": "Adrenal gland"
      },
      {
        "id": "c",
        "text": "Pituitary gland"
      },
      {
        "id": "d",
        "text": "Spleen"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The thymus is crucial in early life for the development of T-lymphocytes, which play a vital role in adaptive immunity. Over time, the thymus shrinks, but in infancy and childhood, it is necessary for immune system function.",
    "orderIndex": 28
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A scientist is studying bacteria from different environments and finds that some of them can survive in extreme conditions, such as high temperatures or acidic environments.",
    "options": [
      {
        "id": "a",
        "text": "Protozoa"
      },
      {
        "id": "b",
        "text": "Archaea"
      },
      {
        "id": "c",
        "text": "Fungi"
      },
      {
        "id": "d",
        "text": "Viruses"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Archaea are single-celled microorganisms that can thrive in extreme conditions, such as hot springs and acidic lakes, and are distinct from bacteria due to differences in their cell membrane composition and genetic material.",
    "orderIndex": 29
  },
  {
    "topicId": "ati-teas-7-science-practice-5",
    "topicName": "Ati Teas 7 Science Practice 5",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A patient suffering from kidney failure is receiving hemodialysis to remove toxins from the blood. Which process is responsible for the movement of waste products from the blood into the dialysis fluid during hemodialysis?",
    "options": [
      {
        "id": "a",
        "text": "Active transport"
      },
      {
        "id": "b",
        "text": "Osmosis"
      },
      {
        "id": "c",
        "text": "Diffusion"
      },
      {
        "id": "d",
        "text": "Endocytosis"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Diffusion allows waste products to move from an area of higher concentration in the bloodstream to an area of lower concentration in the dialysis fluid, helping to cleanse the blood.",
    "orderIndex": 30
  }
];

async function upload5() {
  try {
    console.log('Starting to upload ati-teas-7-science-practice-5 questions...');
    await db.insert(questions).values(atiteas7sciencepractice5Questions);
    console.log(`Successfully uploaded ${atiteas7sciencepractice5Questions.length} questions to ati-teas-7-science-practice-5`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-science-practice-5 questions:', error);
    await pool.end();
  }
}

upload5();