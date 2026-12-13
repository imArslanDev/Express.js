import express from "express";

const app = express();
const PORT = 3000;

// This will Serve Static files on Server 
// app.use(express.static('Public'))
// app.use(express.static('images'))

// How to expose this folder on virtual path
app.use('/public', express.static('Public')) // Now Public Folder content available on /public route
app.use('/images', express.static('images')) // Now images Folder content available on /images route


app.get("/", (req, res) => {
  res.send("Hello Express");
});

app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
