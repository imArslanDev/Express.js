import express from "express";

const app = express();
const PORT = 3000;

// Set EJS as the View Engine
app.set('view engine', 'ejs')

app.get("/", (req, res) => {
  const userName = 'Mir Hadi'
  res.render('index', {userName})
});




app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
