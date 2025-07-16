import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Define passages for remaining reading practices (5, 6, 7)
const readingPractices = {
  'ati-teas-7-reading-practice-5': [
    {
      passageId: 'passage-1',
      passageText: `Dear Uncle James,
I'm writing to you from Edinburgh, Scotland! Our history class is on an educational tour, and I just had to tell you about my visit to Edinburgh Castle. The castle is perched on an extinct volcano and has stood for centuries, overlooking the city with its grand stone walls. As we walked through, we saw the Scottish Crown Jewels and even visited the room where Mary, Queen of Scots, once lived.
The next morning, we explored the Royal Mile, a street filled with historic buildings, shops, and street performers. I bought a tartan scarf made of wool, and I was told that each Scottish clan has its own tartan pattern. I found one that matches our family name!
Before leaving, we hiked up Arthur's Seat, an ancient hill that offers the best view of the entire city. I attached a photo so you can see the amazing view for yourself.
See you soon!
—Emma`,
      questionRange: [1, 2] // Questions 1-2
    },
    {
      passageId: 'passage-2',
      passageText: `Dear Residents,
You may have heard about the plan to build a shopping complex along the banks of Greenway River. While this project has been promoted as an economic boost, it will significantly harm local wildlife. The river is home to a variety of fish and bird species that rely on a stable ecosystem. The destruction of green space to make way for concrete structures will reduce habitats and increase pollution levels in our community.
Some have argued that the development will bring new jobs, but we must ask ourselves: at what cost? Jobs come and go, but the environment, once damaged, is difficult to restore. We must work together to oppose this construction and preserve the natural beauty of the Greenway River.
Sincerely,
Maria Lopez
Chairperson, Greenway Conservation Group`,
      questionRange: [3, 4] // Questions 3-4
    },
    {
      passageId: 'passage-3',
      passageText: `Unlike many who see cars as the ultimate form of transportation, I believe that bicycles are superior. Bicycles are environmentally friendly, produce no pollution, and require no fuel. They also promote physical fitness, unlike cars, which encourage a sedentary lifestyle. Additionally, bicycles are more affordable than cars and eliminate the stress of finding parking in crowded cities.
With so many benefits, it's surprising that bicycles are not more widely embraced. The world would be a better place if people chose two wheels over four.`,
      questionRange: [5, 6] // Questions 5-6
    },
    {
      passageId: 'passage-4',
      passageText: `Excerpt from "The Global Science Review":
NASA's Artemis Program marks the next chapter in space exploration, aiming to establish a long-term human presence on the Moon. Scientists argue that such missions pave the way for technological breakthroughs and resource discovery. However, critics question whether space programs should receive significant funding when urgent issues like climate change and poverty persist on Earth.
A social media post: @spacefuture42 "Investing in space exploration is essential for the future of humanity. New technology, job creation, and scientific advancement all come from these missions!"`,
      questionRange: [7, 8] // Questions 7-8
    },
    {
      passageId: 'passage-5',
      passageText: `Are you constantly feeling drained and sluggish?
Try Vitality+, the revolutionary energy supplement designed by top dietitians and health experts.
* 85% of users report improved focus and stamina within one week of use.
* Packed with essential vitamins and natural extracts to support overall wellness.
* Available in five delicious flavors for a refreshing experience.
* Limited-time offer: Get 20% off your first purchase!
For more details, visit www.vitalityplus.com or call 800-555-ENERGY today!`,
      questionRange: [9, 9] // Question 9
    },
    {
      passageId: 'passage-6',
      passageText: `In 1945, with war still affecting millions, First Lady Bess Truman embarked on a humanitarian tour of post-war Europe. She visited hospitals, comforted war orphans, and met with leaders to discuss rebuilding efforts. Despite concerns for her safety, she insisted on touring devastated cities, speaking with civilians, and ensuring that aid reached those in need. Witnesses recall her compassion and determination, noting how she personally wrote letters to families of wounded soldiers.`,
      questionRange: [10, 10] // Question 10
    }
  ],

  'ati-teas-7-reading-practice-6': [
    {
      passageId: 'passage-1',
      passageText: `Mae Jemison, the first African American woman in space, was born in 1956 in Alabama and raised in Chicago. A bright student, she excelled in science and later attended Stanford University at just 16 years old. She earned a degree in chemical engineering before attending medical school at Cornell University.
After working as a physician and volunteering with the Peace Corps, Jemison pursued her lifelong dream of becoming an astronaut. In 1987, she was selected by NASA for the astronaut program. In 1992, she flew aboard the Space Shuttle Endeavour, making history.
After leaving NASA, Jemison founded a technology company and has worked to promote science education, especially for young girls and minorities. She continues to inspire future generations with her contributions to space exploration and education.`,
      questionRange: [1, 1] // Question 1
    },
    {
      passageId: 'passage-2',
      passageText: `The first bicycle-like invention, known as the "Draisine" or "running machine," was created in 1817 by German inventor Karl Drais. It had two wheels and was propelled by pushing off the ground with one's feet.
In the 1860s, the first pedal-powered bicycles emerged in France, known as "boneshakers" due to their rough ride on cobblestone streets. The 1870s brought the high-wheeled penny-farthing, which improved speed but was difficult to ride.
By the late 1800s, the modern "safety bicycle" with equal-sized wheels and a chain drive system was introduced, making bicycles more accessible and practical. Innovations such as rubber tires, gears, and lightweight frames have continued to shape cycling into what it is today.`,
      questionRange: [2, 2] // Question 2
    },
    {
      passageId: 'passage-3',
      passageText: `Chocolate has been enjoyed for thousands of years, originating with the ancient Maya and Aztecs of Central America. They made a bitter, spiced drink from cacao beans, which they believed had energizing and even sacred properties.
When Spanish explorers arrived in the 16th century, they brought cacao back to Europe, where sugar and milk were added, transforming it into the sweet treat we know today.
By the 19th century, new production methods allowed for solid chocolate bars, and brands like Cadbury and Hershey emerged. Today, chocolate is one of the world's most beloved confections, enjoyed in countless forms worldwide.`,
      questionRange: [3, 3] // Question 3
    },
    {
      passageId: 'passage-4',
      passageText: `Since the mid-20th century, plastic production has surged, with over 9 billion metric tons created globally. Although plastic is lightweight, durable, and versatile, its longevity also presents significant environmental challenges. A large portion of plastic waste ends up in landfills or the ocean, where it contributes to pollution and harms marine life. Single-use plastics, such as straws, grocery bags, and food packaging, are particularly problematic because they are difficult to recycle efficiently. Despite efforts to curb plastic waste, millions of tons of plastic enter ecosystems each year, raising concerns about its long-term impact on human health and biodiversity.`,
      questionRange: [4, 5] // Questions 4-5
    },
    {
      passageId: 'passage-5',
      passageText: `In 1960, a remote island research station in Antarctica was overrun by an unexpected force—penguins. Scientists at the station had set up an experiment to observe penguin migration patterns, but when food waste was accidentally left outside, hundreds of curious penguins began invading the camp. The situation escalated as the birds blocked doorways, nested inside the laboratory, and even managed to trigger some of the research equipment. Despite efforts to deter them, the penguins remained persistent, and the research team was forced to temporarily abandon the station. The event, later dubbed the "Great Penguin Rebellion," remains one of the most bizarre interactions between humans and wildlife in modern history.`,
      questionRange: [6, 7] // Questions 6-7
    },
    {
      passageId: 'passage-6',
      passageText: `Hidden deep within a Swedish forest, an ancient spruce tree named Old Tjikko has been standing for approximately 9,500 years. Though the visible portion of the tree is much younger, the tree itself has survived for millennia through a process called clonal growth, where new shoots replace old ones from the same root system. This remarkable ability allows Old Tjikko to withstand harsh climates and continue thriving despite changes in the environment. Researchers believe that trees like Old Tjikko provide valuable insights into climate history and forest longevity.`,
      questionRange: [8, 9] // Questions 8-9
    },
    {
      passageId: 'passage-7',
      passageText: `The new psychological thriller Vanished Without a Trace follows detective Emma Ross as she investigates the sudden disappearance of an entire family from their home. As she uncovers hidden clues, she begins to suspect that nothing is as it seems. The director, Daniel Carter, masterfully builds suspense through eerie cinematography, shadowy lighting, and an unpredictable storyline. With its gripping performances and shocking plot twists, Vanished Without a Trace keeps audiences on the edge of their seats until the very last scene.`,
      questionRange: [10, 11] // Questions 10-11
    }
  ],

  'ati-teas-7-reading-practice-7': [
    {
      passageId: 'passage-1',
      passageText: `In the early 20th century, women in the United States fought tirelessly for the right to vote. The suffrage movement had gained momentum in the 1800s, with advocates like Susan B. Anthony and Elizabeth Cady Stanton leading protests and campaigns. By the early 1900s, organizations like the National Woman's Party pushed for a constitutional amendment guaranteeing women's voting rights.
Many suffragists faced arrest for protesting, including the famous Silent Sentinels who picketed the White House. Despite opposition, public support grew, and in 1920, the 19th Amendment was ratified, granting women the right to vote. The movement marked a significant step toward gender equality, though challenges remained for many women of color in accessing voting rights.`,
      questionRange: [1, 1] // Question 1
    },
    {
      passageId: 'passage-2',
      passageText: `Chameleons are known for their ability to change color, but the process is more complex than simply blending into their surroundings. Scientists have discovered that chameleons change color by altering the arrangement of specialized skin cells called iridophores. These cells contain nanocrystals that reflect light, allowing chameleons to shift between colors like green, yellow, and red.
Interestingly, chameleons don't always change color for camouflage. They also use it to regulate body temperature and communicate with other chameleons. A darker color absorbs more heat, helping a chameleon warm up in cooler conditions, while brighter colors can signal aggression or dominance in social interactions.`,
      questionRange: [2, 2] // Question 2
    },
    {
      passageId: 'passage-3',
      passageText: `Ingredients:
* 3 ripe avocados
* 1 small onion, diced
* 1 tomato, diced
* 1 clove garlic, minced
* Juice of 1 lime
* Salt to taste
Instructions:
1. Cut the avocados in half, remove the pit, and scoop the flesh into a bowl.
2. Mash the avocados with a fork until smooth.
3. Stir in the onion, tomato, garlic, and lime juice.
4. Season with salt to taste.
5. Serve immediately with tortilla chips or as a topping for tacos.`,
      questionRange: [3, 3] // Question 3
    },
    {
      passageId: 'passage-4',
      passageText: `Bees play a crucial role in ecosystems as pollinators. As they move from flower to flower collecting nectar, they transfer pollen, which helps plants reproduce. This process is essential for the growth of fruits, vegetables, and many other crops. Without bees, food production would decline significantly.
However, bee populations are declining due to habitat loss, pesticides, and climate change. Conservation efforts, such as planting wildflowers and reducing pesticide use, are important to support bee populations. Protecting bees ensures the stability of ecosystems and food supplies.`,
      questionRange: [4, 4] // Question 4
    },
    {
      passageId: 'passage-5',
      passageText: `Penguins are flightless birds uniquely adapted to life in Antarctica. Their thick feathers provide insulation against freezing temperatures, and their streamlined bodies allow them to swim efficiently. Unlike most birds, penguins spend much of their lives in the ocean, hunting for fish, squid, and krill.
Penguins are social animals that live in large colonies. They work together to keep warm, huddle during blizzards, and take turns standing at the edges of groups to protect each other from the cold. Scientists study penguin populations to monitor the health of Antarctic ecosystems, as changes in penguin numbers can indicate environmental shifts.`,
      questionRange: [5, 5] // Question 5
    }
  ]
};

async function updateRemainingReadingPassages() {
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
    
    console.log('\n=== All remaining reading practices updated successfully ===');
    
  } catch (error) {
    console.error('Error updating reading passages:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

updateRemainingReadingPassages();