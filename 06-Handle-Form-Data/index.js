import express from "express";
import multer from "multer";
import storageConfig from "./config/multer.js";

const app = express();
const PORT = 3000;
const upload = multer({
  storage: storageConfig,
  limits: {
    fileSize: 1024000, // Now Uploaded Image will not greater then 1MB
  },
});

// This Middleware will Parse the url-encoded form data
app.use(express.urlencoded({ extended: true }));

// This Middleware use to parse form-data
// app.use(upload.array())
app.use(upload.single("image"));

// Note: Study about the diffrence and use cases of form-body also know Multi part form data, url-encoded form data

app.get("/", (req, res) => {
  res.send("Hello Express");
});

app.post("/form", (req, res) => {
  console.log(req.body);
  console.log(req.file);
  res.send("Form Recieved");
});

app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});