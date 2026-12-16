import express from "express";
import cookieParser from "cookie-parser";


const app = express();
const PORT = 3000;
app.use(cookieParser())

// Note: Whenever we add cookies we also set expiry

app.get("/", (req, res) => {
  res.cookie('King', 'Arslan', {maxAge: 360000}) // 360000 Seconds = 6 Minutes 
  res.send("Hello Express");
});

app.get("/remove-cookies", (req, res) => {
  // Manualy Remove Cookies
  res.clearCookie('King')
  res.send('Cookie Cleared')
});

app.get("/fetch", (req, res) => {
  console.log(req.cookies)
  res.send("API Called");
});

app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
