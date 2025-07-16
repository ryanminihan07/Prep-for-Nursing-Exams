import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7sciencepractice4Questions = [
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following structures is responsible for filtering waste from the blood in the kidneys?",
    "options": [
      {
        "id": "a",
        "text": "Ureter"
      },
      {
        "id": "b",
        "text": "Nephron"
      },
      {
        "id": "c",
        "text": "Urethra"
      },
      {
        "id": "d",
        "text": "Glomerulus"
      }
    ],
    "correctAnswer": "d",
    "explanation": "The glomerulus is a network of capillaries in the nephron that filters waste, excess substances, and fluids from the blood to form urine.",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organelle is responsible for producing the majority of ATP in a cell?",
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
        "text": "Mitochondrion"
      },
      {
        "id": "d",
        "text": "Endoplasmic reticulum"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The mitochondria is known as the \"powerhouse of the cell\" because it produces ATP through cellular respiration.",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What type of joint allows for movement in all directions, such as the shoulder and hip?",
    "options": [
      {
        "id": "a",
        "text": "Hinge joint"
      },
      {
        "id": "b",
        "text": "Ball-and-socket joint"
      },
      {
        "id": "c",
        "text": "Pivot joint"
      },
      {
        "id": "d",
        "text": "Gliding joint"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Ball-and-socket joints allow for movement in multiple directions, including rotation, making them the most flexible type of joint in the body.",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which macromolecule is primarily responsible for storing genetic information?",
    "options": [
      {
        "id": "a",
        "text": "Proteins"
      },
      {
        "id": "b",
        "text": "Carbohydrates"
      },
      {
        "id": "c",
        "text": "Nucleic acids"
      },
      {
        "id": "d",
        "text": "Lipids"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Nucleic acids, such as DNA and RNA, store and transmit genetic information essential for cell function and reproduction.",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of blood vessel carries oxygenated blood away from the heart?",
    "options": [
      {
        "id": "a",
        "text": "Veins"
      },
      {
        "id": "b",
        "text": "Capillaries"
      },
      {
        "id": "c",
        "text": "Arteries"
      },
      {
        "id": "d",
        "text": "Venules"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Arteries carry oxygen-rich blood away from the heart to supply the body's tissues, while veins return deoxygenated blood to the heart.",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which process allows water molecules to move across a semipermeable membrane from an area of lower solute concentration to an area of higher solute concentration?",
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
    "explanation": "Osmosis is the passive movement of water molecules across a membrane to balance solute concentrations on both sides.",
    "orderIndex": 6
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the primary function of hemoglobin in red blood cells?",
    "options": [
      {
        "id": "a",
        "text": "To break down glucose for energy"
      },
      {
        "id": "b",
        "text": "To transport oxygen throughout the body"
      },
      {
        "id": "c",
        "text": "To aid in blood clotting"
      },
      {
        "id": "d",
        "text": "To fight infections"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Hemoglobin is a protein in red blood cells that binds to oxygen in the lungs and transports it to tissues throughout the body.",
    "orderIndex": 7
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which part of the brain controls involuntary functions such as heart rate and breathing?",
    "options": [
      {
        "id": "a",
        "text": "Cerebrum"
      },
      {
        "id": "b",
        "text": "Cerebellum"
      },
      {
        "id": "c",
        "text": "Medulla oblongata"
      },
      {
        "id": "d",
        "text": "Hypothalamus"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The medulla oblongata is part of the brainstem and regulates essential involuntary functions, including heart rate and respiration.",
    "orderIndex": 8
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the primary role of the large intestine in digestion?",
    "options": [
      {
        "id": "a",
        "text": "Breaking down proteins"
      },
      {
        "id": "b",
        "text": "Absorbing nutrients"
      },
      {
        "id": "c",
        "text": "Absorbing water and forming feces"
      },
      {
        "id": "d",
        "text": "Producing digestive enzymes"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The large intestine absorbs water from undigested food and compacts waste into feces for elimination.",
    "orderIndex": 9
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following hormones helps regulate blood sugar levels by promoting the uptake of glucose into cells?",
    "options": [
      {
        "id": "a",
        "text": "Glucagon"
      },
      {
        "id": "b",
        "text": "Insulin"
      },
      {
        "id": "c",
        "text": "Cortisol"
      },
      {
        "id": "d",
        "text": "Adrenaline"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Insulin is a hormone produced by the pancreas that lowers blood sugar levels by facilitating glucose uptake into cells for energy storage.",
    "orderIndex": 10
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following correctly describes the function of enzymes in biological systems?",
    "options": [
      {
        "id": "a",
        "text": "Enzymes act as reactants in chemical reactions."
      },
      {
        "id": "b",
        "text": "Enzymes speed up chemical reactions by lowering activation energy."
      },
      {
        "id": "c",
        "text": "Enzymes are permanently changed after catalyzing a reaction."
      },
      {
        "id": "d",
        "text": "Enzymes increase activation energy to slow down reactions."
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 11
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the role of innate immunity in the body?",
    "options": [
      {
        "id": "a",
        "text": "It provides long-term, specific protection against pathogens."
      },
      {
        "id": "b",
        "text": "It includes physical and chemical barriers that provide immediate defense."
      },
      {
        "id": "c",
        "text": "It produces antibodies that specifically target pathogens."
      },
      {
        "id": "d",
        "text": "It only activates when adaptive immunity fails."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Innate immunity serves as the body's first line of defense against pathogens. It consists of physical barriers (such as skin and mucous membranes) and cellular responses (such as phagocytosis and inflammation). Unlike adaptive immunity, which is specific and develops over time, innate immunity responds immediately in a non-specific manner.",
    "orderIndex": 12
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the primary function of osmosis in biological systems?",
    "options": [
      {
        "id": "a",
        "text": "To facilitate the movement of ions across cell membranes."
      },
      {
        "id": "b",
        "text": "To balance water levels by moving water molecules through a selectively permeable membrane."
      },
      {
        "id": "c",
        "text": "To transport large molecules into cells through endocytosis."
      },
      {
        "id": "d",
        "text": "To generate ATP for cellular energy."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Osmosis is a process where water moves across a selectively permeable membrane from an area of lower solute concentration to an area of higher solute concentration. This helps maintain cellular hydration and balance in biological systems, such as in kidney function and plant water uptake.",
    "orderIndex": 13
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is an example of a chemical change?",
    "options": [
      {
        "id": "a",
        "text": "Melting of ice"
      },
      {
        "id": "b",
        "text": "Rusting of iron"
      },
      {
        "id": "c",
        "text": "Dissolving sugar in water"
      },
      {
        "id": "d",
        "text": "Cutting a piece of paper"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A chemical change results in the formation of new substances with different chemical properties. Rusting of iron is a chemical change because iron reacts with oxygen and moisture to form iron oxide (rust). In contrast, physical changes, such as melting ice or cutting paper, do not alter the substance’s chemical composition.",
    "orderIndex": 14
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which part of the plant cell contains the pigment responsible for photosynthesis?",
    "options": [
      {
        "id": "a",
        "text": "Nucleus"
      },
      {
        "id": "b",
        "text": "Mitochondria"
      },
      {
        "id": "c",
        "text": "Chloroplast"
      },
      {
        "id": "d",
        "text": "Endoplasmic Reticulum"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Photosynthesis occurs in the chloroplasts, which contain chlorophyll—a green pigment that captures light energy. This energy is used to convert carbon dioxide and water into glucose and oxygen. While mitochondria are responsible for energy production through cellular respiration, they do not contain photosynthetic pigments.",
    "orderIndex": 15
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "How do vaccines help the immune system fight infections?",
    "options": [
      {
        "id": "a",
        "text": "By introducing fully active pathogens to the body."
      },
      {
        "id": "b",
        "text": "By providing pre-made antibodies that attack pathogens."
      },
      {
        "id": "c",
        "text": "By exposing the body to a weakened or inactive form of the pathogen to trigger an immune response."
      },
      {
        "id": "d",
        "text": "By preventing the production of immune cells."
      }
    ],
    "correctAnswer": "c",
    "explanation": "Vaccines contain weakened or inactivated forms of a pathogen or its antigens. This exposure stimulates the immune system to recognize and remember the pathogen, allowing for a faster and stronger response if the individual is exposed in the future. This process builds immunity without causing the actual disease.",
    "orderIndex": 16
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following organelles is responsible for protein synthesis in a cell?",
    "options": [
      {
        "id": "a",
        "text": "Mitochondria"
      },
      {
        "id": "b",
        "text": "Ribosomes"
      },
      {
        "id": "c",
        "text": "Golgi apparatus"
      },
      {
        "id": "d",
        "text": "Lysosomes"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Ribosomes are responsible for synthesizing proteins by translating messenger RNA (mRNA) into amino acid chains. They can be found floating freely in the cytoplasm or attached to the rough endoplasmic reticulum. Proteins are crucial for cell function, structure, and signaling.",
    "orderIndex": 17
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which hormone is primarily responsible for lowering blood sugar levels?",
    "options": [
      {
        "id": "a",
        "text": "Insulin"
      },
      {
        "id": "b",
        "text": "Glucagon"
      },
      {
        "id": "c",
        "text": "Cortisol"
      },
      {
        "id": "d",
        "text": "Adrenaline"
      }
    ],
    "correctAnswer": "a",
    "explanation": "Insulin, produced by the pancreas, helps regulate blood sugar levels by promoting the uptake of glucose into cells. It lowers blood sugar after meals by signaling cells to store or use glucose. Glucagon, in contrast, raises blood sugar by breaking down stored glycogen in the liver.",
    "orderIndex": 18
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What type of joint is found at the shoulder and allows for a wide range of motion?",
    "options": [
      {
        "id": "a",
        "text": "Hinge joint"
      },
      {
        "id": "b",
        "text": "Ball-and-socket joint"
      },
      {
        "id": "c",
        "text": "Pivot joint"
      },
      {
        "id": "d",
        "text": "Saddle joint"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The shoulder joint is a ball-and-socket joint, which allows movement in multiple directions, including rotation. This joint provides greater flexibility compared to hinge joints (such as the knee) and pivot joints (such as those in the neck).",
    "orderIndex": 19
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which heart valve prevents the backflow of blood from the left ventricle to the left atrium?",
    "options": [
      {
        "id": "a",
        "text": "Tricuspid valve"
      },
      {
        "id": "b",
        "text": "Pulmonary valve"
      },
      {
        "id": "c",
        "text": "Mitral valve"
      },
      {
        "id": "d",
        "text": "Aortic valve"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The mitral valve (also known as the bicuspid valve) ensures that blood flows in one direction from the left atrium to the left ventricle. It closes during ventricular contraction to prevent backflow into the atrium. Other valves in the heart regulate blood flow between different chambers and major arteries.",
    "orderIndex": 20
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the molecular shape of a water (H₂O) molecule?",
    "options": [
      {
        "id": "a",
        "text": "Linear"
      },
      {
        "id": "b",
        "text": "Trigonal planar"
      },
      {
        "id": "c",
        "text": "Bent"
      },
      {
        "id": "d",
        "text": "Tetrahedral"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The molecular geometry of a water molecule is bent due to the two lone pairs of electrons on the oxygen atom. These lone pairs push the hydrogen atoms closer together, creating a V-shape. This geometry contributes to water’s unique properties, including its high boiling point and polarity.",
    "orderIndex": 21
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which chromosomal abnormality causes Down syndrome?",
    "options": [
      {
        "id": "a",
        "text": "Deletion of chromosome 21"
      },
      {
        "id": "b",
        "text": "Extra copy of chromosome 21"
      },
      {
        "id": "c",
        "text": "Extra copy of chromosome X"
      },
      {
        "id": "d",
        "text": "Mutation in chromosome 12"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Down syndrome is caused by trisomy 21, meaning an individual has three copies of chromosome 21 instead of two. This genetic condition results in developmental and intellectual differences, as well as characteristic physical traits.",
    "orderIndex": 22
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which type of RNA carries the genetic code from DNA to the ribosome?",
    "options": [
      {
        "id": "a",
        "text": "Transfer RNA (tRNA)"
      },
      {
        "id": "b",
        "text": "Messenger RNA (mRNA)"
      },
      {
        "id": "c",
        "text": "Ribosomal RNA (rRNA)"
      },
      {
        "id": "d",
        "text": "Small nuclear RNA (snRNA)"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Messenger RNA (mRNA) carries genetic information from DNA in the nucleus to ribosomes in the cytoplasm, where it directs protein synthesis. Transfer RNA (tRNA) brings amino acids to the ribosome, while ribosomal RNA (rRNA) helps form the ribosome itself.",
    "orderIndex": 23
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the correct order of vertebral regions from top to bottom?",
    "options": [
      {
        "id": "a",
        "text": "Thoracic, cervical, lumbar, sacral, coccygeal"
      },
      {
        "id": "b",
        "text": "Cervical, thoracic, lumbar, sacral, coccygeal"
      },
      {
        "id": "c",
        "text": "Lumbar, thoracic, cervical, coccygeal, sacral"
      },
      {
        "id": "d",
        "text": "Sacral, lumbar, cervical, thoracic, coccygeal"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The vertebral column is divided into five regions: * Cervical (neck, 7 vertebrae) * Thoracic (upper back, 12 vertebrae) * Lumbar (lower back, 5 vertebrae) * Sacral (pelvic region, 5 fused vertebrae) * Coccygeal (tailbone, 3-5 fused vertebrae)",
    "orderIndex": 24
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What type of reaction occurs when an acid reacts with a base to produce water and a salt?",
    "options": [
      {
        "id": "a",
        "text": "Decomposition"
      },
      {
        "id": "b",
        "text": "Combustion"
      },
      {
        "id": "c",
        "text": "Neutralization"
      },
      {
        "id": "d",
        "text": "Synthesis"
      }
    ],
    "correctAnswer": "c",
    "explanation": "A neutralization reaction occurs when an acid and a base react to form water and a salt. This reaction helps maintain pH balance in biological and chemical systems. For example, hydrochloric acid (HCl) and sodium hydroxide (NaOH) react to form water (H₂O) and sodium chloride (NaCl).",
    "orderIndex": 25
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following correctly describes the function of enzymes in biological systems?",
    "options": [
      {
        "id": "a",
        "text": "Enzymes act as reactants in chemical reactions."
      },
      {
        "id": "b",
        "text": "Enzymes speed up chemical reactions by lowering activation energy."
      },
      {
        "id": "c",
        "text": "Enzymes are permanently changed after catalyzing a reaction."
      },
      {
        "id": "d",
        "text": "Enzymes increase activation energy to slow down reactions."
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 26
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes why water is considered a universal solvent?",
    "options": [
      {
        "id": "a",
        "text": "Water has a high boiling point, allowing many substances to dissolve."
      },
      {
        "id": "b",
        "text": "Water has polar molecules that allow it to dissolve many substances."
      },
      {
        "id": "c",
        "text": "Water has nonpolar molecules that interact with hydrophobic substances."
      },
      {
        "id": "d",
        "text": "Water remains in a solid state across most temperature ranges."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Water is known as the universal solvent because of its polar nature. The oxygen atom in a water molecule carries a slight negative charge, while the hydrogen atoms carry a slight positive charge. This polarity allows water molecules to surround and interact with charged and polar molecules, helping them dissolve. * Water’s boiling point (Option A) is not directly related to its ability to dissolve substances. * Nonpolar molecules (Option C) generally do not dissolve well in water. Instead, water dissolves polar and ionic compounds (like salt and sugar), while nonpolar substances (like oil) do not mix well with water. * Water does not remain solid across most temperatures (Option D) – It exists as liquid in most biological conditions, which is crucial for life.",
    "orderIndex": 27
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What happens to red blood cells when placed in a hypertonic solution?",
    "options": [
      {
        "id": "a",
        "text": "The cells swell and burst due to water entering the cell."
      },
      {
        "id": "b",
        "text": "The cells shrink due to water leaving the cell."
      },
      {
        "id": "c",
        "text": "There is no net movement of water in or out of the cell."
      },
      {
        "id": "d",
        "text": "The cell membrane becomes more permeable to solutes."
      }
    ],
    "correctAnswer": "b",
    "explanation": "A hypertonic solution has a higher solute concentration outside the cell than inside. As a result, water moves out of the red blood cell (RBC) by osmosis, causing it to shrink in a process called crenation. * Swelling and bursting (Option A) occurs in hypotonic solutions, where water enters the cell due to a lower solute concentration outside. * No net movement of water (Option C) occurs in an isotonic solution, where solute concentrations are equal inside and outside the cell. * Changes in permeability (Option D) are not directly related to osmosis but could occur due to other factors such as membrane damage or active transport processes.",
    "orderIndex": 28
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organelle is responsible for packaging and modifying proteins?",
    "options": [
      {
        "id": "a",
        "text": "Mitochondria"
      },
      {
        "id": "b",
        "text": "Golgi apparatus"
      },
      {
        "id": "c",
        "text": "Ribosomes"
      },
      {
        "id": "d",
        "text": "Nucleus"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 29
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following describes a key difference between prokaryotic and eukaryotic cells?",
    "options": [
      {
        "id": "a",
        "text": "Eukaryotic cells lack a nucleus, while prokaryotic cells have a nucleus."
      },
      {
        "id": "b",
        "text": "Prokaryotic cells contain membrane-bound organelles, while eukaryotic cells do not."
      },
      {
        "id": "c",
        "text": "Prokaryotic cells have circular DNA, while eukaryotic cells have linear DNA."
      },
      {
        "id": "d",
        "text": "Eukaryotic cells are always unicellular, while prokaryotic cells are always multicellular."
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 30
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which macromolecule serves as the primary source of energy for most living organisms?",
    "options": [
      {
        "id": "a",
        "text": "Proteins"
      },
      {
        "id": "b",
        "text": "Lipids"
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
    "correctAnswer": "c",
    "explanation": "Carbohydrates, such as glucose, are the primary energy source for cells. They provide quick energy through cellular respiration. Lipids store long-term energy, proteins serve structural and enzymatic roles, and nucleic acids store genetic information.",
    "orderIndex": 31
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What type of bond holds the two strands of DNA together?",
    "options": [
      {
        "id": "a",
        "text": "Ionic bonds"
      },
      {
        "id": "b",
        "text": "Covalent bonds"
      },
      {
        "id": "c",
        "text": "Hydrogen bonds"
      },
      {
        "id": "d",
        "text": "Peptide bonds"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Hydrogen bonds form between complementary nitrogenous bases (A-T, G-C) in DNA. These weak bonds allow DNA to separate during replication and transcription.",
    "orderIndex": 32
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is an example of active transport?",
    "options": [
      {
        "id": "a",
        "text": "Osmosis"
      },
      {
        "id": "b",
        "text": "Facilitated diffusion"
      },
      {
        "id": "c",
        "text": "Sodium-potassium pump"
      },
      {
        "id": "d",
        "text": "Diffusion"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The sodium-potassium pump moves ions against their concentration gradient using ATP, which is a characteristic of active transport. Diffusion and osmosis are passive processes.",
    "orderIndex": 33
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organelle is known as the powerhouse of the cell?",
    "options": [
      {
        "id": "a",
        "text": "Golgi apparatus"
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
        "text": "Ribosomes"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Mitochondria produce ATP through cellular respiration, providing energy for cell functions.",
    "orderIndex": 34
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "In which phase of the cell cycle does DNA replication occur?",
    "options": [
      {
        "id": "a",
        "text": "G1 phase"
      },
      {
        "id": "b",
        "text": "S phase"
      },
      {
        "id": "c",
        "text": "G2 phase"
      },
      {
        "id": "d",
        "text": "M phase"
      }
    ],
    "correctAnswer": "b",
    "explanation": "DNA replication occurs during the S phase (Synthesis phase) of the cell cycle to prepare for mitosis.",
    "orderIndex": 35
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the function of ribosomes?",
    "options": [
      {
        "id": "a",
        "text": "Lipid synthesis"
      },
      {
        "id": "b",
        "text": "Protein synthesis"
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
    "explanation": "Ribosomes synthesize proteins by translating messenger RNA (mRNA).",
    "orderIndex": 36
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the main structural component of the cell membrane?",
    "options": [
      {
        "id": "a",
        "text": "Proteins"
      },
      {
        "id": "b",
        "text": "Phospholipids"
      },
      {
        "id": "c",
        "text": "Carbohydrates"
      },
      {
        "id": "d",
        "text": "Cholesterol"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The phospholipid bilayer forms the cell membrane, with hydrophilic heads and hydrophobic tails.",
    "orderIndex": 37
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the process by which plants convert sunlight into chemical energy?",
    "options": [
      {
        "id": "a",
        "text": "Cellular respiration"
      },
      {
        "id": "b",
        "text": "Fermentation"
      },
      {
        "id": "c",
        "text": "Photosynthesis"
      },
      {
        "id": "d",
        "text": "Transpiration"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Photosynthesis converts light energy into chemical energy (glucose) in the chloroplasts of plant cells.",
    "orderIndex": 38
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which gas is required for aerobic respiration?",
    "options": [
      {
        "id": "a",
        "text": "Nitrogen"
      },
      {
        "id": "b",
        "text": "Oxygen"
      },
      {
        "id": "c",
        "text": "Carbon dioxide"
      },
      {
        "id": "d",
        "text": "Hydrogen"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Oxygen is required for aerobic respiration to generate ATP in mitochondria.",
    "orderIndex": 39
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the end product of glycolysis?",
    "options": [
      {
        "id": "a",
        "text": "Glucose"
      },
      {
        "id": "b",
        "text": "Pyruvate"
      },
      {
        "id": "c",
        "text": "ATP only"
      },
      {
        "id": "d",
        "text": "Carbon dioxide"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Glycolysis breaks down glucose into pyruvate, producing ATP and NADH.",
    "orderIndex": 40
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organelle is responsible for detoxification of harmful substances?",
    "options": [
      {
        "id": "a",
        "text": "Rough ER"
      },
      {
        "id": "b",
        "text": "Smooth ER"
      },
      {
        "id": "c",
        "text": "Ribosomes"
      },
      {
        "id": "d",
        "text": "Lysosomes"
      }
    ],
    "correctAnswer": "b",
    "explanation": "(Diagram) The Smooth ER detoxifies harmful substances and synthesizes lipids.",
    "orderIndex": 41
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the function of the kidneys?",
    "options": [
      {
        "id": "a",
        "text": "Produce red blood cells"
      },
      {
        "id": "b",
        "text": "Filter waste from the blood"
      },
      {
        "id": "c",
        "text": "Break down proteins"
      },
      {
        "id": "d",
        "text": "Produce insulin"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Kidneys filter waste from blood, regulate electrolytes, and produce urine.",
    "orderIndex": 42
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the function of neurotransmitters?",
    "options": [
      {
        "id": "a",
        "text": "Carry oxygen in blood"
      },
      {
        "id": "b",
        "text": "Transmit signals in the nervous system"
      },
      {
        "id": "c",
        "text": "Digest proteins"
      },
      {
        "id": "d",
        "text": "Fight infections"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Neurotransmitters are chemical messengers that transmit signals between nerve cells.(Diagram)",
    "orderIndex": 43
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which blood vessels carry oxygenated blood away from the heart?",
    "options": [
      {
        "id": "a",
        "text": "Veins"
      },
      {
        "id": "b",
        "text": "Arteries"
      },
      {
        "id": "c",
        "text": "Capillaries"
      },
      {
        "id": "d",
        "text": "Venules"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Arteries carry oxygen-rich blood away from the heart, while veins return deoxygenated blood.",
    "orderIndex": 44
  },
  {
    "topicId": "ati-teas-7-science-practice-4",
    "topicName": "Ati Teas 7 Science Practice 4",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which biomolecule contains genetic information?",
    "options": [
      {
        "id": "a",
        "text": "Proteins"
      },
      {
        "id": "b",
        "text": "Lipids"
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
    "correctAnswer": "d",
    "explanation": "DNA and RNA (nucleic acids) store and transmit genetic information.(Diagram) * DNA contains the instructions for building proteins and is passed from parents to offspring. It has a double-helix structure and is composed of four nitrogenous bases: Adenine (A), Thymine (T), Cytosine (C), and Guanine (G). * RNA helps in protein synthesis and comes in different forms, such as mRNA (messenger RNA), tRNA (transfer RNA), and rRNA (ribosomal RNA). RNA contains Uracil (U) instead of Thymine (T).Other biomolecules: * Proteins: Function as enzymes, structural components, and signaling molecules but do not store genetic information. * Lipids: Important for energy storage and cell membranes but do not play a role in genetics. * Carbohydrates: Serve as an energy source but do not store genetic data.",
    "orderIndex": 45
  }
];

async function upload4() {
  try {
    console.log('Starting to upload ati-teas-7-science-practice-4 questions...');
    await db.insert(questions).values(atiteas7sciencepractice4Questions);
    console.log(`Successfully uploaded ${atiteas7sciencepractice4Questions.length} questions to ati-teas-7-science-practice-4`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-science-practice-4 questions:', error);
    await pool.end();
  }
}

upload4();