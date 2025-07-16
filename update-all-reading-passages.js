import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Define passages for each reading practice
const readingPractices = {
  'ati-teas-7-reading-practice-2': [
    {
      passageId: 'passage-1',
      passageText: `Job Listing - Bookstore Clerk
Position: Bookstore Clerk
Salary: $14 to $17 per hour
Job Type: Part-time or Full-time
Shift and Schedule: Weekdays and Weekends
About Us: The Page Turner Bookstore is a locally owned bookshop dedicated to providing a welcoming space for book lovers. We specialize in fiction, non-fiction, and rare finds. Our team is passionate about connecting customers with books they'll love.
Qualifications: Prior retail or customer service experience is preferred but not required. Applicants must have strong communication and time management skills and be willing to work weekends. A passion for books is a plus.`,
      questionRange: [1, 1] // Question 1
    },
    {
      passageId: 'passage-2',
      passageText: `Poem - An Evening Walk
The sky is blushing pink as night draws near,
Soft whispers of the wind are all I hear.
The leaves perform a waltz upon the ground,
Their rustling laughter is a soothing sound.
The river hums a gentle lullaby,
As sleepy stars peek out into the sky.
With every step, my worries start to fade,
Wrapped in the magic of the dusk's cascade.`,
      questionRange: [2, 2] // Question 2
    },
    {
      passageId: 'passage-3',
      passageText: `Short Story - The Locked Attic
Maya had lived in the old house for three months before she noticed the attic door was always locked. She had asked the landlord about it, and he'd only shrugged, muttering about "storage" and "not worrying about it." But she did worry. She heard noises—soft shuffling, the occasional creak.
One stormy evening, Maya couldn't ignore it anymore. Gathering her courage, she tried the door. Locked. She found a bobby pin in her drawer and attempted to pick the lock. With a quiet click, the door swung open.
Inside, the attic was empty—except for an old rocking chair, slowly swaying even though there was no breeze.`,
      questionRange: [3, 3] // Question 3
    },
    {
      passageId: 'passage-4',
      passageText: `Informational Passage - Octopus Intelligence
Octopuses are fascinating creatures known for their intelligence. Unlike most invertebrates, octopuses have large brains relative to their body size. Their neurons are not only in their brain but also spread throughout their arms, allowing them to perform complex tasks.
Octopuses are capable of problem-solving, escaping enclosures, and even using tools. Some have been observed carrying coconut shells to use as shelter. These remarkable abilities make them one of the most intelligent creatures in the animal kingdom.`,
      questionRange: [4, 4] // Question 4
    },
    {
      passageId: 'passage-5',
      passageText: `Persuasive Passage - The Benefits of Reading Before Bed
Reading before bed is one of the best ways to unwind after a long day. Studies show that engaging with a book can lower stress levels, improve sleep quality, and strengthen cognitive function. Unlike watching TV or using a phone, which emits blue light that disrupts sleep, reading a physical book helps the brain relax.
Additionally, reading before bed can boost creativity and expand vocabulary. Even just 15 minutes of reading each night can have long-term benefits for mental well-being.`,
      questionRange: [5, 5] // Question 5
    },
    {
      passageId: 'passage-6',
      passageText: `The Mysterious Footsteps
Leo had always prided himself on being a rational person. He didn't believe in ghosts, nor did he let his imagination get the best of him. But the old house he had inherited from his grandmother was testing that belief. Every night, at exactly 2:13 AM, he heard footsteps echoing from the attic. Slow, deliberate footsteps. The problem? The attic was empty—he had checked a dozen times.
Tonight, Leo was determined to solve the mystery. He set up a chair near the attic door, flashlight in hand. When the clock struck 2:13 AM, the footsteps began. His pulse quickened, but he forced himself to stay put. He turned on the flashlight and swung open the attic door.
There, perched on an old wooden beam, was the culprit—a raccoon, staring at him as if offended by the intrusion. Leo let out a relieved laugh. Maybe not every mystery had to be supernatural after all.`,
      questionRange: [6, 6] // Question 6
    },
    {
      passageId: 'passage-7',
      passageText: `The Science of Sugar in Baking
Sugar is a key ingredient in many baked goods, but its role goes beyond just adding sweetness. Sugar helps baked items retain moisture, improves texture, and even contributes to browning through caramelization. Some bakers try to reduce sugar in their recipes, but removing too much can change the structure of the final product.
There are alternatives for those who want to cut down on sugar, such as honey, maple syrup, and artificial sweeteners. However, these substitutes behave differently during baking. For example, honey contains more moisture than granulated sugar, which can make cookies spread more than expected. Meanwhile, artificial sweeteners do not caramelize the way sugar does, leading to paler pastries. Understanding these differences is crucial for successful sugar substitutions.`,
      questionRange: [7, 7] // Question 7
    }
  ],

  'ati-teas-7-reading-practice-3': [
    {
      passageId: 'passage-1',
      passageText: `Every autumn, millions of monarch butterflies embark on a spectacular journey spanning thousands of miles from North America to the forests of central Mexico. Scientists and nature enthusiasts alike marvel at this natural phenomenon, as no single butterfly completes the full migration cycle. Instead, the journey is carried out over multiple generations, with each new generation instinctively knowing the route to follow.
The monarchs rely on environmental cues such as temperature and daylight to navigate their path. Despite their delicate wings, these butterflies can travel up to 100 miles per day, demonstrating extraordinary endurance. Once they reach their overwintering grounds, they cluster together in the oyamel fir trees, creating a breathtaking sight of orange and black.`,
      questionRange: [1, 1] // Question 1
    },
    {
      passageId: 'passage-2',
      passageText: `Life Beneath the Ocean Floor
The ocean floor is often thought of as a barren wasteland, but recent discoveries have revealed thriving microbial communities living miles beneath the seabed. These microorganisms survive under extreme conditions, where high pressure, low temperatures, and scarce nutrients create a challenging environment.
Scientists have found that some of these microbes can remain in a dormant state for thousands of years, only becoming active when conditions are favorable. Their ability to survive in such harsh conditions provides insights into the adaptability of life and raises intriguing questions about the possibility of life on other planets.`,
      questionRange: [2, 2] // Question 2
    },
    {
      passageId: 'passage-3',
      passageText: `The Great Fire of London
In September 1666, a devastating fire swept through the city of London, destroying thousands of homes and buildings. The fire began in a small bakery on Pudding Lane and quickly spread due to strong winds and the wooden structures that dominated the cityscape. Over four days, the flames consumed much of London, leaving tens of thousands homeless.
Despite the destruction, the fire had some unexpected benefits. The flames helped eradicate the bubonic plague by eliminating the rats and fleas that carried the disease. Additionally, London was rebuilt with improved infrastructure, including wider streets and the use of brick and stone to prevent future disasters.`,
      questionRange: [3, 3] // Question 3
    },
    {
      passageId: 'passage-4',
      passageText: `A Day in the Amazon Rainforest
The Amazon Rainforest is one of the most diverse ecosystems on Earth, home to millions of plant and animal species. As dawn breaks, the jungle comes alive with the sounds of howler monkeys, toucans, and chirping insects. Towering trees create a dense canopy, allowing only specks of sunlight to reach the forest floor. Beneath the lush greenery, jaguars stealthily move through the underbrush, and vibrant poison dart frogs perch on leaves.
Despite its beauty, the Amazon is under threat. Deforestation for agriculture and logging continues to shrink this vital habitat, endangering countless species and contributing to climate change. Conservationists work tirelessly to protect this natural wonder, ensuring that future generations can marvel at its splendor.`,
      questionRange: [4, 4] // Question 4
    },
    {
      passageId: 'passage-5',
      passageText: `Letter from the Greenfield Preservation Committee
Many residents have expressed concern about the city council's decision to allow a new shopping complex to be built in the heart of Greenfield. While some argue that the complex will boost the local economy, others worry about the negative impact on small businesses and Greenfield's historic charm. The Greenfield Preservation Committee strongly opposes this project, stating that it will lead to increased traffic congestion, higher property taxes, and the destruction of local heritage sites. Although the city council has promised that the development will bring jobs and economic benefits, the committee argues that this claim ignores the long-term harm to the town's character and small businesses.`,
      questionRange: [5, 6] // Questions 5-6
    },
    {
      passageId: 'passage-6',
      passageText: `Editorial from the Riverdale Tribune
In recent weeks, the debate over the proposed Riverdale Dam project has intensified. Supporters claim that the dam will provide renewable energy and reduce reliance on fossil fuels. However, opponents argue that the project will have devastating effects on the local ecosystem. The Riverdale Environmental Coalition warns that the dam could disrupt fish migration, destroy wetlands, and displace wildlife. Proponents counter that advanced engineering will minimize these environmental risks, but history has shown that large-scale infrastructure projects often have unintended consequences.`,
      questionRange: [7, 8] // Questions 7-8
    }
  ],

  'ati-teas-7-reading-practice-4': [
    {
      passageId: 'passage-1',
      passageText: `When bringing a new kitten home, it's important to help them learn where to relieve themselves. Start by placing them in the litter box after meals and naps. If they wander elsewhere, gently place them back in the box. Never punish a kitten for accidents; instead, reward them with praise when they use the litter box correctly. Keeping the litter box clean and in a quiet, accessible location will help reinforce good habits.`,
      questionRange: [1, 1] // Question 1
    },
    {
      passageId: 'passage-2',
      passageText: `In today's digital world, internet access is essential for work, education, and communication. Unfortunately, many people cannot afford reliable internet at home. This is why cities should invest in free public Wi-Fi networks. Providing free Wi-Fi would ensure that students can complete their assignments, job seekers can apply for positions, and individuals can stay connected with essential services. Public Wi-Fi is a necessary step toward reducing the digital divide.`,
      questionRange: [2, 2] // Question 2
    },
    {
      passageId: 'passage-3',
      passageText: `A Strange Midnight Encounter
As Lily walked home late at night, she noticed a flickering street lamp ahead. She glanced around, realizing the streets were eerily empty. Suddenly, she heard footsteps behind her. She quickened her pace, her heartbeat matching the rhythm of her hurried steps. A cold gust of wind sent a shiver down her spine. Just as she turned a corner, she caught a glimpse of a shadow darting into an alley. Was it her imagination, or was someone following her?`,
      questionRange: [3, 3] // Question 3
    },
    {
      passageId: 'passage-4',
      passageText: `James leaned over his keyboard, his eyes scanning the lines of code. It was past midnight, and the coffee on his desk had gone cold. A soft chime alerted him to a message on his phone. "Almost there?" his friend had texted. He sighed and responded quickly, "Still debugging." Just then, his screen flickered, and an error he had never seen before appeared. He frowned. This wasn't normal. His fingers hesitated over the keyboard as an uneasy feeling settled in his chest.`,
      questionRange: [4, 4] // Question 4
    },
    {
      passageId: 'passage-5',
      passageText: `At the grand opening of the town's new bookstore, the owner surprised attendees with a unique tradition—every customer had to select a book at random and read the first page aloud. To add to the fun, the event featured a live jazz band, free coffee, and an art exhibit. Guests who participated received a voucher for a future purchase. By the end of the night, even the shyest attendees had taken part in the reading tradition, making the grand opening a memorable success.`,
      questionRange: [5, 5] // Question 5
    },
    {
      passageId: 'passage-6',
      passageText: `Marie Curie's Life Timeline
1867: Marie Curie is born in Warsaw, Poland.
1891: Curie moves to Paris to attend the Sorbonne and study physics and mathematics.
1898: Curie and her husband Pierre discover the radioactive elements polonium and radium.
1903: Curie and Pierre win the Nobel Prize in Physics for their research on radioactivity.
1911: Curie wins the Nobel Prize in Chemistry for her discovery of radium and polonium.
1914: Curie establishes the Radium Institute in Paris for medical research.
1916: Curie develops mobile X-ray units for battlefield use during World War I.`,
      questionRange: [6, 6] // Question 6
    }
  ]
};

