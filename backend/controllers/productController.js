// Simple in-memory product controller for demo and testing purposes
let products = [
  { id: 1, name: "Example Product", price: 9.99 },
];

export const listProducts = (req, res) => {
  res.json(products);
};

export const getProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
};

export const createProduct = (req, res) => {
  const { name, price } = req.body;
  if (!name || price == null) return res.status(400).json({ error: "name and price are required" });
  const id = products.length ? products[products.length - 1].id + 1 : 1;
  const product = { id, name, price };
  products.push(product);
  res.status(201).json(product);
};

export const updateProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  const { name, price } = req.body;
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  res.json(product);
};

export const deleteProduct = (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });
  const deleted = products.splice(index, 1)[0];
  res.json(deleted);
};
