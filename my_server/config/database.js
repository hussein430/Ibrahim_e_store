require('dotenv').config();
const mongoose = require("mongoose");

const Database = async () => {
  const conn = await mongoose.connect(process.env.DB_URI);
  console.log(`database connect sucsess ${conn.connection.host}`);
};
module.exports = Database;
