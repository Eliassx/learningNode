const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const usernameDB = process.env.MONGODB_USERNAME;
const passwordDB = process.env.MONGODB_PASSWORD;

const url = `mongodb+srv://${usernameDB}:${passwordDB}@learningnodedb.c6wpu0m.mongodb.net/?appName=learningNodeDB`;

const connectToDatabase = async () => {
  try {
    await mongoose.connect(url);
    console.log("Conectado ao MongoDB!");
  } catch (error) {
    console.error("Erro ao conectar ao MongoDB:", error);
  }
};

module.exports = connectToDatabase;
