import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import { questions } from './shared/schema.ts';

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

const atiteas7readingpractice3Questions = [
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following factors plays a role in guiding monarch butterflies on their migration?",
    "options": [
      {
        "id": "a",
        "text": "Wind speed"
      },
      {
        "id": "b",
        "text": "Environmental cues"
      },
      {
        "id": "c",
        "text": "Genetic modifications"
      },
      {
        "id": "d",
        "text": "Predator movements"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that monarchs rely on environmental cues such as temperature and daylight to navigate their path.",
    "orderIndex": 1,
    "passageContext": "1. ﻿Every autumn, millions of monarch butterflies embark on a spectacular journey spanning thousands of miles from North America to the forests of central Mexico. Scientists and nature enthusiasts alike marvel at this natural phenomenon, as no single butterfly completes the full migration cycle. Instead, the journey is carried out over multiple generations, with each new generation instinctively knowing the route to follow."
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements best summarizes the passage?",
    "options": [
      {
        "id": "a",
        "text": "Microbial life exists in unexpected places and can survive extreme conditions."
      },
      {
        "id": "b",
        "text": "The ocean floor has no living organisms due to its extreme environment."
      },
      {
        "id": "c",
        "text": "Microbes beneath the ocean floor are unable to become active again."
      },
      {
        "id": "d",
        "text": "Scientists have proven that microbial life on other planets is identical to that on Earth."
      },
      {
        "id": "a",
        "text": "The city’s wooden structures were restored."
      },
      {
        "id": "b",
        "text": "The bubonic plague was largely eradicated."
      },
      {
        "id": "c",
        "text": "The fire spread disease throughout London."
      },
      {
        "id": "d",
        "text": "The fire lasted for over a month."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that the fire helped eliminate the bubonic plague by reducing the rat and flea populations.",
    "orderIndex": 2,
    "passageContext": "2. Life Beneath the Ocean Floor"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following challenges is mentioned in the passage as a threat to the Amazon Rainforest?",
    "options": [
      {
        "id": "a",
        "text": "Invasive species"
      },
      {
        "id": "b",
        "text": "Deforestation"
      },
      {
        "id": "c",
        "text": "Overpopulation of jaguars"
      },
      {
        "id": "d",
        "text": "Excessive rainfall"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that deforestation for agriculture and logging threatens the Amazon Rainforest and its biodiversity.",
    "orderIndex": 3,
    "passageContext": "4. A Day in the Amazon Rainforest"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements can be supported by evidence from the passage?",
    "options": [
      {
        "id": "a",
        "text": "The Greenfield Preservation Committee believes the shopping complex will benefit local small businesses."
      },
      {
        "id": "b",
        "text": "The city council has already approved the construction of the shopping complex."
      },
      {
        "id": "c",
        "text": "The Greenfield Preservation Committee is concerned about the impact of the project on the town’s character."
      },
      {
        "id": "d",
        "text": "The shopping complex will definitely create more job opportunities for local residents."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage clearly states that the Greenfield Preservation Committee opposes the project because it could harm small businesses and the town’s historic character.",
    "orderIndex": 1,
    "passageContext": "5. Letter from the Greenfield Preservation Committee"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Where is it most likely that readers would encounter this text?",
    "options": [
      {
        "id": "a",
        "text": "An advertisement for the new shopping complex"
      },
      {
        "id": "b",
        "text": "The business section of a national newspaper"
      },
      {
        "id": "c",
        "text": "A letter to the editor in the Greenfield Gazette newspaper"
      },
      {
        "id": "d",
        "text": "A tourism brochure promoting Greenfield"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Since the passage expresses an opinion and opposition to the project, it is most likely a letter to the editor in a local newspaper.",
    "orderIndex": 2,
    "passageContext": "5. Letter from the Greenfield Preservation Committee"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements is supported by evidence from the passage?",
    "options": [
      {
        "id": "a",
        "text": "The Riverdale Environmental Coalition supports the dam project."
      },
      {
        "id": "b",
        "text": "The proposed dam could harm the local ecosystem."
      },
      {
        "id": "c",
        "text": "The government has already approved the construction of the dam."
      },
      {
        "id": "d",
        "text": "Opponents of the dam believe that renewable energy has no benefits."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage states that opponents, including the Riverdale Environmental Coalition, believe the dam will disrupt fish migration, destroy wetlands, and displace wildlife.",
    "orderIndex": 1,
    "passageContext": "6. Editorial from the Riverdale Tribune"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Where would this passage most likely appear?",
    "options": [
      {
        "id": "a",
        "text": "A promotional website for the Riverdale Dam project"
      },
      {
        "id": "b",
        "text": "A news report in a scientific journal"
      },
      {
        "id": "c",
        "text": "An editorial in the Riverdale Tribune newspaper"
      },
      {
        "id": "d",
        "text": "A textbook about renewable energy"
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage presents a debate over the dam project, making it most likely to appear in an editorial section of a newspaper.",
    "orderIndex": 2,
    "passageContext": "6. Editorial from the Riverdale Tribune"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following can be inferred from the passage?",
    "options": [
      {
        "id": "a",
        "text": "The writer believes coffee is healthier than tea."
      },
      {
        "id": "b",
        "text": "Tea is not as popular as coffee."
      },
      {
        "id": "c",
        "text": "The debate between coffee and tea has no clear winner."
      },
      {
        "id": "d",
        "text": "Coffee is always consumed hot."
      }
    ],
    "correctAnswer": "c",
    "explanation": "The passage states that both coffee and tea have strong supporters and that the debate is ongoing, implying that there is no clear winner.",
    "orderIndex": 1,
    "passageContext": "7. The Great Debate – Coffee vs. Tea"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is a counterclaim to the argument that coffee is superior?",
    "options": [
      {
        "id": "a",
        "text": "Tea provides a smoother, more relaxing experience."
      },
      {
        "id": "b",
        "text": "Coffee is often enjoyed as an iced beverage."
      },
      {
        "id": "c",
        "text": "Many people drink coffee in the morning."
      },
      {
        "id": "d",
        "text": "Tea is not as flavorful as coffee."
      }
    ],
    "correctAnswer": "a",
    "explanation": "This statement presents an argument in favor of tea, which counters the claim that coffee is superior.",
    "orderIndex": 2,
    "passageContext": "7. The Great Debate – Coffee vs. Tea"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following pairs of search terms entered into a search engine along with the phrase “lucky numbers” is likely to produce information about cultural beliefs about lucky numbers?",
    "options": [
      {
        "id": "a",
        "text": "Science and probability"
      },
      {
        "id": "b",
        "text": "History and superstition"
      },
      {
        "id": "c",
        "text": "Mathematics and statistics"
      },
      {
        "id": "d",
        "text": "Fortune and gambling"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage discusses cultural beliefs and traditions surrounding lucky numbers, making \"history\" and \"superstition\" the most relevant search terms.",
    "orderIndex": 1,
    "passageContext": "8. The Myth of Lucky Numbers"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following evidence from the passage supports the inference that lucky numbers are based on tradition rather than fact?",
    "options": [
      {
        "id": "a",
        "text": "Many cultures have specific numbers that they consider lucky or unlucky."
      },
      {
        "id": "b",
        "text": "Despite widespread beliefs, there is no scientific evidence that certain numbers influence luck."
      },
      {
        "id": "c",
        "text": "Some people feel more confident when using their \"lucky\" number."
      },
      {
        "id": "d",
        "text": "The number 7 is often associated with good luck in Western cultures."
      }
    ],
    "correctAnswer": "b",
    "explanation": "This statement directly supports the idea that lucky numbers are based on tradition rather than scientific fact.",
    "orderIndex": 2,
    "passageContext": "8. The Myth of Lucky Numbers"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "What source would be most useful in determining whether e-books have surpassed print books in popularity?",
    "options": [
      {
        "id": "a",
        "text": "A personal blog post about reading preferences"
      },
      {
        "id": "b",
        "text": "A study analyzing book sales trends over the last decade"
      },
      {
        "id": "c",
        "text": "A novel that features characters who use e-books"
      },
      {
        "id": "d",
        "text": "A newspaper article about the history of book publishing"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A study analyzing book sales trends would provide data on whether e-books have surpassed print books in popularity.",
    "orderIndex": 1,
    "passageContext": "9. The Rise of E-Books"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following is a counterclaim to the argument that e-books are more convenient?",
    "options": [
      {
        "id": "a",
        "text": "Many readers still prefer the feel of physical books."
      },
      {
        "id": "b",
        "text": "E-books can be downloaded instantly."
      },
      {
        "id": "c",
        "text": "E-books include built-in dictionaries."
      },
      {
        "id": "d",
        "text": "E-books allow readers to carry multiple books at once."
      }
    ],
    "correctAnswer": "a",
    "explanation": "This statement presents a reason why some people still prefer physical books, countering the argument that e-books are more convenient. * 1 cup butter, softened * 1 cup brown sugar * ½ cup granulated sugar * 2 eggs * 1 teaspoon vanilla extract * 2 ½ cups all-purpose flour * 1 teaspoon baking soda * ½ teaspoon salt * 2 cups chocolate chips",
    "orderIndex": 2,
    "passageContext": "9. The Rise of E-Books"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements is true?",
    "options": [
      {
        "id": "a",
        "text": "The chocolate chips are mixed into the dough after adding the eggs."
      },
      {
        "id": "b",
        "text": "The flour, baking soda, and salt should be combined with the eggs before mixing."
      },
      {
        "id": "c",
        "text": "The cookies should be transferred directly from the oven to a plate."
      },
      {
        "id": "d",
        "text": "The butter must be melted before adding it to the dough."
      }
    ],
    "correctAnswer": "a",
    "explanation": "According to the instructions, the chocolate chips are folded into the dough after the wet and dry ingredients have been mixed together.",
    "orderIndex": 1,
    "passageContext": "8. Let cookies cool on the baking sheet for 5 minutes before transferring to a wire rack to cool completely."
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following conclusions can be drawn from the passage?",
    "options": [
      {
        "id": "a",
        "text": "This recipe is likely to be a family tradition."
      },
      {
        "id": "b",
        "text": "These cookies should be stored in the refrigerator after baking."
      },
      {
        "id": "c",
        "text": "The cookies from this recipe would be ideal for a gluten-free diet."
      },
      {
        "id": "d",
        "text": "The recipe requires an electric mixer for combining the ingredients."
      }
    ],
    "correctAnswer": "a",
    "explanation": "The recipe is named “Grandma May’s,” which suggests that it may have been passed down through generations, making it a likely family tradition.",
    "orderIndex": 2,
    "passageContext": "8. Let cookies cool on the baking sheet for 5 minutes before transferring to a wire rack to cool completely."
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following statements about the passage is true?",
    "options": [
      {
        "id": "a",
        "text": "The cookies should be placed on a wire rack after cooling for 5 minutes."
      },
      {
        "id": "b",
        "text": "The cookies must be baked at 350°F for 10 to 12 minutes."
      },
      {
        "id": "c",
        "text": "The recipe does not require sugar to be creamed with butter."
      },
      {
        "id": "d",
        "text": "Baking soda and flour should be added at the same time as the eggs."
      },
      {
        "id": "a",
        "text": "Preface"
      },
      {
        "id": "b",
        "text": "Index"
      },
      {
        "id": "c",
        "text": "Table of Contents"
      },
      {
        "id": "d",
        "text": "Glossary"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The index, found at the back of the book, lists topics and keywords along with their corresponding page numbers, helping the student locate specific information efficiently. * Interior and exterior window washing * Screen and track cleaning included * Fully licensed and insured * Serving the greater Chicago area",
    "orderIndex": 3,
    "passageContext": "8. Let cookies cool on the baking sheet for 5 minutes before transferring to a wire rack to cool completely."
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "For which of the following situations would this advertisement be most useful?",
    "options": [
      {
        "id": "a",
        "text": "A homeowner in Dallas needs their gutters cleaned"
      },
      {
        "id": "b",
        "text": "A corporate skyscraper in New York needs a window cleaning service"
      },
      {
        "id": "c",
        "text": "A small café in Chicago wants its windows cleaned inside and out"
      },
      {
        "id": "d",
        "text": "A homeowner in Los Angeles wants to install new windows"
      },
      {
        "id": "a",
        "text": "Footnotes"
      },
      {
        "id": "b",
        "text": "Glossary"
      },
      {
        "id": "c",
        "text": "Index"
      },
      {
        "id": "d",
        "text": "Table of Contents"
      },
      {
        "id": "a",
        "text": "A New York resident needs their car’s air conditioning fixed"
      },
      {
        "id": "b",
        "text": "A Los Angeles driver needs an oil change"
      },
      {
        "id": "c",
        "text": "A business wants to purchase a fleet of new vehicles"
      },
      {
        "id": "d",
        "text": "A tourist in Florida needs a rental car for the week"
      },
      {
        "id": "a",
        "text": "Login → Transfers → Recent Transactions"
      },
      {
        "id": "b",
        "text": "Login → Account Overview → Recent Transactions → Transfers"
      },
      {
        "id": "c",
        "text": "Login → Support → Account Overview → Transfers"
      },
      {
        "id": "d",
        "text": "Login → Account Settings → Recent Transactions → Logout"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The correct sequence allows the user to check their balance under \"Account Overview,\" view recent transactions, and then proceed to transfer funds.",
    "orderIndex": 13,
    "passageContext": "12. Eagle Eye Window Cleaning"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sources would provide the most reliable information about the economic impact of a new shopping mall in a city?",
    "options": [
      {
        "id": "a",
        "text": "A flyer advertising the grand opening of the mall"
      },
      {
        "id": "b",
        "text": "A social media post by a local business owner"
      },
      {
        "id": "c",
        "text": "A city government report on projected tax revenue and job creation"
      },
      {
        "id": "d",
        "text": "An online review from a mall visitor"
      },
      {
        "id": "a",
        "text": "Open Settings → Select \"Traffic Alerts\" → Restart GPS"
      },
      {
        "id": "b",
        "text": "Open the Navigation App → Choose \"Current Route\" → Tap \"Alternate Routes\""
      },
      {
        "id": "c",
        "text": "End the trip → Re-enter the destination → Select the shortest route"
      },
      {
        "id": "d",
        "text": "Turn off the GPS → Restart the phone → Open the navigation app"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The correct steps ensure the driver finds an alternate route without restarting their navigation session.",
    "orderIndex": 18,
    "passageContext": "17. Identifying a Reliable Source of Information"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sources would be most reliable for determining if a hurricane is approaching a coastal city?",
    "options": [
      {
        "id": "a",
        "text": "A personal blog post about past hurricanes in the area"
      },
      {
        "id": "b",
        "text": "A local TV news broadcast reporting live on the storm"
      },
      {
        "id": "c",
        "text": "A social media post from a resident sharing their concerns"
      },
      {
        "id": "d",
        "text": "A historical documentary about hurricanes in the region"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A local TV news broadcast provides up-to-date and accurate weather information, making it the most reliable source for tracking a hurricane.",
    "orderIndex": 19,
    "passageContext": "19. Finding Weather Information from Reliable Sources"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following best summarizes the warning label?",
    "options": [
      {
        "id": "a",
        "text": "This medication should be taken only if prescribed by a doctor."
      },
      {
        "id": "b",
        "text": "People with liver disease or a history of stomach ulcers should consult a doctor before taking this medication."
      },
      {
        "id": "c",
        "text": "This medication is only for people who have allergies to aspirin."
      },
      {
        "id": "d",
        "text": "Do not take more than one dose per day."
      }
    ],
    "correctAnswer": "b",
    "explanation": "The label specifically advises consulting a doctor before use if the person has a history of liver disease or stomach ulcers.",
    "orderIndex": 20,
    "passageContext": "20. Scenario 1: Reading a Medication Label"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following textbook sections contains definitions of important terms used in the book?",
    "options": [
      {
        "id": "a",
        "text": "Index"
      },
      {
        "id": "b",
        "text": "Glossary"
      },
      {
        "id": "c",
        "text": "Bibliography"
      },
      {
        "id": "d",
        "text": "Preface"
      }
    ],
    "correctAnswer": "b",
    "explanation": "A glossary provides definitions of key terms used in the textbook.",
    "orderIndex": 21,
    "passageContext": "20. Scenario 1: Reading a Medication Label"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following should the student do first?",
    "options": [
      {
        "id": "a",
        "text": "Enter student ID and password"
      },
      {
        "id": "b",
        "text": "Click \"Submit\""
      },
      {
        "id": "c",
        "text": "Go to the school website"
      },
      {
        "id": "d",
        "text": "Click \"Student Login\""
      }
    ],
    "correctAnswer": "c",
    "explanation": "The first step is to visit the school website before proceeding with the login process.",
    "orderIndex": 22,
    "passageContext": "4. Click \"Submit\" to access your account."
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following sources would be the most reliable for determining the current unemployment rate in the United States?",
    "options": [
      {
        "id": "a",
        "text": "A blog post by an independent economist"
      },
      {
        "id": "b",
        "text": "A government report from the U.S. Bureau of Labor Statistics"
      },
      {
        "id": "c",
        "text": "A social media post about job layoffs"
      },
      {
        "id": "d",
        "text": "A news article discussing job market trends"
      },
      {
        "id": "a",
        "text": "To entertain readers with interesting stories"
      },
      {
        "id": "b",
        "text": "To explain how pollution affects the environment"
      },
      {
        "id": "c",
        "text": "To persuade readers to support stricter environmental regulations"
      },
      {
        "id": "d",
        "text": "To inform readers about past environmental policies"
      }
    ],
    "correctAnswer": "c",
    "explanation": "Editorials aim to persuade readers to adopt a particular viewpoint.",
    "orderIndex": 23,
    "passageContext": "23. Identifying a Reliable Source"
  },
  {
    "topicId": "ati-teas-7-reading-practice-3",
    "topicName": "Ati Teas 7 Reading Practice 3",
    "category": "reading",
    "difficulty": "medium",
    "questionText": "Which of the following words best defines \"dilapidated\" in the sentence above?",
    "options": [
      {
        "id": "a",
        "text": "Renovated"
      },
      {
        "id": "b",
        "text": "Dangerous"
      },
      {
        "id": "c",
        "text": "Run-down"
      },
      {
        "id": "d",
        "text": "Modern"
      },
      {
        "id": "a",
        "text": "To entertain readers with a story about plastic use"
      },
      {
        "id": "b",
        "text": "To inform readers about the problem of plastic waste and alternatives"
      },
      {
        "id": "c",
        "text": "To analyze how plastic is made"
      },
      {
        "id": "d",
        "text": "To recommend buying more plastic products"
      }
    ],
    "correctAnswer": "b",
    "explanation": "The passage provides information about plastic waste and alternative solutions.",
    "orderIndex": 24,
    "passageContext": "25. Determining Word Meaning from Context"
  }
];

async function upload3() {
  try {
    console.log('Starting to upload ati-teas-7-reading-practice-3 questions...');
    await db.insert(questions).values(atiteas7readingpractice3Questions);
    console.log(`Successfully uploaded ${atiteas7readingpractice3Questions.length} questions to ati-teas-7-reading-practice-3`);
    await pool.end();
  } catch (error) {
    console.error('Error uploading ati-teas-7-reading-practice-3 questions:', error);
    await pool.end();
  }
}

upload3();