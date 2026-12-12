const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const express = require("express");
const cors = require("cors");
const db = require("./models");

const app = express();
const corsOptions = {
  origin: "http://localhost:8081",
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Travel Equipment app." });
});

const PORT = process.env.PORT || 8080;

async function start() {
  try {
    await db.sequelize.authenticate();
    console.log("Connected to PostgreSQL.");
    await db.sequelize.sync();
    console.log("All database tables are ready.");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}.`);
    });
  } catch (error) {
    console.error("Failed to connect to PostgreSQL:", error.message);
    process.exit(1);
  }
}

start();
