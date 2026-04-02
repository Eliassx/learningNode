// const User = require("./person");
const server = require("./server/express");
const connectToDatabase = require("./src/database/connect");

connectToDatabase();