async function updateAllReadingPassages() {
  const client = await pool.connect();
  
  try {
    for (const [topicId, passages] of Object.entries(readingPractices)) {
      console.log(`\n=== Updating ${topicId} ===`);
      
      // Get all questions for this topic
      const questionsResult = await client.query(`
        SELECT id, question_text, order_index 
        FROM questions 
        WHERE topic_id = $1 
        ORDER BY order_index, id
      `, [topicId]);
      
      const questions = questionsResult.rows;
      console.log(`Found ${questions.length} questions for ${topicId}`);
      
      // Update questions with passage information
      for (const passage of passages) {
        const [startIndex, endIndex] = passage.questionRange;
        const startQuestionIndex = startIndex - 1; // Convert to 0-based index
        const endQuestionIndex = endIndex - 1;
        
        for (let i = startQuestionIndex; i <= endQuestionIndex; i++) {
          if (questions[i]) {
            await client.query(`
              UPDATE questions 
              SET passage_text = $1, passage_id = $2 
              WHERE id = $3
            `, [passage.passageText, passage.passageId, questions[i].id]);
            
            console.log(`Updated question ${questions[i].id} with passage ${passage.passageId}`);
          }
        }
      }
      
      console.log(`Successfully updated ${topicId}`);
    }
    
    console.log('\n=== All reading practices updated successfully ===');
    
  } catch (error) {
    console.error('Error updating reading passages:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

updateAllReadingPassages();