const express = require("express");
const fs = require("fs");

const app = express();

// Home route
app.get("/", (req, res) => {
  fs.readFile("./pages/home.html", "utf8", (err, data) => {
    if (err) {
      res.status(500).send("Error loading page");
    } else {
      res.send(data);
    }
  });
});

// About route
app.get("/about", (req, res) => {
  fs.readFile("./pages/about.html", "utf8", (err, data) => {
    if (err) {
      res.status(500).send("Error loading page");
    } else {
      res.send(data);
    }
  });
});

// Contact route
app.get("/contact", (req, res) => {
  fs.readFile("./pages/contact.html", "utf8", (err, data) => {
    if (err) {
      res.status(500).send("Error loading page");
    } else {
      res.send(data);
    }
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
