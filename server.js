const express = require("express");
const app = express();
const port = 3000;

// Alle bestanden in je projectmap beschikbaar maken
app.use(express.static('public'));

app.listen(port, () => {
  console.log(`Server draait op http://localhost:${port}`);
});