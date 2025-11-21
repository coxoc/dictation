const Database = require('better-sqlite3');
const path = require('path');

const sentences = [
  // Beginner
  { id: 1, text: "I like apples.", level: 'beginner' },
  { id: 2, text: "She is my sister.", level: 'beginner' },
  { id: 3, text: "The cat is sleeping.", level: 'beginner' },
  { id: 4, text: "It is hot today.", level: 'beginner' },
  { id: 5, text: "Can you help me?", level: 'beginner' },
  { id: 16, text: "I have a pen.", level: 'beginner' },
  { id: 17, text: "This is a book.", level: 'beginner' },
  { id: 18, text: "He plays soccer.", level: 'beginner' },
  { id: 19, text: "She likes music.", level: 'beginner' },
  { id: 20, text: "We go to school.", level: 'beginner' },
  { id: 21, text: "They are happy.", level: 'beginner' },
  { id: 22, text: "My name is Tom.", level: 'beginner' },
  { id: 23, text: "Good morning.", level: 'beginner' },
  { id: 24, text: "Thank you very much.", level: 'beginner' },
  { id: 25, text: "See you later.", level: 'beginner' },
  { id: 26, text: "I am hungry.", level: 'beginner' },
  { id: 27, text: "It is cold.", level: 'beginner' },
  { id: 28, text: "Open the door.", level: 'beginner' },
  { id: 29, text: "Close the window.", level: 'beginner' },
  { id: 30, text: "I love you.", level: 'beginner' },
  { id: 31, text: "Do you have a dog?", level: 'beginner' },
  { id: 32, text: "Where is the station?", level: 'beginner' },
  { id: 33, text: "What is this?", level: 'beginner' },
  { id: 34, text: "Who are you?", level: 'beginner' },
  { id: 35, text: "How are you?", level: 'beginner' },
  
  // Intermediate
  { id: 6, text: "I would like to order a coffee, please.", level: 'intermediate' },
  { id: 7, text: "The quick brown fox jumps over the lazy dog.", level: 'intermediate' },
  { id: 8, text: "Could you tell me how to get to the station?", level: 'intermediate' },
  { id: 9, text: "I have been studying English for three years.", level: 'intermediate' },
  { id: 10, text: "What time does the movie start tonight?", level: 'intermediate' },
  { id: 36, text: "I usually wake up at seven o'clock.", level: 'intermediate' },
  { id: 37, text: "She is going to visit her grandmother next week.", level: 'intermediate' },
  { id: 38, text: "Have you ever been to Japan?", level: 'intermediate' },
  { id: 39, text: "I think it will rain tomorrow.", level: 'intermediate' },
  { id: 40, text: "He is interested in learning new languages.", level: 'intermediate' },
  { id: 41, text: "Could you please pass me the salt?", level: 'intermediate' },
  { id: 42, text: "I am looking forward to seeing you.", level: 'intermediate' },
  { id: 43, text: "It takes about an hour to get there by train.", level: 'intermediate' },
  { id: 44, text: "Why don't we go out for dinner tonight?", level: 'intermediate' },
  { id: 45, text: "I was watching TV when you called.", level: 'intermediate' },
  { id: 46, text: "She has a lot of friends in this city.", level: 'intermediate' },
  { id: 47, text: "Do you know how to use this machine?", level: 'intermediate' },
  { id: 48, text: "I forgot to bring my umbrella.", level: 'intermediate' },
  { id: 49, text: "He is the tallest boy in our class.", level: 'intermediate' },
  { id: 50, text: "I have to finish my homework before dinner.", level: 'intermediate' },
  { id: 51, text: "Would you like something to drink?", level: 'intermediate' },
  { id: 52, text: "This is the best movie I have ever seen.", level: 'intermediate' },
  { id: 53, text: "I am not sure if I can come to the party.", level: 'intermediate' },
  { id: 54, text: "Please turn off the lights when you leave.", level: 'intermediate' },
  { id: 55, text: "I used to play the piano when I was a child.", level: 'intermediate' },

  // Advanced
  { id: 11, text: "The economy is showing signs of recovery after the recession.", level: 'advanced' },
  { id: 12, text: "Sustainable development is crucial for the future of our planet.", level: 'advanced' },
  { id: 13, text: "Artificial intelligence is transforming industries at an unprecedented pace.", level: 'advanced' },
  { id: 14, text: "Despite the challenges, the team managed to complete the project on time.", level: 'advanced' },
  { id: 15, text: "Effective communication is the cornerstone of successful leadership.", level: 'advanced' },
  { id: 56, text: "The rapid advancement of technology has fundamentally changed how we interact.", level: 'advanced' },
  { id: 57, text: "Climate change poses a significant threat to global biodiversity and stability.", level: 'advanced' },
  { id: 58, text: "Understanding cultural nuances is essential for international business negotiations.", level: 'advanced' },
  { id: 59, text: "The government implemented new policies to stimulate economic growth.", level: 'advanced' },
  { id: 60, text: "Scientific research has provided evidence supporting the benefits of meditation.", level: 'advanced' },
  { id: 61, text: "Renewable energy sources are becoming increasingly competitive with fossil fuels.", level: 'advanced' },
  { id: 62, text: "The novel explores the complex relationship between memory and identity.", level: 'advanced' },
  { id: 63, text: "Globalization has created both opportunities and challenges for developing nations.", level: 'advanced' },
  { id: 64, text: "Critical thinking skills are indispensable in the age of information overload.", level: 'advanced' },
  { id: 65, text: "The architect designed a building that harmonizes with the surrounding landscape.", level: 'advanced' },
  { id: 66, text: "Recent studies suggest a strong correlation between sleep and cognitive function.", level: 'advanced' },
  { id: 67, text: "The conference addressed the urgent need for collaborative action on climate issues.", level: 'advanced' },
  { id: 68, text: "Innovation often arises from the intersection of diverse fields and disciplines.", level: 'advanced' },
  { id: 69, text: "The psychological impact of social media on adolescents is a growing concern.", level: 'advanced' },
  { id: 70, text: "History teaches us valuable lessons about the consequences of political decisions.", level: 'advanced' },
  { id: 71, text: "The intricate ecosystem of the rainforest supports a vast array of species.", level: 'advanced' },
  { id: 72, text: "Financial literacy is a key component of personal empowerment and stability.", level: 'advanced' },
  { id: 73, text: "The artist's work challenges conventional perceptions of beauty and form.", level: 'advanced' },
  { id: 74, text: "Diplomatic efforts are underway to resolve the conflict peacefully.", level: 'advanced' },
  { id: 75, text: "The widespread adoption of electric vehicles could significantly reduce emissions.", level: 'advanced' },
];

async function seed() {
  const dbPath = path.join(process.cwd(), 'dictation.db');
  const db = new Database(dbPath);

  // Create table
  db.exec(`
    CREATE TABLE IF NOT EXISTS sentences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      level TEXT NOT NULL
    )
  `);

  // Clear existing data
  db.exec('DELETE FROM sentences');
  db.exec("DELETE FROM sqlite_sequence WHERE name='sentences'");

  const insert = db.prepare('INSERT INTO sentences (text, level) VALUES (@text, @level)');
  const insertMany = db.transaction((sentences) => {
    for (const sentence of sentences) {
      insert.run(sentence);
    }
  });

  insertMany(sentences);
  console.log(`Seeded ${sentences.length} sentences.`);
}

seed().catch(console.error);
