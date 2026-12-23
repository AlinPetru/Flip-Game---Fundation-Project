const pool = require("./db");

const cards = [
  {
    name: "Apple",
    image_url: "images/apple.png",
    pair_key: "apple",
  },
  {
    name: "Banana",
    image_url: "images/banana.png",
    pair_key: "banana",
  },
  {
    name: "Strawberry",
    image_url: "images/strawberry.png",
    pair_key: "strawberry",
  },
  {
    name: "Lemon",
    image_url: "images/lemon.png",
    pair_key: "lemon",
  },
  {
    name: "Grapes",
    image_url: "images/grapes.png",
    pair_key: "grapes",
  },
  {
    name: "Orange",
    image_url: "images/orange.png",
    pair_key: "orange",
  },
];

async function seedDatabase() {
  try {
    for (const card of cards) {
      await pool.query(
        `INSERT INTO cards (name, image_url, pair_key)
         SELECT $1, $2, $3
         WHERE NOT EXISTS (
           SELECT 1 FROM cards WHERE pair_key = $3::varchar
         )`,
        [card.name, card.image_url, card.pair_key],
      );
    }

    console.log("Card data seeded successfully!");
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedDatabase();
