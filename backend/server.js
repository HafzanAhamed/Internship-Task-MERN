const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// In-memory storage
let componentsData = {
  header: { title: "Welcome to Dashboard", image: "" },
  navbar: {
    links: [
      { label: "Home", url: "/" },
      { label: "About", url: "/about" },
      { label: "Contact", url: "/contact" },
    ],
  },
  footer: { email: "example@mail.com", phone: "1234567890", address: "123 Street, City" },
};

// GET endpoint
app.get("/api/components", (req, res) => {
  res.json(componentsData);
});

// POST endpoint
app.post("/api/components", (req, res) => {
  const { header, navbar, footer } = req.body;
  if (header) componentsData.header = header;
  if (navbar) componentsData.navbar = navbar;
  if (footer) componentsData.footer = footer;
  res.json({ message: "Components updated successfully", componentsData });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
