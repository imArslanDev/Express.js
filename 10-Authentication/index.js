// 1- Session Bases Authentication
/*
import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: "sample-secret",
    resave: true,
    saveUninitialized: false,
  }),
);

const users = [];

app.get("/", (req, res) => {
  res.send("Hello Express");
});

app.post("/register", (req, res) => {
  const { userName, password } = req.body;
  users.push({ userName, password });
  res.send("User registered");
});

app.post("/login", (req, res) => {
  const { userName, password } = req.body;
  const user = users.find((user) => user.userName === userName);
  if (!user || password !== user.password) {
    return res.send("Not Authorized");
  }
  req.session.user = user;
  res.send("User Logged in");
});

app.get("/dashboard", (req, res) => {
  if (!req.session.user) {
    return res.send();
  }
  res.send(`Welcome, ${req.session.user.userName}`)
});


app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
*/

// 2- JWT - Based Authentication
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
const PORT = 3000;

app.use(express.json());

const users = [];

app.get("/", (req, res) => {
  res.send("Hello Express");
});

app.post("/register", async (req, res) => {
  const { userName, password } = req.body;
  // const hashedPassword = await bcrypt.hash(password, No Of Rounds)
  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({
    userName,
    password: hashedPassword,
  });
  res.send("User registered");
});

app.post("/login", async (req, res) => {
  const { userName, password } = req.body;
  const user = users.find((user) => user.userName === userName);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.send("Not Authorized");
  }
  // Here we want to pass 2 parameters in jwt.sign()
  // 1- Data that we want to sign
  // 2- Seceret Key
  const token = jwt.sign({ userName }, "ComplexTextas#Secret");
  res.json({ token });
});

app.get("/dashboard", (req, res) => {
  try {
    const token = req.header("Authorization");
    const decodedToken = jwt.verify(token, "ComplexTextas#Secret");
    if (decodedToken.userName) {
      res.send(`Welcome ${decodedToken.userName}`);
    } else {
      res.send("Access Denied");
    }
  } catch (error) {
     res.send("Access Denied");
  }
});

app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
