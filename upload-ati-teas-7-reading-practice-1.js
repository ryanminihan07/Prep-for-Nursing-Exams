import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7readingpractice1Questions = [
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following describes this type of writing?",
    "options": [
      {
        "id": "a",
        "text": "Narrative"
      },
      {
        "id": "b",
        "text": "Persuasive"
      },
      {
        "id": "c",
        "text": "Expository"
      },
      {
        "id": "d",
        "text": "Technical"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage presents factual information and explains different perspectives on the Loch Ness Monster.",
    "orderIndex": 1,
    "passageContext": "1. ﻿The Mystery of Loch Ness:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which sentence best summarizes the passage?",
    "options": [
      {
        "id": "a",
        "text": "Despite many investigations, no scientific evidence confirms the Loch Ness Monster’s existence."
      },
      {
        "id": "b",
        "text": "The Loch Ness Monster is a famous cryptid, and some people believe in its existence while others do not."
      },
      {
        "id": "c",
        "text": "The “Surgeon’s Photo” was revealed to be a hoax, which discredited the idea of the Loch Ness Monster."
      },
      {
        "id": "d",
        "text": "Tourists visit Loch Ness because of the legend, and this helps boost the local economy."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage discusses the legend, research efforts, and lack of scientific proof, making this the best summary.",
    "orderIndex": 2,
    "passageContext": "1. ﻿The Mystery of Loch Ness:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "With which of the following statements would the author most likely agree?",
    "options": [
      {
        "id": "a",
        "text": "The Loch Ness Monster is real and remains undiscovered."
      },
      {
        "id": "b",
        "text": "Skepticism about the Loch Ness Monster is unfounded."
      },
      {
        "id": "c",
        "text": "The popularity of the Loch Ness legend is more influential than actual evidence."
      },
      {
        "id": "d",
        "text": "DNA studies have proven the existence of Nessie."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage suggests that the legend persists despite a lack of scientific proof, and tourism benefits from this.",
    "orderIndex": 3,
    "passageContext": "1. ﻿The Mystery of Loch Ness:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following represents an opinion statement from the passage?",
    "options": [
      {
        "id": "a",
        "text": "Some researchers have conducted sonar scans and DNA studies of Loch Ness."
      },
      {
        "id": "b",
        "text": "The Loch Ness Monster is one of the most famous cryptids in the world."
      },
      {
        "id": "c",
        "text": "The legend of the Loch Ness Monster continues to captivate imaginations around the world."
      }
    ],
    "correctAnswer": "c",
    "explanation": "This is a subjective statement because it describes how people feel about the legend rather than presenting a factual claim.",
    "orderIndex": 4,
    "passageContext": "1. ﻿The Mystery of Loch Ness:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following can be inferred from the passage?",
    "options": [
      {
        "id": "a",
        "text": "The Loch Ness Monster legend will eventually be proven false."
      },
      {
        "id": "b",
        "text": "The lack of scientific proof has not stopped people from believing in the Loch Ness Monster."
      },
      {
        "id": "c",
        "text": "Most eyewitnesses who claim to see Nessie are lying."
      },
      {
        "id": "d",
        "text": "Researchers have not studied the Loch Ness Monster in detail."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The lack of scientific proof has not stopped people from believing in the Loch Ness Monster.",
    "orderIndex": 5,
    "passageContext": "1. ﻿The Mystery of Loch Ness:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is a logical conclusion that can be drawn from the passage?",
    "options": [
      {
        "id": "a",
        "text": "Napoleon’s background as a Corsican outsider made his rise to power impossible."
      },
      {
        "id": "b",
        "text": "The French Revolution allowed Napoleon to advance based on his abilities rather than noble birth."
      },
      {
        "id": "c",
        "text": "Napoleon’s leadership was marked only by military success and not by political reforms."
      },
      {
        "id": "d",
        "text": "Napoleon's exile to Saint Helena was brief, and he later returned to power in France."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage highlights that the revolution created opportunities for talent to rise above birthright, which allowed Napoleon to succeed.",
    "orderIndex": 1,
    "passageContext": "2. The Next three questions are based on the following passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the author's likely purpose in writing this passage about Napoleon?",
    "options": [
      {
        "id": "a",
        "text": "To persuade the reader that Napoleon was the greatest military leader in history."
      },
      {
        "id": "b",
        "text": "To introduce the reader to Napoleon’s military tactics in order to analyze modern warfare."
      },
      {
        "id": "c",
        "text": "To explain how Napoleon’s ambition led to both his rise and eventual downfall."
      },
      {
        "id": "d",
        "text": "To discuss the personal relationships Napoleon had with his family and generals."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage traces Napoleon’s rise to power, his military victories, and his ultimate exile, showing how his ambition influenced both his success and his failures.",
    "orderIndex": 2,
    "passageContext": "2. The Next three questions are based on the following passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Based on the context of the passage, the reader can infer that this information is likely to appear in which of the following types of works?",
    "options": [
      {
        "id": "a",
        "text": "A science textbook"
      },
      {
        "id": "b",
        "text": "A historical biography"
      },
      {
        "id": "c",
        "text": "A fictional adventure novel"
      },
      {
        "id": "d",
        "text": "A military training manual"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage provides a factual account of Napoleon’s life, which is characteristic of a historical biography.",
    "orderIndex": 3,
    "passageContext": "2. The Next three questions are based on the following passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sentences contains an opinion on the part of the author?",
    "options": [
      {
        "id": "a",
        "text": "The Treaty of Paris, signed in 1783, officially recognized the independence of the United States."
      },
      {
        "id": "b",
        "text": "The Battle of Saratoga convinced France to support the colonies with military aid."
      },
      {
        "id": "c",
        "text": "The American Revolution not only secured freedom for the colonies but also inspired democratic movements around the world."
      },
      {
        "id": "d",
        "text": "The war officially began in April 1775 with the Battles of Lexington and Concord."
      }
    ],
    "correctAnswer": "c",
    "explanation": "This statement contains an opinion because it interprets the revolution’s influence beyond historical facts.",
    "orderIndex": 1,
    "passageContext": "3. The next five questions are based on this passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is a logical conclusion based on the information provided in the passage?",
    "options": [
      {
        "id": "a",
        "text": "Without the help of France, the American colonies might not have won the war against Britain."
      },
      {
        "id": "b",
        "text": "The American colonies were prepared for war from the beginning and easily defeated the British."
      },
      {
        "id": "c",
        "text": "The British government willingly granted independence to the colonies after the Declaration of Independence was signed."
      },
      {
        "id": "d",
        "text": "The publication of Common Sense had little effect on the movement for American independence."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage highlights the significance of French military aid after the Battle of Saratoga, implying that it was crucial to victory.",
    "orderIndex": 2,
    "passageContext": "3. The next five questions are based on this passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Based on the information provided in the passage, which of the following can be inferred about the impact of Common Sense?",
    "options": [
      {
        "id": "a",
        "text": "It was an unpopular pamphlet that failed to persuade colonists to support independence."
      },
      {
        "id": "b",
        "text": "It played a major role in shifting public opinion in favor of independence from Britain."
      },
      {
        "id": "c",
        "text": "It was written after the Treaty of Paris was signed to justify the revolution."
      },
      {
        "id": "d",
        "text": "It was primarily used as propaganda to convince France to join the war."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that the pamphlet helped many colonists embrace the idea of complete independence.",
    "orderIndex": 3,
    "passageContext": "3. The next five questions are based on this passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the organization of the information in this passage?",
    "options": [
      {
        "id": "a",
        "text": "Cause-effect"
      },
      {
        "id": "b",
        "text": "Chronological sequence"
      },
      {
        "id": "c",
        "text": "Problem-solution"
      },
      {
        "id": "d",
        "text": "Comparison-contrast"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage follows a timeline of events from the early tensions to the conclusion of the war.",
    "orderIndex": 4,
    "passageContext": "3. The next five questions are based on this passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the author's intent in the passage?",
    "options": [
      {
        "id": "a",
        "text": "To persuade"
      },
      {
        "id": "b",
        "text": "To entertain"
      },
      {
        "id": "c",
        "text": "To express feelings"
      },
      {
        "id": "d",
        "text": "To inform"
      }
    ],
    "correctAnswer": "d",
    "explanation": "The passage provides historical facts and context about the American Revolution.",
    "orderIndex": 5,
    "passageContext": "3. The next five questions are based on this passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is one idea that both Maria Lopez and David Chen seem to agree on?",
    "options": [
      {
        "id": "a",
        "text": "Homework should be completely eliminated."
      },
      {
        "id": "b",
        "text": "Homework plays a role in student learning."
      },
      {
        "id": "c",
        "text": "Students should not have any work outside of school hours."
      },
      {
        "id": "d",
        "text": "Teachers do not assign homework in a fair way."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Although Maria argues for limiting homework and David supports it, both acknowledge that homework has an impact on students.",
    "orderIndex": 1,
    "passageContext": "4. The next two questions are based on the following statements."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements would support Maria Lopez’s argument?",
    "options": [
      {
        "id": "a",
        "text": "Studies show that students who spend more time on homework perform better on standardized tests."
      },
      {
        "id": "b",
        "text": "Research indicates that too much homework can lead to stress and lack of sleep among students."
      },
      {
        "id": "c",
        "text": "Teachers who assign more homework tend to have students with better grades."
      },
      {
        "id": "d",
        "text": "Parents believe that students should be responsible for completing homework no matter how much is assigned."
      }
    ],
    "correctAnswer": "b",
    "explanation": "This supports Maria’s argument that excessive homework can negatively affect students.",
    "orderIndex": 2,
    "passageContext": "4. The next two questions are based on the following statements."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following describes the primary purpose of this email?",
    "options": [
      {
        "id": "a",
        "text": "To promote a new system for delivering school announcements"
      },
      {
        "id": "b",
        "text": "To criticize students for not paying attention to morning announcements"
      },
      {
        "id": "c",
        "text": "To encourage students to take their studies more seriously"
      },
      {
        "id": "d",
        "text": "To explain why school events will be canceled in the future"
      }
    ],
    "correctAnswer": "a",
    "explanation": "",
    "orderIndex": 1,
    "passageContext": "5. The next three questions are based on the following passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the principal’s tone in this email?",
    "options": [
      {
        "id": "a",
        "text": "Frustrated but hopeful"
      },
      {
        "id": "b",
        "text": "Informative and encouraging"
      },
      {
        "id": "c",
        "text": "Disappointed and strict"
      },
      {
        "id": "d",
        "text": "Casual and indifferent"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The principal presents the changes in a positive and engaging way, encouraging student participation.",
    "orderIndex": 2,
    "passageContext": "5. The next three questions are based on the following passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What type of writing best describes this email?",
    "options": [
      {
        "id": "a",
        "text": "Narrative"
      },
      {
        "id": "b",
        "text": "Expository"
      },
      {
        "id": "c",
        "text": "Technical"
      },
      {
        "id": "d",
        "text": "Persuasive"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The email explains a new system and provides clear details about how it will work, making it expository writing.",
    "orderIndex": 3,
    "passageContext": "5. The next three questions are based on the following passage"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the primary purpose of this memo?",
    "options": [
      {
        "id": "a",
        "text": "To remind employees about the importance of teamwork"
      },
      {
        "id": "b",
        "text": "To inform employees about details of the Annual Company Retreat"
      },
      {
        "id": "c",
        "text": "To encourage employees to dress formally for the retreat"
      },
      {
        "id": "d",
        "text": "To announce a new company policy"
      },
      {
        "id": "a",
        "text": "The date of the retreat"
      },
      {
        "id": "b",
        "text": "The location of the retreat"
      },
      {
        "id": "c",
        "text": "The name of the sender"
      },
      {
        "id": "d",
        "text": "The subject of the memo"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The memo mentions \"next Friday\" but does not specify an exact date.",
    "orderIndex": 1,
    "passageContext": "5. Memo:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements best describes Mark’s morning routine?",
    "options": [
      {
        "id": "a",
        "text": "He goes for a run before sunrise as a way to prepare for the day."
      },
      {
        "id": "b",
        "text": "He takes a relaxing morning walk along the river."
      },
      {
        "id": "c",
        "text": "He only runs when the weather is warm."
      },
      {
        "id": "d",
        "text": "He enjoys sleeping in and starts his day at noon."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage describes Mark waking up early and running as part of his morning routine.",
    "orderIndex": 20,
    "passageContext": "6. The sun was just beginning to rise when Mark laced up his running shoes and stepped outside. The crisp morning air filled his lungs as he started his daily five-mile run. His route took him through the quiet neighborhood, past the local park, and along the river where the water glistened in the soft golden light. By the time he reached the halfway point, he was in rhythm, his breathing steady and his mind clear. Running was more than exercise for Mark—it was his time to reflect and prepare for the challenges of the day ahead."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What logical conclusion can be drawn about Mark based on the passage?",
    "options": [
      {
        "id": "a",
        "text": "He is training for a marathon."
      },
      {
        "id": "b",
        "text": "Running is an important part of his daily routine."
      },
      {
        "id": "c",
        "text": "He dislikes running but forces himself to do it."
      },
      {
        "id": "d",
        "text": "He prefers running on a treadmill rather than outside."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that Mark runs every morning and uses the time for reflection, suggesting that it is a regular habit.",
    "orderIndex": 1,
    "passageContext": "6. The sun was just beginning to rise when Mark laced up his running shoes and stepped outside. The crisp morning air filled his lungs as he started his daily five-mile run. His route took him through the quiet neighborhood, past the local park, and along the river where the water glistened in the soft golden light. By the time he reached the halfway point, he was in rhythm, his breathing steady and his mind clear. Running was more than exercise for Mark—it was his time to reflect and prepare for the challenges of the day ahead."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What can the reader infer about Mark’s attitude toward running?",
    "options": [
      {
        "id": "a",
        "text": "He finds it exhausting and unpleasant."
      },
      {
        "id": "b",
        "text": "He views it as a necessary chore."
      },
      {
        "id": "c",
        "text": "He enjoys it as both exercise and a way to clear his mind."
      },
      {
        "id": "d",
        "text": "He is new to running and still struggling to find a routine."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage highlights that running is more than just exercise for Mark—it is his time to reflect and prepare for the day.",
    "orderIndex": 2,
    "passageContext": "6. The sun was just beginning to rise when Mark laced up his running shoes and stepped outside. The crisp morning air filled his lungs as he started his daily five-mile run. His route took him through the quiet neighborhood, past the local park, and along the river where the water glistened in the soft golden light. By the time he reached the halfway point, he was in rhythm, his breathing steady and his mind clear. Running was more than exercise for Mark—it was his time to reflect and prepare for the challenges of the day ahead."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which sentence in the passage best shows Rosa Parks' impact on the Civil Rights Movement?",
    "options": [
      {
        "id": "a",
        "text": "Parks' bravery and determination made her a symbol of the Civil Rights Movement."
      },
      {
        "id": "b",
        "text": "Her quiet act of defiance led to her arrest, sparking the Montgomery Bus Boycott."
      },
      {
        "id": "c",
        "text": "In 1955, Rosa Parks refused to give up her seat to a white passenger."
      },
      {
        "id": "d",
        "text": "The boycott ended successfully in 1956 when the U.S. Supreme Court ruled that segregation on public buses was unconstitutional."
      }
    ],
    "correctAnswer": "a",
    "explanation": "This sentence directly states how Rosa Parks became a key figure in the movement.",
    "orderIndex": 1,
    "passageContext": "7. In 1955, Rosa Parks, an African American seamstress, refused to give up her seat to a white passenger on a segregated bus in Montgomery, Alabama."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following can be inferred about the Montgomery Bus Boycott?",
    "options": [
      {
        "id": "a",
        "text": "It was an unorganized protest that only lasted a few days."
      },
      {
        "id": "b",
        "text": "It showed the power of peaceful protest in achieving change."
      },
      {
        "id": "c",
        "text": "It was unsuccessful, and bus segregation continued for years."
      },
      {
        "id": "d",
        "text": "It was led by Rosa Parks alone without the help of others."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that African Americans boycotted buses for over a year, and their efforts led to a Supreme Court ruling against segregation.",
    "orderIndex": 2,
    "passageContext": "7. In 1955, Rosa Parks, an African American seamstress, refused to give up her seat to a white passenger on a segregated bus in Montgomery, Alabama."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What was the primary reason Rosa Parks refused to give up her seat?",
    "options": [
      {
        "id": "a",
        "text": "She was tired after a long day of work."
      },
      {
        "id": "b",
        "text": "She wanted to challenge segregation laws and fight for equality."
      },
      {
        "id": "c",
        "text": "She did not know the segregation laws at the time."
      },
      {
        "id": "d",
        "text": "She was unaware that the bus had segregated seating."
      }
    ],
    "correctAnswer": "b",
    "explanation": "Her action sparked a major civil rights protest, indicating that she was making a stand against segregation.",
    "orderIndex": 3,
    "passageContext": "7. In 1955, Rosa Parks, an African American seamstress, refused to give up her seat to a white passenger on a segregated bus in Montgomery, Alabama."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What can be inferred about the journey on the Oregon Trail from the excerpt?",
    "options": [
      {
        "id": "a",
        "text": "The travelers found the journey to be easy and enjoyable."
      },
      {
        "id": "b",
        "text": "The travelers had an abundance of food and water."
      },
      {
        "id": "c",
        "text": "The journey was physically and emotionally difficult."
      },
      {
        "id": "d",
        "text": "The travelers frequently took long breaks to rest."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage describes hardships like dust, lack of water, a storm, and even the burial of a traveler.",
    "orderIndex": 1,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which detail from the excerpt best supports the idea that travelers on the Oregon Trail faced many dangers?",
    "options": [
      {
        "id": "a",
        "text": "\"We have been on this trail for nearly three months now.\""
      },
      {
        "id": "b",
        "text": "\"Water is scarce, and our oxen grow weaker with each passing mile.\""
      },
      {
        "id": "c",
        "text": "\"Still, we press on, hoping that Oregon’s rich farmland will make this struggle worthwhile.\""
      },
      {
        "id": "d",
        "text": "\"Just last night, a storm rolled in, and we had to tie down everything we could.\""
      }
    ],
    "correctAnswer": "b",
    "explanation": "This detail highlights the life-threatening challenge of dehydration and exhaustion on the journey.",
    "orderIndex": 2,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the tone of the review?",
    "options": [
      {
        "id": "a",
        "text": "Harsh and critical"
      },
      {
        "id": "b",
        "text": "Enthusiastic and appreciative"
      },
      {
        "id": "c",
        "text": "Neutral and detached"
      },
      {
        "id": "d",
        "text": "Skeptical and doubtful"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The reviewer praises the book for its engaging style, accessibility, and stunning imagery.",
    "orderIndex": 1,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the main purpose of this book review?",
    "options": [
      {
        "id": "a",
        "text": "To criticize the author for using difficult scientific terms"
      },
      {
        "id": "b",
        "text": "To entertain the reader with fictional stories about space"
      },
      {
        "id": "c",
        "text": "To recommend the book to readers interested in astronomy"
      },
      {
        "id": "d",
        "text": "To argue that all astronomy books should be poetic"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The review emphasizes the book's accessibility and appeal to curious readers and aspiring astronomers.",
    "orderIndex": 2,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which statement from the review suggests that the book is not meant for young children?",
    "options": [
      {
        "id": "a",
        "text": "\"Unlike dense textbooks filled with complex equations, Carter writes in an engaging and accessible way.\""
      },
      {
        "id": "b",
        "text": "\"Each chapter is accompanied by stunning images taken by the Hubble Space Telescope.\""
      },
      {
        "id": "c",
        "text": "\"Some scientific terms may be challenging for younger readers.\""
      },
      {
        "id": "d",
        "text": "\"The book covers everything from the birth of stars to the mysteries of black holes.\""
      }
    ],
    "correctAnswer": "c",
    "explanation": "This statement directly points out that younger readers might struggle with certain scientific terms.",
    "orderIndex": 3,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements from the review is an opinion rather than a fact?",
    "options": [
      {
        "id": "a",
        "text": "\"The book covers everything from the birth of stars to the mysteries of black holes.\""
      },
      {
        "id": "b",
        "text": "\"Unlike dense textbooks filled with complex equations, Carter writes in an engaging and accessible way.\""
      },
      {
        "id": "c",
        "text": "\"Each chapter is accompanied by stunning images taken by the Hubble Space Telescope.\""
      },
      {
        "id": "d",
        "text": "\"The book is primarily educational but also has a poetic quality.\""
      }
    ],
    "correctAnswer": "d",
    "explanation": "This is a subjective opinion because different readers may interpret the writing style differently.",
    "orderIndex": 4,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following would be the best reason NOT to use The Cosmic Voyage as a primary source for a research paper on astronomy?",
    "options": [
      {
        "id": "a",
        "text": "It contains information about black holes."
      },
      {
        "id": "b",
        "text": "It is written in an engaging and poetic style."
      },
      {
        "id": "c",
        "text": "It lacks detailed mathematical equations and scientific analysis."
      },
      {
        "id": "d",
        "text": "It includes images from the Hubble Space Telescope."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The review highlights that the book is more accessible and engaging rather than a dense academic resource.",
    "orderIndex": 5,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the central idea of this passage?",
    "options": [
      {
        "id": "a",
        "text": "Curiosity has led to scientific progress but must be approached responsibly."
      },
      {
        "id": "b",
        "text": "Scientific discoveries are always safe and beneficial."
      },
      {
        "id": "c",
        "text": "Scientists should avoid taking risks in their research."
      },
      {
        "id": "d",
        "text": "Curiosity is only useful in scientific fields."
      },
      {
        "id": "a",
        "text": "\"Great scientists such as Isaac Newton, Marie Curie, and Albert Einstein were all motivated by a desire to understand the world around them.\""
      },
      {
        "id": "b",
        "text": "\"Some experiments have led to unintended consequences, such as chemical explosions in laboratories or exposure to harmful substances.\""
      },
      {
        "id": "c",
        "text": "\"Despite these challenges, science continues to advance as researchers take calculated risks and follow strict safety protocols.\""
      },
      {
        "id": "d",
        "text": "\"The key to progress lies in balancing curiosity with responsibility, ensuring that new discoveries improve lives rather than endanger them.\""
      },
      {
        "id": "a",
        "text": "Marie Curie"
      },
      {
        "id": "b",
        "text": "Albert Einstein"
      },
      {
        "id": "c",
        "text": "Isaac Newton"
      },
      {
        "id": "d",
        "text": "Nikola Tesla"
      },
      {
        "id": "a",
        "text": "All experiments should be conducted without restrictions."
      },
      {
        "id": "b",
        "text": "Science no longer requires risk management."
      },
      {
        "id": "c",
        "text": "Scientific curiosity should be balanced with caution."
      },
      {
        "id": "d",
        "text": "Only famous scientists make important discoveries."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage discusses the importance of balancing curiosity with responsibility and safety.",
    "orderIndex": 33,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following proverbs best represents the theme of this passage?",
    "options": [
      {
        "id": "a",
        "text": "\"Look before you leap.\""
      },
      {
        "id": "b",
        "text": "\"Curiosity killed the cat.\""
      },
      {
        "id": "c",
        "text": "\"The early bird catches the worm.\""
      },
      {
        "id": "d",
        "text": "\"No pain, no gain.\""
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage suggests that while curiosity is valuable, it must be approached carefully and responsibly.",
    "orderIndex": 34,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the main purpose of this passage?",
    "options": [
      {
        "id": "a",
        "text": "To explain how Ada Lovelace's work influenced Charles Babbage"
      },
      {
        "id": "b",
        "text": "To describe Ada Lovelace's contributions to early computing"
      },
      {
        "id": "c",
        "text": "To persuade readers that Ada Lovelace was the most important figure in computer science"
      },
      {
        "id": "d",
        "text": "To compare the works of Ada Lovelace and Lord Byron"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage focuses on her role in developing the first algorithm and her impact on computing history.",
    "orderIndex": 35,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best summarizes Ada Lovelace's most significant achievement?",
    "options": [
      {
        "id": "a",
        "text": "She wrote an article about Charles Babbage."
      },
      {
        "id": "b",
        "text": "She created the first modern computer."
      },
      {
        "id": "c",
        "text": "She developed an early algorithm for a computing machine."
      },
      {
        "id": "d",
        "text": "She was a famous mathematician and scientist."
      },
      {
        "id": "a",
        "text": "\"Ada Lovelace, born in 1815, is often regarded as the world's first computer programmer.\""
      },
      {
        "id": "b",
        "text": "\"Her insights into computing were so advanced that her work was not fully appreciated until more than a century later.\""
      },
      {
        "id": "c",
        "text": "\"As the daughter of the famous poet Lord Byron, she was exposed to literature and the arts.\""
      },
      {
        "id": "d",
        "text": "\"She translated and expanded upon an article written by an Italian mathematician, adding her own extensive notes.\""
      },
      {
        "id": "a",
        "text": "Cause and effect"
      },
      {
        "id": "b",
        "text": "Compare and contrast"
      },
      {
        "id": "c",
        "text": "Chronological order"
      },
      {
        "id": "d",
        "text": "Problem and solution"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage follows Ada Lovelace’s life from birth to her later recognition, presenting events in order.)",
    "orderIndex": 36,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements about Ada Lovelace is an inference rather than an explicitly stated fact?",
    "options": [
      {
        "id": "a",
        "text": "She collaborated with Charles Babbage on the Analytical Engine."
      },
      {
        "id": "b",
        "text": "She was more interested in mathematics than in literature."
      },
      {
        "id": "c",
        "text": "She was born in 1815 and was the daughter of Lord Byron."
      },
      {
        "id": "d",
        "text": "Her work influenced the development of modern computing."
      },
      {
        "id": "a",
        "text": "Getting Started"
      },
      {
        "id": "b",
        "text": "Settings and Customization"
      },
      {
        "id": "c",
        "text": "Camera and Media"
      },
      {
        "id": "d",
        "text": "Communication Features"
      },
      {
        "id": "a",
        "text": "Understanding Your Device"
      },
      {
        "id": "b",
        "text": "Camera and Media"
      },
      {
        "id": "c",
        "text": "Settings and Customization"
      },
      {
        "id": "d",
        "text": "Troubleshooting and Support"
      },
      {
        "id": "a",
        "text": "Getting Started"
      },
      {
        "id": "b",
        "text": "Understanding Your Device"
      },
      {
        "id": "c",
        "text": "Troubleshooting and Support"
      },
      {
        "id": "d",
        "text": "Communication Features"
      },
      {
        "id": "a",
        "text": "Communication Features"
      },
      {
        "id": "b",
        "text": "Getting Started"
      },
      {
        "id": "c",
        "text": "Camera and Media"
      },
      {
        "id": "d",
        "text": "Settings and Customization"
      },
      {
        "id": "a",
        "text": "Settings and Customization"
      },
      {
        "id": "b",
        "text": "Understanding Your Device"
      },
      {
        "id": "c",
        "text": "Getting Started"
      },
      {
        "id": "d",
        "text": "Troubleshooting and Support"
      }
    ],
    "correctAnswer": "c",
    "explanation": "This chapter focuses on making calls, sending messages, and using video chat.",
    "orderIndex": 37,
    "passageContext": "8. The following is an excerpt from a journal entry written by a traveler on the Oregon Trail in the mid-1800s:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is considered a primary source of historical information?",
    "options": [
      {
        "id": "a",
        "text": "A documentary film about World War II"
      },
      {
        "id": "b",
        "text": "A diary entry written by a soldier during World War II"
      },
      {
        "id": "c",
        "text": "A history textbook describing World War II battles"
      },
      {
        "id": "d",
        "text": "An article summarizing a biography of a World War II general"
      },
      {
        "id": "a",
        "text": "A thesaurus"
      },
      {
        "id": "b",
        "text": "A government census report"
      },
      {
        "id": "c",
        "text": "A biography of a famous economist"
      },
      {
        "id": "d",
        "text": "A historical fiction novel set in a developing country"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Census reports provide detailed demographic and economic statistics.",
    "orderIndex": 38,
    "passageContext": "5. Swap the first and last letters."
  },
  {
    "topicId": "ati-teas-7-reading-practice-1",
    "topicName": "Ati Teas 7 Reading Practice 1",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following words has a positive connotation?",
    "options": [
      {
        "id": "a",
        "text": "Fragrant"
      },
      {
        "id": "b",
        "text": "Stench"
      },
      {
        "id": "c",
        "text": "Intrusive"
      },
      {
        "id": "d",
        "text": "Gloomy"
      },
      {
        "id": "a",
        "text": "Shoes"
      },
      {
        "id": "b",
        "text": "Toiletries"
      },
      {
        "id": "c",
        "text": "Clothes"
      },
      {
        "id": "d",
        "text": "Suitcase"
      },
      {
        "id": "a",
        "text": "To glance at quickly"
      },
      {
        "id": "b",
        "text": "To examine closely"
      },
      {
        "id": "c",
        "text": "To change or alter"
      },
      {
        "id": "d",
        "text": "To disregard completely"
      }
    ],
    "correctAnswer": "b",
    "explanation": "\"Scrutinize\" means to inspect or analyze something carefully.",
    "orderIndex": 39,
    "passageContext": "5. Swap the first and last letters."
  }
];

async function upload1() {
  try {
    console.log('Starting to upload ati-teas-7-reading-practice-1 questions...');
    await db.insert(questions).values(atiteas7readingpractice1Questions);
    console.log(`Successfully uploaded ${atiteas7readingpractice1Questions.length} questions to ati-teas-7-reading-practice-1`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-reading-practice-1 questions:', error);
    await pool.end();
  }
}

upload1();