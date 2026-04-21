const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

// Home page
app.get("/", (req, res) => {
  res.render("index");
});

// Convert API
app.get("/convert", (req, res) => {
  const { value, from, to } = req.query;

  let result;

  if (from === "m" && to === "km") result = value / 1000;
  else if (from === "km" && to === "m") result = value * 1000;
  else result = "Invalid";

  res.json({ result });
});

app.listen(3000, () => console.log("Server running"));