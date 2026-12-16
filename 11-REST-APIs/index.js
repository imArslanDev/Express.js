import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Express");
});

// GET All Products
app.get("/api/products", (req, res) => {
  const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mobile", price: 500 },
    { id: 3, name: "Table", price: 300 },
  ];

  // Whenever we create REST API so we have to send respons using JSON method
  res.status(200).json({ products });
});

// GET a Single Product
app.get("/api/products/:id", (req, res) => {
  const id = req.params.id;

  const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mobile", price: 500 },
    { id: 3, name: "Table", price: 300 },
  ];

  const product = products.find((prd) => prd.id === Number(id));
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.status(200).json(product);
});

// Create a new Products
app.post('/api/products', (req, res) => {
  const newProuct = req.body
  newProuct.id = Date.now()
  res.status(201).json(newProuct)
})

app.listen(PORT, () => {
  console.log(`App is listening on PORT:${PORT}`);
});
