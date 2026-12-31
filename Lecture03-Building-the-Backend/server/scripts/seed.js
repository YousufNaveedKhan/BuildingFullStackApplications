// scripts/seed.js
// Fills the database with sample books. Run: npm run seed
// (It deletes the existing books first, so you always start from the same data.)

const mongoose = require("mongoose");
const config = require("../config");
const Book = require("../models/Book");

const books = [
  { title: "Ar-Raheeq Al-Makhtum", author: "Safi-ur-Rahman Mubarakpuri", genre: "Seerah", price: 1800, stock: 12 },
  { title: "Seerat-un-Nabi", author: "Shibli Nomani and Syed Sulaiman Nadvi", genre: "Seerah", price: 2200, stock: 8 },
  { title: "Tafheem-ul-Quran", author: "Abul A'la Maududi", genre: "Quran Studies", price: 1200, stock: 20 },
  { title: "Maariful Quran", author: "Mufti Muhammad Shafi", genre: "Quran Studies", price: 1100, stock: 0 },
  { title: "Riyad-us-Saliheen", author: "Imam Nawawi", genre: "Hadith", price: 2500, stock: 5 },
  { title: "Sahih al-Bukhari", author: "Imam Muhammad al-Bukhari", genre: "Hadith", price: 1900, stock: 7 },
  { title: "Bahishti Zewar", author: "Ashraf Ali Thanwi", genre: "Islamic Guidance", price: 1400, stock: 15 },
  { title: "Hayat-us-Sahabah", author: "Muhammad Yusuf Kandhlawi", genre: "Islamic History", price: 1350, stock: 9 },
  { title: "Zavia", author: "Ashfaq Ahmed", genre: "Urdu Literature", price: 1300, stock: 18 },
  { title: "Aangan", author: "Khadija Mastoor", genre: "Urdu Novel", price: 900, stock: 25 },
  { title: "Raja Gidh", author: "Bano Qudsia", genre: "Urdu Novel", price: 1000, stock: 30 },
  { title: "Peer-e-Kamil", author: "Umera Ahmed", genre: "Urdu Novel", price: 1250, stock: 11 },
  { title: "Alif", author: "Umera Ahmed", genre: "Urdu Novel", price: 2400, stock: 6 },
  { title: "Khuda Ki Basti", author: "Shaukat Siddiqui", genre: "Urdu Novel", price: 2000, stock: 22 },
  { title: "Shahab Nama", author: "Qudrat Ullah Shahab", genre: "Memoir", price: 950, stock: 14 },
];

async function seed() {
  await mongoose.connect(config.mongoUri);
  await Book.deleteMany({});
  const created = await Book.insertMany(books);
  console.log(`Seeded ${created.length} books`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.log("Seed failed:", error.message);
  process.exit(1);
});
