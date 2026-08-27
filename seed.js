import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  { name: "Crunchy Peanut", price: 4500, image: "/crunchy-peanut.jpeg" },
  { name: "Sweet Peanut", price: 3000, image: "/sweet-peanut.jpeg" },
  { name: "Salted Peanut", price: 3500, image: "/salted-peanut.jpeg" },
];

async function seed() {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Products seeded successfully");
  process.exit();
}

seed();