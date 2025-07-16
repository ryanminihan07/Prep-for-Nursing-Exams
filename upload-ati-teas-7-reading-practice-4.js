import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7readingpractice4Questions = [
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following terms identifies the author's tone in the passage?",
    "options": [
      {
        "id": "a",
        "text": "Sarcastic"
      },
      {
        "id": "b",
        "text": "Informal"
      },
      {
        "id": "c",
        "text": "Scientific"
      },
      {
        "id": "d",
        "text": "Formal"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage uses friendly and approachable language, making the tone informal.",
    "orderIndex": 1,
    "passageContext": "1. ﻿When bringing a new kitten home, it's important to help them learn where to relieve themselves. Start by placing them in the litter box after meals and naps. If they wander elsewhere, gently place them back in the box. Never punish a kitten for accidents; instead, reward them with praise when they use the litter box correctly. Keeping the litter box clean and in a quiet, accessible location will help reinforce good habits."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the author’s primary purpose in the passage?",
    "options": [
      {
        "id": "a",
        "text": "To argue that cats are better pets than dogs"
      },
      {
        "id": "b",
        "text": "To describe how to train a kitten to use a litter box"
      },
      {
        "id": "c",
        "text": "To narrate a personal experience with a kitten"
      },
      {
        "id": "d",
        "text": "To inform readers about different types of litter boxes"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage provides step-by-step guidance on training a kitten to use a litter box.",
    "orderIndex": 2,
    "passageContext": "1. ﻿When bringing a new kitten home, it's important to help them learn where to relieve themselves. Start by placing them in the litter box after meals and naps. If they wander elsewhere, gently place them back in the box. Never punish a kitten for accidents; instead, reward them with praise when they use the litter box correctly. Keeping the litter box clean and in a quiet, accessible location will help reinforce good habits."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the writer’s main argument?",
    "options": [
      {
        "id": "a",
        "text": "Public Wi-Fi should be available for free in cities."
      },
      {
        "id": "b",
        "text": "Internet access is becoming more expensive."
      },
      {
        "id": "c",
        "text": "More people are using the internet for job applications."
      },
      {
        "id": "d",
        "text": "Students need the internet to complete assignments."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage argues that free public Wi-Fi should be provided in cities.",
    "orderIndex": 1,
    "passageContext": "2. In today’s digital world, internet access is essential for work, education, and communication. Unfortunately, many people cannot afford reliable internet at home. This is why cities should invest in free public Wi-Fi networks. Providing free Wi-Fi would ensure that students can complete their assignments, job seekers can apply for positions, and individuals can stay connected with essential services. Public Wi-Fi is a necessary step toward reducing the digital divide."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is evidence that supports the main argument?",
    "options": [
      {
        "id": "a",
        "text": "Students can use the internet for assignments."
      },
      {
        "id": "b",
        "text": "Many people cannot afford reliable internet at home."
      },
      {
        "id": "c",
        "text": "Public Wi-Fi is already available in some locations."
      },
      {
        "id": "d",
        "text": "The internet allows people to communicate with friends."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that many people lack affordable internet, which supports the argument for free public Wi-Fi.",
    "orderIndex": 2,
    "passageContext": "2. In today’s digital world, internet access is essential for work, education, and communication. Unfortunately, many people cannot afford reliable internet at home. This is why cities should invest in free public Wi-Fi networks. Providing free Wi-Fi would ensure that students can complete their assignments, job seekers can apply for positions, and individuals can stay connected with essential services. Public Wi-Fi is a necessary step toward reducing the digital divide."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following contains only key points of the passage?",
    "options": [
      {
        "id": "a",
        "text": "Lily walks home, sees an empty street, and hears footsteps behind her."
      },
      {
        "id": "b",
        "text": "Lily notices a streetlamp, a shadow, and a gust of wind."
      },
      {
        "id": "c",
        "text": "Lily feels cold, turns a corner, and sees an alley."
      },
      {
        "id": "d",
        "text": "Lily is walking alone at night and thinking about an alley."
      }
    ],
    "correctAnswer": "a",
    "explanation": "These key points summarize the most important events in the passage.",
    "orderIndex": 1,
    "passageContext": "3. A Strange Midnight Encounter"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What is the topic of the excerpt?",
    "options": [
      {
        "id": "a",
        "text": "A mysterious experience while walking home"
      },
      {
        "id": "b",
        "text": "The importance of streetlights in cities"
      },
      {
        "id": "c",
        "text": "A discussion of nighttime safety precautions"
      },
      {
        "id": "d",
        "text": "The benefits of walking at night"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage describes a suspenseful and mysterious experience at night.",
    "orderIndex": 2,
    "passageContext": "3. A Strange Midnight Encounter"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the tone of the passage?",
    "options": [
      {
        "id": "a",
        "text": "Playful"
      },
      {
        "id": "b",
        "text": "Tense"
      },
      {
        "id": "c",
        "text": "Romantic"
      },
      {
        "id": "d",
        "text": "Humorous"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Words like “uneasy feeling” and “frowned” create a tense tone.",
    "orderIndex": 1,
    "passageContext": "3. A Strange Midnight Encounter"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which sentence supports the conclusion that the passage takes place in the 21st century?",
    "options": [
      {
        "id": "a",
        "text": "\"James leaned over his keyboard, his eyes scanning the lines of code.\""
      },
      {
        "id": "b",
        "text": "\"It was past midnight, and the coffee on his desk had gone cold.\""
      },
      {
        "id": "c",
        "text": "\"A soft chime alerted him to a message on his phone.\""
      },
      {
        "id": "d",
        "text": "\"His fingers hesitated over the keyboard as an uneasy feeling settled in his chest.\""
      }
    ],
    "correctAnswer": "c",
    "explanation": "The reference to a phone notification suggests modern technology.",
    "orderIndex": 2,
    "passageContext": "3. A Strange Midnight Encounter"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sources would be the best resource to find a list of famous mystery novels?",
    "options": [
      {
        "id": "a",
        "text": "A book review blog"
      },
      {
        "id": "b",
        "text": "An online bookstore’s mystery section"
      },
      {
        "id": "c",
        "text": "A public library’s catalog"
      },
      {
        "id": "d",
        "text": "A newspaper article about a mystery novel’s author"
      },
      {
        "id": "a",
        "text": "The bookstore owner values community engagement."
      },
      {
        "id": "b",
        "text": "The bookstore only sells books about jazz and art."
      },
      {
        "id": "c",
        "text": "The bookstore event failed to attract customers."
      },
      {
        "id": "d",
        "text": "Customers were required to buy a book to participate."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The details suggest that the owner created an interactive and engaging event.",
    "orderIndex": 9,
    "passageContext": "3. Identifying a Reliable Source"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following events happened second after Marie Curie was born?",
    "options": [
      {
        "id": "a",
        "text": "Curie wins the Nobel Prize in Physics."
      },
      {
        "id": "b",
        "text": "Curie moves to Paris to study."
      },
      {
        "id": "c",
        "text": "Curie establishes the Radium Institute."
      },
      {
        "id": "d",
        "text": "Curie develops mobile X-ray units."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The second event after Marie Curie’s birth is her move to Paris in 1891 to study at the Sorbonne. This occurs before her discovery of radium and polonium.",
    "orderIndex": 1,
    "passageContext": "6. Marie Curie's Life Timeline"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What first prompted the company to consider the wellness initiative?",
    "options": [
      {
        "id": "a",
        "text": "Employees have been requesting a relaxation space."
      },
      {
        "id": "b",
        "text": "Studies show movement improves productivity."
      },
      {
        "id": "c",
        "text": "Employee surveys revealed rising workplace stress."
      },
      {
        "id": "d",
        "text": "Other companies have successfully introduced wellness programs."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The email states that employee surveys indicated increased workplace stress, which prompted the wellness initiative.",
    "orderIndex": 1,
    "passageContext": "7. Office Email Announcement"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following additional details would support the claim that workplace breaks improve efficiency?",
    "options": [
      {
        "id": "a",
        "text": "Research showing that short breaks increase focus and reduce errors."
      },
      {
        "id": "b",
        "text": "A report on companies offering free coffee in break rooms."
      },
      {
        "id": "c",
        "text": "A survey ranking the best countries for employee satisfaction."
      },
      {
        "id": "d",
        "text": "A historical overview of break traditions in different societies."
      }
    ],
    "correctAnswer": "a",
    "explanation": "Scientific research showing that short breaks increase focus and reduce errors supports the claim that workplace breaks improve efficiency.",
    "orderIndex": 1,
    "passageContext": "8. Throughout history, different cultures have embraced work breaks in unique ways. The ancient Romans had mid-morning pauses called \"prandium,\" while in China, a practice called \"xiuxi\" encouraged afternoon rest. In Sweden, \"fika\" is a daily coffee break fostering social connection, and in the modern workplace, short breaks are shown to improve both efficiency and morale."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following could be an appropriate subtitle for this passage?",
    "options": [
      {
        "id": "a",
        "text": "The Challenge of Building the Flyer"
      },
      {
        "id": "b",
        "text": "A New Era in Transportation"
      },
      {
        "id": "c",
        "text": "The Race Against the Train"
      },
      {
        "id": "d",
        "text": "The Dangers of Early Flight"
      },
      {
        "id": "a",
        "text": "They are too expensive and outdated."
      },
      {
        "id": "b",
        "text": "They provide an immersive storytelling experience."
      },
      {
        "id": "c",
        "text": "The best movies are viewed at home."
      },
      {
        "id": "d",
        "text": "Movie theaters should be replaced with streaming services."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The author expresses enjoyment of the theater experience, describing it as a place where \"stories come to life\" and can \"transport you into another world.\"",
    "orderIndex": 1,
    "passageContext": "9. The Wright Brothers’ First Flight"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sentences contains information that is important enough to be included in a summary of the passage?",
    "options": [
      {
        "id": "a",
        "text": "Marie Curie won two Nobel Prizes for her work on radioactivity."
      },
      {
        "id": "b",
        "text": "Marie Curie enjoyed studying at the Sorbonne."
      },
      {
        "id": "c",
        "text": "Marie Curie faced no obstacles as a woman in science."
      },
      {
        "id": "d",
        "text": "Marie Curie and her husband often took long walks together."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The most important detail to summarize the passage is that Marie Curie won two Nobel Prizes for her research, highlighting her major contributions to science.",
    "orderIndex": 1,
    "passageContext": "11. Marie Curie and the Discovery of Radium"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following conclusions can be drawn about the impact of the railroad expansion?",
    "options": [
      {
        "id": "a",
        "text": "Railroads only benefited settlers and had no negative consequences."
      },
      {
        "id": "b",
        "text": "Railroads helped improve transportation but also had social and environmental impacts."
      },
      {
        "id": "c",
        "text": "The Transcontinental Railroad was the only railway built in the 19th century."
      },
      {
        "id": "d",
        "text": "Railroads were not important to the economy of the United States."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage highlights both the benefits and drawbacks of railroad expansion, making answer B the best conclusion.",
    "orderIndex": 1,
    "passageContext": "12. The Expansion of the Railroads"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements best supports the claim that the Apollo 11 mission was a historic achievement?",
    "options": [
      {
        "id": "a",
        "text": "The astronauts returned to Earth with rock samples from the moon."
      },
      {
        "id": "b",
        "text": "The Apollo 11 mission showed that space travel was dangerous."
      },
      {
        "id": "d",
        "text": "The mission had no impact on the future of space exploration."
      }
    ],
    "correctAnswer": "a",
    "explanation": "Collecting moon rock samples and successfully landing on the moon were major accomplishments that supported Apollo 11’s significance in history.",
    "orderIndex": 1,
    "passageContext": "13. On July 20, 1969, NASA astronauts Neil Armstrong and Buzz Aldrin became the first humans to walk on the moon, while Michael Collins piloted the command module in orbit. The Apollo 11 mission was a historic moment in space exploration, demonstrating American technological achievements during the Cold War. The astronauts collected rock samples and conducted experiments before safely returning to Earth. Armstrong's famous words, \"That's one small step for man, one giant leap for mankind,\" became one of the most iconic quotes in history."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What source would be most useful in determining how the Olympic Games have changed over time?",
    "options": [
      {
        "id": "a",
        "text": "A personal diary of an athlete from the 2004 Olympics"
      },
      {
        "id": "b",
        "text": "A timeline of major rule changes in Olympic history"
      },
      {
        "id": "c",
        "text": "A news article about a single Olympic event in 2020"
      },
      {
        "id": "d",
        "text": "A travel guide for visiting the Olympic Games in Paris"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A timeline of rule changes would provide a broad overview of how the Olympics have evolved over time.",
    "orderIndex": 1,
    "passageContext": "14. The Olympic Games originated in ancient Greece as a festival honoring Zeus. The first recorded Olympics took place in 776 BCE in Olympia, where athletes competed in running, wrestling, and chariot racing. After being banned in 393 CE by the Roman Emperor Theodosius I, the Olympics did not return until 1896, when they were revived as an international competition. Today, the Olympics occur every four years, bringing together athletes from around the world to compete in various sports."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the author's point of view?",
    "options": [
      {
        "id": "a",
        "text": "Bees are important for agriculture and should be protected."
      },
      {
        "id": "b",
        "text": "Bees are dangerous insects that harm the environment."
      },
      {
        "id": "c",
        "text": "Farmers should use more pesticides to control bee populations."
      },
      {
        "id": "d",
        "text": "The decline of bee populations is not a serious problem."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The passage emphasizes the importance of bees and the efforts to protect them, making A the correct answer. * 2 ripe bananas * 1 cup rolled oats * 1 egg * 1/2 cup brown sugar * 1 teaspoon cinnamon * 1 teaspoon vanilla * 1 teaspoon baking powder",
    "orderIndex": 1,
    "passageContext": "15. Bees play a crucial role in agriculture by pollinating crops, helping plants reproduce and produce food. Without bees, many fruits, vegetables, and nuts would be much harder to grow. Unfortunately, bee populations have been declining due to habitat loss, pesticide use, and climate change. Scientists and farmers are working to protect bees by planting wildflowers, reducing pesticide use, and creating bee-friendly environments."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements is true?",
    "options": [
      {
        "id": "a",
        "text": "The bananas should be cut into chunks before adding them to the mixture."
      },
      {
        "id": "b",
        "text": "The mixture should be stirred until smooth and free of lumps."
      },
      {
        "id": "c",
        "text": "The muffins should be baked at 375°F for 18–20 minutes."
      },
      {
        "id": "d",
        "text": "The oats and baking powder must be mixed together before adding to the wet ingredients."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The recipe specifies that the muffins should be baked at 375°F for 18–20 minutes.",
    "orderIndex": 1,
    "passageContext": "16. Banana Oatmeal Muffins Recipe"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following conclusions can be taken from the passage?",
    "options": [
      {
        "id": "a",
        "text": "The soup is a quick meal that can be made in under 10 minutes."
      },
      {
        "id": "b",
        "text": "The soup recipe is likely a new invention by Grandpa Joe."
      },
      {
        "id": "c",
        "text": "The soup has been a long-standing tradition in the family."
      },
      {
        "id": "d",
        "text": "The soup can only be made using store-bought ingredients."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage states that the recipe was passed down for generations, indicating a family tradition.",
    "orderIndex": 20,
    "passageContext": "17. Grandpa Joe’s Famous Homemade Soup"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following images correctly follows the directions?",
    "options": [
      {
        "id": "a",
        "text": "Image A"
      },
      {
        "id": "b",
        "text": "Image B"
      },
      {
        "id": "c",
        "text": "Image C"
      },
      {
        "id": "d",
        "text": "Image D"
      }
    ],
    "correctAnswer": "c",
    "explanation": "",
    "orderIndex": 1,
    "passageContext": "5. Shade the windows lightly."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Based on the passage, which of the following statements is correct?",
    "options": [
      {
        "id": "a",
        "text": "The author believes parks are boring places."
      },
      {
        "id": "b",
        "text": "The author enjoys bringing a pet to the park."
      },
      {
        "id": "c",
        "text": "The author only visits parks for picnics."
      },
      {
        "id": "d",
        "text": "The author thinks parks are great for various activities."
      },
      {
        "id": "a",
        "text": "Our cats love playing with toys."
      },
      {
        "id": "b",
        "text": "They each have unique and playful personalities."
      },
      {
        "id": "c",
        "text": "We started a YouTube channel to share their funny moments."
      },
      {
        "id": "d",
        "text": "People often comment on how entertaining they are."
      }
    ],
    "correctAnswer": "d",
    "explanation": "The passage mentions multiple fun activities, showing that the author appreciates parks for their versatility.",
    "orderIndex": 22,
    "passageContext": "19. Some people think parks are just for walking, but there are so many fun things to do! You can play frisbee, ride your bike, or have a picnic with friends. Sometimes, people even bring their pets for a walk. The fresh air and open space make parks a great place for outdoor fun."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which sentence represents the main idea?",
    "options": [
      {
        "id": "a",
        "text": "Our cats love playing with toys."
      },
      {
        "id": "b",
        "text": "They each have unique and playful personalities."
      },
      {
        "id": "c",
        "text": "We started a YouTube channel to share their funny moments."
      },
      {
        "id": "d",
        "text": "People often comment on how entertaining they are."
      }
    ],
    "correctAnswer": "b",
    "explanation": "This sentence gives a broad idea about the topic, while the other sentences provide supporting details.",
    "orderIndex": 21,
    "passageContext": "20. The following sentences can be combined into a paragraph:"
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best describes the author’s attitude toward catching a home run ball?",
    "options": [
      {
        "id": "a",
        "text": "The author believes catching a home run ball is an easy and common experience."
      },
      {
        "id": "b",
        "text": "The author thinks it is exciting and thrilling for fans."
      },
      {
        "id": "c",
        "text": "The author finds baseball to be a boring sport."
      },
      {
        "id": "d",
        "text": "The author believes only professional baseball players should catch home run balls."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The author expresses excitement about catching a home run ball and describes it as a thrilling experience for fans.",
    "orderIndex": 24,
    "passageContext": "22. Baseball games are full of energy and excitement. For fans, there is nothing more thrilling than catching a foul ball or even a home run. When a ball comes flying into the stands, spectators scramble to grab it, hoping to take home a special souvenir. Some fans even bring gloves to increase their chances of making the catch."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following resources would help a reader gather information about economic trade during World War I?",
    "options": [
      {
        "id": "a",
        "text": "Personal letters and fictional stories"
      },
      {
        "id": "b",
        "text": "Social media posts and artwork from that period"
      },
      {
        "id": "c",
        "text": "Historical textbooks and government trade reports"
      },
      {
        "id": "d",
        "text": "Music and poems written during the war"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Textbooks and government reports contain factual information about economic trade, making them reliable sources.",
    "orderIndex": 25,
    "passageContext": "23. Historians study various sources to learn about economic trade during World War I. To get accurate information, they often rely on newspapers, official government records, and historical textbooks. These sources provide insight into trade restrictions, wartime economies, and supply chain challenges faced by nations."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sources is most likely to provide relevant data?",
    "options": [
      {
        "id": "a",
        "text": "A university study on headphone volume levels and hearing damage"
      },
      {
        "id": "b",
        "text": "A report from a mobile phone company about customer service complaints"
      },
      {
        "id": "c",
        "text": "A magazine article about mobile phone trends in fashion"
      },
      {
        "id": "d",
        "text": "A blog post about a person's experience with hearing loss"
      },
      {
        "id": "a",
        "text": "“Local Scientist Discovers New Bird Species in the Amazon”"
      },
      {
        "id": "b",
        "text": "“High School Basketball Team Advances to Finals”"
      },
      {
        "id": "c",
        "text": "“Community Volunteers Help Clean Up the River”"
      },
      {
        "id": "d",
        "text": "“New Coffee Shop Opens Downtown”"
      }
    ],
    "correctAnswer": "a",
    "explanation": "The photograph depicts a scientist holding a rare bird, which aligns with an article about discovering a new bird species.",
    "orderIndex": 26,
    "passageContext": "24. A group of researchers is conducting a study on the effects of mobile phone use on consumers' hearing. They need credible and relevant data to support their findings. Sources that focus on sound exposure, hearing loss, and mobile phone technology will be most useful."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sentences uses italics correctly?",
    "options": [
      {
        "id": "a",
        "text": "We watched Shakespeare's Hamlet in literature class."
      },
      {
        "id": "b",
        "text": "The scientific name for the honeybee is Apis mellifera."
      },
      {
        "id": "c",
        "text": "The painting Starry Night is one of Van Gogh’s most famous works."
      },
      {
        "id": "d",
        "text": "All of the above."
      },
      {
        "id": "a",
        "text": "Green & Partners: Specializing in Family Law and Estate Planning"
      },
      {
        "id": "b",
        "text": "Carter Law Firm: No Win, No Fee. Experts in Workplace Injuries"
      },
      {
        "id": "c",
        "text": "Robertson & Co.: Focus on Business Law and Contract Disputes"
      },
      {
        "id": "d",
        "text": "Smith & Jones: General Law Practice with No Specialty Listed"
      }
    ],
    "correctAnswer": "b",
    "explanation": "Carter Law Firm specializes in workplace injuries and offers a \"No Win, No Fee\" policy, making them the best option for an injured employee.",
    "orderIndex": 27,
    "passageContext": "26. When writing, italics are used for specific purposes, such as emphasizing words, naming scientific species, or citing book titles. Proper usage follows standard grammar conventions."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following supports an evaluation of a logical argument?",
    "options": [
      {
        "id": "a",
        "text": "Personal experiences shared by a speaker"
      },
      {
        "id": "b",
        "text": "An emotional speech about why a topic is important"
      },
      {
        "id": "c",
        "text": "A research study with objective findings"
      },
      {
        "id": "d",
        "text": "A social media post with strong opinions"
      }
    ],
    "correctAnswer": "c",
    "explanation": "A logical argument should be based on factual, unbiased information, making research studies the most reliable source.",
    "orderIndex": 28,
    "passageContext": "28. A strong logical argument is based on unbiased evidence rather than personal opinions, emotions, or generalizations. It presents facts and clear reasoning to support a claim."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following can be used to find journal articles on a given topic?",
    "options": [
      {
        "id": "a",
        "text": "A dictionary"
      },
      {
        "id": "b",
        "text": "A periodical index"
      },
      {
        "id": "c",
        "text": "A general blog about nature"
      },
      {
        "id": "d",
        "text": "A news website"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A periodical index lists journal articles by topic, making it the best resource for academic research.",
    "orderIndex": 29,
    "passageContext": "29. A student is writing a research paper and needs to find journal articles on climate change. Knowing where to search can help locate reliable academic sources."
  },
  {
    "topicId": "ati-teas-7-reading-practice-4",
    "topicName": "Ati Teas 7 Reading Practice 4",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements best supports the grant proposal?",
    "options": [
      {
        "id": "a",
        "text": "Conducting the same experiment will help confirm the original findings."
      },
      {
        "id": "b",
        "text": "Changing the variables will make the experiment more interesting."
      },
      {
        "id": "c",
        "text": "This research will allow the scientist to continue working in their field."
      },
      {
        "id": "d",
        "text": "This study will make the scientist famous in the academic community."
      }
    ],
    "correctAnswer": "a",
    "explanation": "Repeating an experiment to confirm results ensures scientific accuracy and reliability.",
    "orderIndex": 30,
    "passageContext": "30. A scientist applies for a grant to replicate an experiment published by another researcher. Independent verification of results is a key part of the scientific process."
  }
];

async function upload4() {
  try {
    console.log('Starting to upload ati-teas-7-reading-practice-4 questions...');
    await db.insert(questions).values(atiteas7readingpractice4Questions);
    console.log(`Successfully uploaded ${atiteas7readingpractice4Questions.length} questions to ati-teas-7-reading-practice-4`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-reading-practice-4 questions:', error);
    await pool.end();
  }
}

upload4();