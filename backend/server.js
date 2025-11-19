const express = require("express");
const { Client } = require("pg");
const app = express();

const client = new Client({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: "user",
  password: "password",
  database: "app_db"
});

client.connect()
  .then(() => console.log("Підключено до PostgreSQL"))
  .catch(err => console.error("Помилка підключення:", err));

app.get("/", (req, res) => {
  res.send("Backend працює!");
});

app.listen(5000, () => {
  console.log("Backend запущено на порту 5000");
});
