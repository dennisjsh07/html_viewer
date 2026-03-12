const express = require("express");
const fs = require("fs");
const Handlebars = require("handlebars");

const app = express();
app.use(express.json());

const templateSource = fs.readFileSync("./oldTemplate.html", "utf8");
const template = Handlebars.compile(templateSource);

app.post("/render-template", (req, res) => {
  try {
    const html = template(req.body);
    res.send(html);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
