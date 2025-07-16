import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7sciencepractice3Questions = [
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following correctly identifies the two primary divisions of the nervous system?",
    "options": [
      {
        "id": "a",
        "text": "Autonomic nervous system and sensory nervous system"
      },
      {
        "id": "b",
        "text": "Peripheral nervous system and autonomic nervous system"
      },
      {
        "id": "c",
        "text": "Central nervous system and peripheral nervous system"
      },
      {
        "id": "d",
        "text": "Somatic nervous system and central nervous system"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The nervous system is divided into the Central Nervous System (CNS), which includes the brain and spinal cord, and the Peripheral Nervous System (PNS), which connects the CNS to the rest of the body.",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the term for a straight-line measurement passing through the center of a spherical cell?",
    "options": [
      {
        "id": "a",
        "text": "Circumference"
      },
      {
        "id": "b",
        "text": "Diameter"
      },
      {
        "id": "c",
        "text": "Radius"
      },
      {
        "id": "d",
        "text": "Volume"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The diameter is the full length of a straight line passing through the center of a circle or sphere. In contrast, the radius is half this length.",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which ion binds to troponin to initiate muscle contraction?",
    "options": [
      {
        "id": "a",
        "text": "Sodium"
      },
      {
        "id": "b",
        "text": "Potassium"
      },
      {
        "id": "c",
        "text": "Calcium"
      },
      {
        "id": "d",
        "text": "Magnesium"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Calcium ions interact with troponin, leading to muscle contraction by exposing binding sites on actin for myosin attachment.",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following microorganisms lacks metabolic processes and must replicate inside a host cell?",
    "options": [
      {
        "id": "a",
        "text": "Bacteria"
      },
      {
        "id": "b",
        "text": "Protozoa"
      },
      {
        "id": "c",
        "text": "Viruses"
      },
      {
        "id": "d",
        "text": "Fungi"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Viruses cannot perform independent metabolism and rely on host cells to replicate by hijacking cellular machinery.",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "An atom with 12 protons has which atomic number?",
    "options": [
      {
        "id": "a",
        "text": "6"
      },
      {
        "id": "b",
        "text": "12"
      },
      {
        "id": "c",
        "text": "24"
      },
      {
        "id": "d",
        "text": "144"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The atomic number is determined by the number of protons in an atom’s nucleus. An element with 12 protons has an atomic number of 12, which corresponds to magnesium.",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which immune cells are responsible for producing antibodies?",
    "options": [
      {
        "id": "a",
        "text": "Helper T-cells"
      },
      {
        "id": "b",
        "text": "Cytotoxic T-cells"
      },
      {
        "id": "c",
        "text": "Plasma B-cells"
      },
      {
        "id": "d",
        "text": "Macrophages"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Plasma B-cells are differentiated B lymphocytes responsible for producing and releasing antibodies to combat pathogens.",
    "orderIndex": 6
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which macromolecules contain both an amine and carboxyl group?",
    "options": [
      {
        "id": "a",
        "text": "Nucleic acids"
      },
      {
        "id": "b",
        "text": "Proteins"
      },
      {
        "id": "c",
        "text": "Lipids"
      },
      {
        "id": "d",
        "text": "Polysaccharides"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Proteins are made up of amino acids, which contain both amine (-NH2) and carboxyl (-COOH) functional groups.",
    "orderIndex": 7
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which viral enzyme enables RNA viruses to produce DNA inside a host cell?",
    "options": [
      {
        "id": "a",
        "text": "Ligase"
      },
      {
        "id": "b",
        "text": "Reverse transcriptase"
      },
      {
        "id": "c",
        "text": "RNA polymerase"
      },
      {
        "id": "d",
        "text": "DNA helicase"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Reverse transcriptase allows RNA viruses, such as HIV, to convert their RNA into DNA for integration into the host genome.",
    "orderIndex": 8
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the primary function of centrosomes in animal cells?",
    "options": [
      {
        "id": "a",
        "text": "Transport of vesicles"
      },
      {
        "id": "b",
        "text": "Microtubule organization"
      },
      {
        "id": "c",
        "text": "Energy production"
      },
      {
        "id": "d",
        "text": "DNA replication"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Centrosomes serve as microtubule-organizing centers, playing a critical role in cell division and structural organization.",
    "orderIndex": 9
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of group is used as a comparison in an experiment?",
    "options": [
      {
        "id": "a",
        "text": "Experimental group"
      },
      {
        "id": "b",
        "text": "Independent variable"
      },
      {
        "id": "c",
        "text": "Control group"
      },
      {
        "id": "d",
        "text": "Dependent variable"
      }
    ],
    "correctAnswer": "c",
    "explanation": "A control group does not receive the independent variable, allowing researchers to compare results and determine the effect of the experimental condition.",
    "orderIndex": 10
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which component determines a person's genetic sequence?",
    "options": [
      {
        "id": "a",
        "text": "Enzymes"
      },
      {
        "id": "b",
        "text": "Genes"
      },
      {
        "id": "c",
        "text": "Hormones"
      },
      {
        "id": "d",
        "text": "Carbohydrates"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Genes consist of DNA sequences that code for proteins, determining an individual's genetic traits.",
    "orderIndex": 11
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What macromolecule primarily makes up the cytoskeleton?",
    "options": [
      {
        "id": "a",
        "text": "Lipids"
      },
      {
        "id": "b",
        "text": "Proteins"
      },
      {
        "id": "c",
        "text": "Carbohydrates"
      },
      {
        "id": "d",
        "text": "Nucleic acids"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The cytoskeleton consists of structural proteins such as actin, tubulin, and intermediate filaments, providing shape and support.",
    "orderIndex": 12
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which property of water explains its ability to dissolve polar substances?",
    "options": [
      {
        "id": "a",
        "text": "High heat capacity"
      },
      {
        "id": "b",
        "text": "Polarity of water molecules"
      },
      {
        "id": "c",
        "text": "Low density as a solid"
      },
      {
        "id": "d",
        "text": "Surface tension"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Water’s polarity allows it to interact with and dissolve other polar molecules and ionic compounds, making it an excellent solvent.",
    "orderIndex": 13
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following conclusions is supported by the terminal velocity data?",
    "options": [
      {
        "id": "a",
        "text": "Terminal velocity is independent of mass."
      },
      {
        "id": "b",
        "text": "Heavier objects tend to fall faster."
      },
      {
        "id": "c",
        "text": "The greater the number of filters, the slower the fall."
      },
      {
        "id": "d",
        "text": "Air resistance does not affect terminal velocity."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The data shows that as mass increases, terminal velocity also increases, demonstrating that heavier objects fall faster due to increased gravitational force overcoming air resistance.",
    "orderIndex": 14
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the function of sodium bicarbonate secreted by the pancreas?",
    "options": [
      {
        "id": "a",
        "text": "Breaks down carbohydrates"
      },
      {
        "id": "b",
        "text": "Neutralizes stomach acid"
      },
      {
        "id": "c",
        "text": "Stimulates stomach contractions"
      },
      {
        "id": "d",
        "text": "Slows enzyme activity"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Sodium bicarbonate neutralizes acidic chyme entering the small intestine, preventing damage to the intestinal lining and optimizing pH for enzyme function.",
    "orderIndex": 15
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What imbalance leads to osteoporosis?",
    "options": [
      {
        "id": "a",
        "text": "Decreased osteoblast activity while osteoclast activity remains unchanged"
      },
      {
        "id": "b",
        "text": "Increased osteocyte activity with reduced osteoclast function"
      },
      {
        "id": "c",
        "text": "Equal levels of osteoclast and osteoblast activity"
      },
      {
        "id": "d",
        "text": "Increased osteoblast activity with declining osteocyte function"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Osteoporosis results from reduced osteoblast activity (bone formation) while osteoclast activity (bone resorption) continues at normal levels, leading to bone loss.",
    "orderIndex": 16
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which process describes the release of a mature egg from the ovary?",
    "options": [
      {
        "id": "a",
        "text": "Oogenesis"
      },
      {
        "id": "b",
        "text": "Ovulation"
      },
      {
        "id": "c",
        "text": "Fertilization"
      },
      {
        "id": "d",
        "text": "Menstruation"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Ovulation is the process where a mature egg is released from an ovarian follicle, allowing for potential fertilization.",
    "orderIndex": 17
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following blood vessels supplies oxygen to the heart muscle?",
    "options": [
      {
        "id": "a",
        "text": "Coronary arteries"
      },
      {
        "id": "b",
        "text": "Pulmonary veins"
      },
      {
        "id": "c",
        "text": "Superior vena cava"
      },
      {
        "id": "d",
        "text": "Carotid arteries"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The coronary arteries supply oxygenated blood to the heart muscle. A blockage in these arteries can lead to a myocardial infarction (heart attack) due to lack of oxygen.",
    "orderIndex": 18
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following structures is found in both prokaryotic and eukaryotic cells?",
    "options": [
      {
        "id": "a",
        "text": "Mitochondria"
      },
      {
        "id": "b",
        "text": "Nucleus"
      },
      {
        "id": "c",
        "text": "Cell membrane"
      },
      {
        "id": "d",
        "text": "Golgi apparatus"
      }
    ],
    "correctAnswer": "c",
    "explanation": "(Diagram)",
    "orderIndex": 19
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "In an experiment measuring osmosis, what is the dependent variable?",
    "options": [
      {
        "id": "a",
        "text": "Temperature"
      },
      {
        "id": "b",
        "text": "Solution type"
      },
      {
        "id": "c",
        "text": "Time elapsed"
      },
      {
        "id": "d",
        "text": "Change in bag mass"
      }
    ],
    "correctAnswer": "d",
    "explanation": "The dependent variable is what is measured—in this case, the change in bag mass due to water movement by osmosis.",
    "orderIndex": 20
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Through which structure does blood exit the glomerulus?",
    "options": [
      {
        "id": "a",
        "text": "Efferent arteriole"
      },
      {
        "id": "b",
        "text": "Proximal tubule"
      },
      {
        "id": "c",
        "text": "Loop of Henle"
      },
      {
        "id": "d",
        "text": "Afferent arteriole"
      }
    ],
    "correctAnswer": "a",
    "explanation": "(Diagram)",
    "orderIndex": 21
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following genetic crosses will result in offspring with only smooth leaves (ff)?",
    "options": [
      {
        "id": "a",
        "text": "FF x FF"
      },
      {
        "id": "b",
        "text": "Ff x Ff"
      },
      {
        "id": "c",
        "text": "ff x ff"
      },
      {
        "id": "d",
        "text": "Ff x ff"
      }
    ],
    "correctAnswer": "c",
    "explanation": "(Diagram)",
    "orderIndex": 22
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the complementary DNA strand for 3' ATGCCGTA 5'?",
    "options": [
      {
        "id": "a",
        "text": "3' TACGGCAT 5'"
      },
      {
        "id": "b",
        "text": "5' TACGGCAT 3'"
      },
      {
        "id": "c",
        "text": "5' AUGCCGUA 3'"
      },
      {
        "id": "d",
        "text": "3' ATGCCGTA 5'"
      }
    ],
    "correctAnswer": "b",
    "explanation": "(Diagram)",
    "orderIndex": 23
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which structure maintains the uterine lining during pregnancy?",
    "options": [
      {
        "id": "a",
        "text": "Placenta"
      },
      {
        "id": "b",
        "text": "Corpus luteum"
      },
      {
        "id": "c",
        "text": "Oviduct"
      },
      {
        "id": "d",
        "text": "Follicle"
      }
    ],
    "correctAnswer": "b",
    "explanation": "(Diagram)",
    "orderIndex": 24
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What waste product is excreted in sweat due to protein breakdown?",
    "options": [
      {
        "id": "a",
        "text": "Urea"
      },
      {
        "id": "b",
        "text": "Glucose"
      },
      {
        "id": "c",
        "text": "Fatty acids"
      },
      {
        "id": "d",
        "text": "Hemoglobin"
      }
    ],
    "correctAnswer": "a",
    "explanation": "",
    "orderIndex": 25
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Where is antidiuretic hormone (ADH) synthesized?",
    "options": [
      {
        "id": "a",
        "text": "Pituitary gland"
      },
      {
        "id": "b",
        "text": "Hypothalamus"
      },
      {
        "id": "c",
        "text": "Adrenal gland"
      },
      {
        "id": "d",
        "text": "Kidney"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 26
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of transport moves water across a membrane in a hypertonic solution?",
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
        "text": "Facilitated diffusion"
      },
      {
        "id": "d",
        "text": "Endocytosis"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Osmosis is the passive movement of water from an area of lower solute concentration to an area of higher solute concentration through a membrane.",
    "orderIndex": 27
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Why is it important to publish scientific findings?",
    "options": [
      {
        "id": "a",
        "text": "To prevent others from researching the same topic"
      },
      {
        "id": "b",
        "text": "To make scientists famous"
      },
      {
        "id": "c",
        "text": "To allow peer review and validation"
      },
      {
        "id": "d",
        "text": "To ensure scientists get paid"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Publishing findings allows other scientists to review, replicate, and validate the research, ensuring accuracy and scientific progress.",
    "orderIndex": 28
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What modification should be made to the hypothesis on parasitic worms and immunity?",
    "options": [
      {
        "id": "a",
        "text": "Worms prevent immune system disorders"
      },
      {
        "id": "b",
        "text": "Worms reduce autoimmune disease severity"
      },
      {
        "id": "c",
        "text": "Worms cause stronger immune reactions"
      },
      {
        "id": "d",
        "text": "Worms are the main cause of autoimmune diseases"
      }
    ],
    "correctAnswer": "b",
    "explanation": "New research suggests that parasitic worms can reduce the severity of some autoimmune diseases, requiring a modification of the hypothesis.",
    "orderIndex": 29
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is true about the pH scale?",
    "options": [
      {
        "id": "a",
        "text": "A pH of 3 is 10 times more acidic than a pH of 4"
      },
      {
        "id": "b",
        "text": "A pH of 3 is 2 times more acidic than a pH of 4"
      },
      {
        "id": "c",
        "text": "A pH of 3 is neutral"
      },
      {
        "id": "d",
        "text": "A pH of 3 is 10 times more alkaline than a pH of 4"
      }
    ],
    "correctAnswer": "a",
    "explanation": "(Diagram)",
    "orderIndex": 30
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following subatomic particles has a negative charge?",
    "options": [
      {
        "id": "a",
        "text": "Proton"
      },
      {
        "id": "b",
        "text": "Neutron"
      },
      {
        "id": "c",
        "text": "Electron"
      },
      {
        "id": "d",
        "text": "Positron"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Electrons are negatively charged subatomic particles found outside the nucleus in energy levels. * Choice A is incorrect because protons have a positive charge. * Choice B is incorrect because neutrons have no charge. * Choice D is incorrect because positrons are the antimatter equivalent of electrons and have a positive charge.",
    "orderIndex": 31
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following processes describes the movement of water across a semipermeable membrane?",
    "options": [
      {
        "id": "a",
        "text": "Diffusion"
      },
      {
        "id": "b",
        "text": "Osmosis"
      },
      {
        "id": "c",
        "text": "Active transport"
      },
      {
        "id": "d",
        "text": "Endocytosis"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Osmosis is the passive movement of water molecules across a semipermeable membrane from a region of lower solute concentration to higher solute concentration. * Choice A is incorrect because diffusion involves the movement of molecules other than water. * Choice C is incorrect because active transport requires energy to move molecules against a concentration gradient. * Choice D is incorrect because endocytosis involves engulfing material into a cell rather than water movement.",
    "orderIndex": 32
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the primary function of hemoglobin in red blood cells?",
    "options": [
      {
        "id": "a",
        "text": "Clotting blood"
      },
      {
        "id": "b",
        "text": "Transporting oxygen"
      },
      {
        "id": "c",
        "text": "Producing energy"
      },
      {
        "id": "d",
        "text": "Breaking down waste"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Hemoglobin is a protein in red blood cells that binds oxygen in the lungs and carries it to tissues throughout the body. * Choice A is incorrect because clotting is the function of platelets and clotting factors. * Choice C is incorrect because energy production occurs in mitochondria, not in hemoglobin. * Choice D is incorrect because waste breakdown is primarily done by the liver and kidneys.",
    "orderIndex": 33
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the role of ribosomes in a cell?",
    "options": [
      {
        "id": "a",
        "text": "DNA replication"
      },
      {
        "id": "b",
        "text": "Protein synthesis"
      },
      {
        "id": "c",
        "text": "Breaking down glucose"
      },
      {
        "id": "d",
        "text": "Transporting lipids"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Ribosomes are the cellular structures responsible for translating mRNA into proteins. * Choice A is incorrect because DNA replication occurs in the nucleus. * Choice C is incorrect because glucose breakdown occurs in the mitochondria. * Choice D is incorrect because lipid transport involves the endoplasmic reticulum and Golgi apparatus.",
    "orderIndex": 34
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following structures is responsible for pumping oxygenated blood to the body?",
    "options": [
      {
        "id": "a",
        "text": "Right atrium"
      },
      {
        "id": "b",
        "text": "Right ventricle"
      },
      {
        "id": "c",
        "text": "Left atrium"
      },
      {
        "id": "d",
        "text": "Left ventricle"
      }
    ],
    "correctAnswer": "d",
    "explanation": "The left ventricle is the chamber of the heart responsible for pumping oxygenated blood into the aorta and throughout the body. * Choice A is incorrect because the right atrium receives deoxygenated blood from the body. *  Choice B is incorrect because the right ventricle pumps deoxygenated blood to the lungs. *  Choice C is incorrect because the left atrium receives oxygenated blood from the lungs but does not pump it to the body.",
    "orderIndex": 35
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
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
    "orderIndex": 36
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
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
    "orderIndex": 37
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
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
    "orderIndex": 38
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A nurse is caring for a patient who has suffered a traumatic brain injury after falling from a height. The nurse knows that the severity of the injury depends on the speed at which the patient hits the ground.",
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
    "orderIndex": 39
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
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
    "orderIndex": 40
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A patient who has been hospitalized for several weeks develops a urinary tract infection caused by bacteria that are normally present in the gut but have entered the urinary tract. What is the term for the beneficial microorganisms that naturally inhabit the human body and can sometimes cause opportunistic infections?",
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
    "orderIndex": 41
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
    "category": "science",
    "difficulty": "medium",
    "questionText": "A newborn baby is found to have a weakened immune system due to an underdeveloped gland in the mediastinum, leading to frequent infections. Which organ is essential for the development and maturation of T-lymphocytes in children?",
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
    "orderIndex": 42
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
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
    "orderIndex": 43
  },
  {
    "topicId": "ati-teas-7-science-practice-3",
    "topicName": "Ati Teas 7 Science Practice 3",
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
    "orderIndex": 44
  }
];

async function upload3() {
  try {
    console.log('Starting to upload ati-teas-7-science-practice-3 questions...');
    await db.insert(questions).values(atiteas7sciencepractice3Questions);
    console.log(`Successfully uploaded ${atiteas7sciencepractice3Questions.length} questions to ati-teas-7-science-practice-3`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-science-practice-3 questions:', error);
    await pool.end();
  }
}

upload3();