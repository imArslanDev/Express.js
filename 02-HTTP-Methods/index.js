import express from "express";
import router from "./route.js";

const app = express();

const PORT = 3000;

app.use('/user', router);
app.use(express.json())

// This will not work and send you error
// app.post('/users', (req, res) => {
//   const {name, email} = req.body
//   res.json({
//     message: `User ${name} with email ${email} created successfully`
//   })
// })

// Solution: Use express.json() Middleware
// express.json() converting in JSON Format 
// Parsing in Object and adding in request body
// This is how we create POST route usinf that we send data from client side to server.
app.post('/users', express.json(), (req, res) => {
  const {name, email} = req.body
  res.json({
    message: `User ${name} with email ${email} created successfully`
  })
})

// PUT API
app.put('/users/:id', (req, res) => {
  const userId = req.params.id
  const {name, email} = req.body
  res.json({
    message: `User ${userId} updated to ${name}, ${email}`
  })
})

// DELETE API
app.delete('/users/:id', (req, res) => {
  const userId = req.params.id
  res.json({
    message: `User with ID ${userId} deleted successfully`
  })
})

// Multiple Parameters
app.get('/users/:name/:id', (req, res) => {
  const {name, id} = req.params
  res.json({
    id,
    name
  })
})

// Use of Regular Expression in Routes
// Suppose we have id paramter and it's length should be exactly 5
// digits for that we will use Regular Expression = RegEx
// app.get('/users/:name/:id([0-9]{5})', (req, res) => {
//   const {name, id} = req.params
//   res.json({
//     id,
//     name
//   })
// })
/*
Why This Error HappensInline regular expressions inside route parameter strings like :id([0-9]{5}) were an Express 4 (path-to-regexp v0.1–v6) syntax. Your project is running Express 5, which uses path-to-regexp v8 and removed support for inline regexes and regex operators inside route path strings (such as (...), ?, *, and + on parameters). When path-to-regexp v8 hits ( at index 16 in /users/:name/:id([0-9]{5}), it throws a PathError.  
*/

// Correct Way
app.get('/things/:name/:id', (req, res) => {
  const { name, id } = req.params;

  if (!/^\d{5}$/.test(id)) {
    return res.status(400).json({ error: 'id must be exactly 5 digits' });
  }

  res.json({ id, name });
});

// Catch All Invalid Routes
// app.get('*', (req, res) => {
//   res.send('Sorry this is an invalid URL.')
// })
// In Express 5 (path-to-regexp v8), an unnamed wildcard * is no longer allowed. Wildcard parameters must have a name using {*splat} (or {*path} / any parameter name you choose), throwing Missing parameter name at index 1: *.

// Fix: Use a named wildcard in Express 5 (for GET routes)
// app.get('/{*splat}', (req, res) => {
//   res.status(404).send('Sorry this is an invalid URL.');
// });

// Option 2: Use app.use(...) as a catch-all fallback (Recommended for any HTTP method)
app.use((req, res) => {
  res.status(404).send('Sorry this is an invalid URL.')
})

app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
