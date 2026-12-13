import express from "express";

const app = express();

const PORT = 3000;

/*

// Middleware Execution Order 
app.use((req, res, next) => {
  console.log('Start')

  // Event Listener
  res.on("finish", () => {
    console.log("End")
  })
  next()
})

app.get('/', (req, res) => {
  console.log("Middle")
  res.send('Hello, Express');
});

*/

// Types of Middle
// Application Level Middleware Example
app.use((req, res, next) => {
  console.log('A New Request received at '+Date.now())
  next()
})

// Route Level Middlware Example
app.use('/welcome', (req, res, next) => {
  const date = new Date()
  const formatedDate = date.toISOString().split('T')[0]
  console.log('Request received on:', formatedDate)
  next()
})

// Built in Middleware Example: 
app.use(express.json())

app.get('/welcome', (req, res) => {
  res.send('Welcome to Express App')
})


app.get('/', (req, res) => {
  res.send('Hello, Express');
});

// Error Handling Middleware

app.get('/error', () => {
  throw new Error("This is test error")
})

app.use((err, req, res, next) => {
  console.error(err.message)
  res.send('Internal Server Error')
})


app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
