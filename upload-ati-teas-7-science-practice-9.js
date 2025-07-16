import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7sciencepractice9Questions = [
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the nature of scientific hypotheses?",
    "options": [
      {
        "id": "a",
        "text": "A hypothesis is considered true until evidence suggests otherwise."
      },
      {
        "id": "b",
        "text": "A hypothesis must be capable of being disproved through experimentation."
      },
      {
        "id": "c",
        "text": "Once proven, a hypothesis is accepted as fact."
      },
      {
        "id": "d",
        "text": "Some scientific ideas are beyond the scope of experimental testing."
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 1
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which tissue forms the inner lining of the heart and its valves?",
    "options": [
      {
        "id": "a",
        "text": "Myocardium"
      },
      {
        "id": "b",
        "text": "Pericardium"
      },
      {
        "id": "c",
        "text": "Epicardium"
      },
      {
        "id": "d",
        "text": "Endocardium"
      }
    ],
    "correctAnswer": "d",
    "explanation": "",
    "orderIndex": 2
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What type of joint allows movement in multiple directions, such as the hip?",
    "options": [
      {
        "id": "a",
        "text": "Hinge"
      },
      {
        "id": "b",
        "text": "Pivot"
      },
      {
        "id": "c",
        "text": "Gliding"
      },
      {
        "id": "d",
        "text": "Ball-and-socket"
      }
    ],
    "correctAnswer": "d",
    "explanation": "",
    "orderIndex": 3
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which component primarily makes up the gray matter of the brain?",
    "options": [
      {
        "id": "a",
        "text": "Neuron cell axons"
      },
      {
        "id": "b",
        "text": "Meninges"
      },
      {
        "id": "c",
        "text": "Corpus callosum"
      },
      {
        "id": "d",
        "text": "Neuron cell bodies"
      }
    ],
    "correctAnswer": "d",
    "explanation": "",
    "orderIndex": 4
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which nucleotide is unique to RNA?",
    "options": [
      {
        "id": "a",
        "text": "Uracil"
      },
      {
        "id": "b",
        "text": "Thymine"
      },
      {
        "id": "c",
        "text": "Guanine"
      },
      {
        "id": "d",
        "text": "Adenine"
      }
    ],
    "correctAnswer": "a",
    "explanation": "",
    "orderIndex": 5
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "To confirm that an energy drink improves running speed in women, which test is best?",
    "options": [
      {
        "id": "a",
        "text": "Repeat the test with men instead of women."
      },
      {
        "id": "b",
        "text": "Use two different energy drinks and compare results."
      },
      {
        "id": "c",
        "text": "Have one group run 2 miles and another 5 miles."
      },
      {
        "id": "d",
        "text": "Give half the women water and the other half the energy drink."
      }
    ],
    "correctAnswer": "d",
    "explanation": "",
    "orderIndex": 6
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following would increase the rate of a chemical reaction?",
    "options": [
      {
        "id": "a",
        "text": "Grinding a solid reactant into powder."
      },
      {
        "id": "b",
        "text": "Adding more of the product."
      },
      {
        "id": "c",
        "text": "Decreasing reactant concentration."
      },
      {
        "id": "d",
        "text": "Sealing the reaction in an airtight container."
      }
    ],
    "correctAnswer": "a",
    "explanation": "",
    "orderIndex": 7
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organ removes nitrogenous waste from the body?",
    "options": [
      {
        "id": "a",
        "text": "Kidneys"
      },
      {
        "id": "b",
        "text": "Liver"
      },
      {
        "id": "c",
        "text": "Gallbladder"
      },
      {
        "id": "d",
        "text": "Large intestine"
      }
    ],
    "correctAnswer": "a",
    "explanation": "",
    "orderIndex": 8
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Where is hereditary information stored in human cells?",
    "options": [
      {
        "id": "a",
        "text": "Histones"
      },
      {
        "id": "b",
        "text": "Chromatin"
      },
      {
        "id": "c",
        "text": "ATP"
      },
      {
        "id": "d",
        "text": "Plasmids"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 9
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organelle in a eukaryotic cell is primarily responsible for generating the majority of the cell's ATP?",
    "options": [
      {
        "id": "a",
        "text": "Golgi apparatus"
      },
      {
        "id": "b",
        "text": "Endoplasmic reticulum"
      },
      {
        "id": "c",
        "text": "Mitochondria"
      },
      {
        "id": "d",
        "text": "Ribosome"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 10
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "If one strand of DNA has the sequence 5' TACGTTAGC 3', what would be the sequence of the complementary strand?",
    "options": [
      {
        "id": "a",
        "text": "5’ ATGCAATCG 3’"
      },
      {
        "id": "b",
        "text": "5’ GCTAACGTA 3’"
      },
      {
        "id": "c",
        "text": "3’ ATGCAATCG 5’"
      },
      {
        "id": "d",
        "text": "3’ ACGTTAGCT 5’"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 11
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which endocrine gland plays a direct role in stimulating milk production in new mothers?",
    "options": [
      {
        "id": "a",
        "text": "Hypothalamus"
      },
      {
        "id": "b",
        "text": "Pituitary gland"
      },
      {
        "id": "c",
        "text": "Pancreas"
      },
      {
        "id": "d",
        "text": "Adrenal gland"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 12
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the primary structural difference between endocrine and exocrine glands?",
    "options": [
      {
        "id": "a",
        "text": "Their ability to store secretions"
      },
      {
        "id": "b",
        "text": "The use of ducts for secretion"
      },
      {
        "id": "c",
        "text": "The speed at which they release substances"
      },
      {
        "id": "d",
        "text": "The type of substances they produce"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 13
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "How does the pH scale function in relation to acidity and alkalinity?",
    "options": [
      {
        "id": "a",
        "text": "A pH of 2 is 100 times more acidic than a pH of 4."
      },
      {
        "id": "b",
        "text": "A pH of 8 is twice as basic as a pH of 7."
      },
      {
        "id": "c",
        "text": "A pH of 5 is 10 times less acidic than a pH of 4."
      },
      {
        "id": "d",
        "text": "A pH of 6 is neutral."
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 14
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "In an antibiotic resistance experiment, which bacterial culture would indicate the highest resistance to the antibiotic?",
    "options": [
      {
        "id": "a",
        "text": "A plate with a large clear zone around the antibiotic disk"
      },
      {
        "id": "b",
        "text": "A plate with bacteria growing close to the antibiotic disk"
      },
      {
        "id": "c",
        "text": "A plate with bacteria only growing far from the antibiotic disk"
      },
      {
        "id": "d",
        "text": "A plate where no bacterial growth is observed"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 15
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "What is the correct order of blood flow from the heart to an organ?",
    "options": [
      {
        "id": "a",
        "text": "Heart → Veins → Capillaries → Organ"
      },
      {
        "id": "b",
        "text": "Heart → Arteries → Capillaries → Organ"
      },
      {
        "id": "c",
        "text": "Heart → Capillaries → Arteries → Organ"
      },
      {
        "id": "d",
        "text": "Heart → Arteries → Veins → Organ"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 16
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "The vermiform appendix extends from which part of the large intestine?",
    "options": [
      {
        "id": "a",
        "text": "Ascending colon"
      },
      {
        "id": "b",
        "text": "Cecum"
      },
      {
        "id": "c",
        "text": "Ileum"
      },
      {
        "id": "d",
        "text": "Rectum"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 17
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which epidermal cell type transfers pigment to surrounding cells?",
    "options": [
      {
        "id": "a",
        "text": "Melanocytes"
      },
      {
        "id": "b",
        "text": "Keratinocytes"
      },
      {
        "id": "c",
        "text": "Langerhans cells"
      },
      {
        "id": "d",
        "text": "Merkel cells"
      }
    ],
    "correctAnswer": "a",
    "explanation": "",
    "orderIndex": 18
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following correctly ranks biological structures from simplest to most complex?",
    "options": [
      {
        "id": "a",
        "text": "Molecules, tissues, cells, organs"
      },
      {
        "id": "b",
        "text": "Atoms, molecules, cells, tissues"
      },
      {
        "id": "c",
        "text": "Organs, cells, tissues, molecules"
      },
      {
        "id": "d",
        "text": "Cells, tissues, atoms, organs"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 19
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Where does fertilization of an egg cell usually occur in the female reproductive system?",
    "options": [
      {
        "id": "a",
        "text": "Uterus"
      },
      {
        "id": "b",
        "text": "Cervix"
      },
      {
        "id": "c",
        "text": "Fallopian tube"
      },
      {
        "id": "d",
        "text": "Ovary"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 20
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which structure is responsible for shedding blood and tissue during menstruation?",
    "options": [
      {
        "id": "a",
        "text": "Fallopian tube"
      },
      {
        "id": "b",
        "text": "Endometrium"
      },
      {
        "id": "c",
        "text": "Vagina"
      },
      {
        "id": "d",
        "text": "Ovary"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 21
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following represents the correct sequence of biological structures from least to most complex?",
    "options": [
      {
        "id": "a",
        "text": "Cells → Organs → Tissues → Organ Systems"
      },
      {
        "id": "b",
        "text": "Molecules → Cells → Tissues → Organs"
      },
      {
        "id": "c",
        "text": "Organs → Cells → Tissues → Organ Systems"
      },
      {
        "id": "d",
        "text": "Tissues → Atoms → Cells → Organ Systems"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 22
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Where does fertilization typically occur in the human female reproductive system?",
    "options": [
      {
        "id": "a",
        "text": "Uterus"
      },
      {
        "id": "b",
        "text": "Ovary"
      },
      {
        "id": "c",
        "text": "Cervix"
      },
      {
        "id": "d",
        "text": "Fallopian Tube"
      }
    ],
    "correctAnswer": "d",
    "explanation": "",
    "orderIndex": 23
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which part of the female reproductive system sheds its lining during menstruation?",
    "options": [
      {
        "id": "a",
        "text": "Ovaries"
      },
      {
        "id": "b",
        "text": "Fallopian Tubes"
      },
      {
        "id": "c",
        "text": "Endometrium"
      },
      {
        "id": "d",
        "text": "Vagina"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 24
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is an example of a chemical change involving water?",
    "options": [
      {
        "id": "a",
        "text": "Water evaporating from a pond"
      },
      {
        "id": "b",
        "text": "Ice melting into liquid water"
      },
      {
        "id": "c",
        "text": "Water reacting with calcium metal to form hydrogen gas"
      },
      {
        "id": "d",
        "text": "Water and sand mixing"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 25
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which property of water helps regulate temperature changes in coastal regions?",
    "options": [
      {
        "id": "a",
        "text": "Water has a low boiling point"
      },
      {
        "id": "b",
        "text": "Water has a high specific heat capacity"
      },
      {
        "id": "c",
        "text": "Water forms ionic bonds with molecules"
      },
      {
        "id": "d",
        "text": "Water evaporates quickly"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 26
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "When an atom emits a proton, what happens to its atomic mass and atomic number?",
    "options": [
      {
        "id": "a",
        "text": "Atomic number decreases by 1, atomic mass remains the same"
      },
      {
        "id": "b",
        "text": "Atomic number increases by 1, atomic mass increases by 1"
      },
      {
        "id": "c",
        "text": "Atomic number decreases by 1, atomic mass decreases by 1"
      },
      {
        "id": "d",
        "text": "Atomic number increases by 1, atomic mass decreases by 1"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 27
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Why does lemon juice prevent an apple slice from turning brown?",
    "options": [
      {
        "id": "a",
        "text": "The acid in lemon juice deactivates the enzyme responsible for browning"
      },
      {
        "id": "b",
        "text": "The acid in lemon juice dilutes the pigment that causes browning"
      },
      {
        "id": "c",
        "text": "The acid in lemon juice reacts with oxygen to block oxidation"
      },
      {
        "id": "d",
        "text": "The acid in lemon juice dissolves the skin of the apple"
      }
    ],
    "correctAnswer": "a",
    "explanation": "",
    "orderIndex": 28
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which waste product is excreted in sweat as a result of protein metabolism?",
    "options": [
      {
        "id": "a",
        "text": "Sebum"
      },
      {
        "id": "b",
        "text": "Urea"
      },
      {
        "id": "c",
        "text": "Glucose"
      },
      {
        "id": "d",
        "text": "Salts"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 29
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which organelle is responsible for digesting cellular waste?",
    "options": [
      {
        "id": "a",
        "text": "Golgi Apparatus"
      },
      {
        "id": "b",
        "text": "Lysosome"
      },
      {
        "id": "c",
        "text": "Mitochondrion"
      },
      {
        "id": "d",
        "text": "Ribosome"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 30
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following contains the genetic instructions for making a protein?",
    "options": [
      {
        "id": "a",
        "text": "Chromosome"
      },
      {
        "id": "b",
        "text": "Locus"
      },
      {
        "id": "c",
        "text": "Gene"
      },
      {
        "id": "d",
        "text": "Operator"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 31
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which respiratory structure is primarily affected in emphysema, reducing gas exchange?",
    "options": [
      {
        "id": "a",
        "text": "Trachea"
      },
      {
        "id": "b",
        "text": "Bronchi"
      },
      {
        "id": "c",
        "text": "Alveoli"
      },
      {
        "id": "d",
        "text": "Larynx"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 32
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which immune cell activates other immune cells to respond to infections?",
    "options": [
      {
        "id": "a",
        "text": "Cytotoxic T-cell"
      },
      {
        "id": "b",
        "text": "Helper T-cell"
      },
      {
        "id": "c",
        "text": "Plasma cell"
      },
      {
        "id": "d",
        "text": "Macrophage"
      }
    ],
    "correctAnswer": "b",
    "explanation": "",
    "orderIndex": 33
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which of the following is a structural difference between skeletal and cardiac muscle?",
    "options": [
      {
        "id": "a",
        "text": "Cardiac muscle has intercalated discs, skeletal muscle does not"
      },
      {
        "id": "b",
        "text": "Skeletal muscle is involuntary, cardiac muscle is voluntary"
      },
      {
        "id": "c",
        "text": "Skeletal muscle is found in the heart, cardiac muscle is found in bones"
      },
      {
        "id": "d",
        "text": "Cardiac muscle is controlled by the somatic nervous system"
      }
    ],
    "correctAnswer": "a",
    "explanation": "",
    "orderIndex": 34
  },
  {
    "topicId": "ati-teas-7-science-practice-9",
    "topicName": "Ati Teas 7 Science Practice 9",
    "category": "science",
    "difficulty": "medium",
    "questionText": "Which body system is responsible for breaking down proteins into amino acids?",
    "options": [
      {
        "id": "a",
        "text": "Circulatory"
      },
      {
        "id": "b",
        "text": "Endocrine"
      },
      {
        "id": "c",
        "text": "Excretory"
      },
      {
        "id": "d",
        "text": "Digestive"
      }
    ],
    "correctAnswer": "d",
    "explanation": "",
    "orderIndex": 35
  }
];

async function upload9() {
  try {
    console.log('Starting to upload ati-teas-7-science-practice-9 questions...');
    await db.insert(questions).values(atiteas7sciencepractice9Questions);
    console.log(`Successfully uploaded ${atiteas7sciencepractice9Questions.length} questions to ati-teas-7-science-practice-9`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-science-practice-9 questions:', error);
    await pool.end();
  }
}

upload9();