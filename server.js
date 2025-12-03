const express = require("express"), app = express();
app.use(require("cors")());
const animales = [
  { id: 1, nombre: "Canguro" }, 
  { id: 2, nombre: "Perro" },
  { id: 3, nombre: "Elefante" }, 
  { id: 4, nombre: "Conejo" }
];
app.get("/animales", (req, res) => res.json(animales));
app.listen(3000, () => console.log("API en http://localhost:3000"));
