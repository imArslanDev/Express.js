import express from "express";
import dotenv from "dotenv";
 
import Person from "./models/person.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Express");
});

// Creat User
// app.post("/person", async (req, res) => {
//   try {
//     const { name, age, email } = req.body;
//     const newPerson = new Person({ name, age, email });
//     await newPerson.save();
//     console.log(newPerson);
//     res.send("Person Added");
//   } catch (error) {
//     res.send(error.message);
//   }
// });

app.post("/person", async (req, res) => {
  try {
    const { name, age, email } = req.body;
    const newPerson = new Person({ name, age, email });
    await newPerson.save();
    return res.status(201).send("Person Added");
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).send("Email already exists");
    }
    return res.status(400).send(error.message);
  }
});

// Updating User Data in MongoDB
// app.put('/person', async (req, res) => {
//   const {_id} = req.body
//   const personData = await Person.findById(_id)
//   personData.name = "Mir Hadi",
//   personData.age = 30,
//   await personData.save()
//   res.send('Person Data Updated Successfully')
// })

// Another way to Update
app.put("/person", async (req, res) => {
  const { _id } = req.body;
  const personData = await Person.findByIdAndUpdate(_id, {
    age: 20,
    name: "Asif",
  });
  await personData.save();
  res.send("Person Data Updated Successfully");
});

// Deleting Data from MongoDB
app.delete("/person/:id", async (req, res) => {
  const { id } = req.params;
  await Person.findByIdAndDelete(id);
  res.send("User Deleted Successfully");
});


const PORT = process.env.PORT;
app.listen(PORT, async () => {
  await connectDB();
  await Person.syncIndexes();
  console.log(`App is listening on PORT:${PORT}`);
});
