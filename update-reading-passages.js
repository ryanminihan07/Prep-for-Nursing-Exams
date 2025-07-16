import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Define passages with their corresponding questions
const passages = {
  'ati-teas-7-reading-practice-1': [
    {
      passageId: 'passage-1',
      passageText: `The Mystery of Loch Ness:
The Loch Ness Monster, often referred to as "Nessie," is one of the most famous cryptids in the world. Descriptions of a large, unidentified creature in Loch Ness date back centuries, with the first recorded sighting occurring in 565 AD. Interest in the creature surged in the 20th century after a famous photograph, known as the "Surgeon's Photo," was published in 1934. However, this photo was later revealed to be a hoax.

Despite the lack of scientific evidence, believers argue that unexplained sonar readings and eyewitness reports suggest the existence of a large aquatic animal in the loch. Skeptics, on the other hand, point out that the majority of sightings can be attributed to misidentified animals, floating debris, or optical illusions. Some researchers have conducted sonar scans and DNA studies of Loch Ness, concluding that the most likely explanation for sightings is the presence of large fish, such as eels.

Much like the Bermuda Triangle, the legend of Nessie has become deeply ingrained in popular culture. The tourist industry surrounding Loch Ness thrives on the mystery, attracting thousands of visitors each year. While no definitive proof of the creature's existence has been found, the legend of the Loch Ness Monster continues to captivate imaginations around the world.`,
      questionIds: [1, 2, 3, 4, 5] // First 5 questions relate to this passage
    },
    {
      passageId: 'passage-2',
      passageText: `Napoleon Bonaparte's journey to power was far from predictable. Born in 1769 on the island of Corsica, he was not of noble French descent but rather from a minor Italian family that had only recently become French subjects. Despite his modest background, Napoleon excelled at the military academy in France, demonstrating a keen intellect and an aptitude for strategy.

The French Revolution, which began in 1789, created an environment where talent could rise above birthright. Napoleon seized this opportunity, quickly climbing the ranks of the military. His success in campaigns against Austria and Italy earned him widespread recognition. In 1799, he took part in a coup that overthrew the existing government, and by 1804, he had declared himself Emperor of France.

Although Napoleon achieved great military victories, his ambition led him into conflicts that would ultimately contribute to his downfall. His invasion of Russia in 1812 proved disastrous, and by 1814, he was forced to abdicate and was exiled to the island of Elba. However, he made a dramatic return to power in 1815, ruling for a brief period known as the "Hundred Days" before his final defeat at the Battle of Waterloo. He was then exiled to the remote island of Saint Helena, where he spent the remainder of his life.

Despite his fall, Napoleon's impact on France and Europe was profound. He introduced legal reforms, including the Napoleonic Code, which influenced legal systems worldwide. His legacy as a military genius and a ruler continues to be studied and debated today.`,
      questionIds: [6, 7, 8] // Next 3 questions relate to this passage
    }
  ]
};

async function updateReadingPassages() {
  const client = await pool.connect();
  
  try {
    // Get all reading practice 1 questions
    const questionsResult = await client.query(`
      SELECT id, question_text, order_index 
      FROM questions 
      WHERE topic_id = 'ati-teas-7-reading-practice-1' 
      ORDER BY order_index, id
    `);
    
    const questions = questionsResult.rows;
    console.log(`Found ${questions.length} questions for reading practice 1`);
    
    // Update questions with passage information
    for (const passage of passages['ati-teas-7-reading-practice-1']) {
      const startIndex = passage.questionIds[0] - 1; // Convert to 0-based index
      const endIndex = startIndex + passage.questionIds.length;
      
      const relevantQuestions = questions.slice(startIndex, endIndex);
      
      for (const question of relevantQuestions) {
        await client.query(`
          UPDATE questions 
          SET passage_text = $1, passage_id = $2 
          WHERE id = $3
        `, [passage.passageText, passage.passageId, question.id]);
        
        console.log(`Updated question ${question.id} with passage ${passage.passageId}`);
      }
    }
    
    console.log('Successfully updated reading passages');
    
  } catch (error) {
    console.error('Error updating reading passages:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

updateReadingPassages();