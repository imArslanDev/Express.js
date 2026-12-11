import express from "express";
import router from "./route.js";

const app = express();

const PORT = 3000;

app.use("/user", router);

// Dynamic Route
// app.get('/user/:username', userNameController )

// Handle Query String
// app.get('/search', searchController)

app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
