import express from "express";
import Product from "../Models/Product.js";

const router = express.Router();

router.post("/insert", async (req, res) => {
  const { ProductName, ProductPrice, ProductBarcode,Quantity } = req.body;

  try {
    const pre = await Product.findOne({ ProductBarcode });

    if (pre) {
      return res.status(422).json("Product is already added.");
    } else {
      const addProduct = new Product({ ProductName, ProductPrice, ProductBarcode,Quantity });
      await addProduct.save();
      res.status(201).json(addProduct);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
});

router.get("/products", async (req, res) => {
  try {
    const getProducts = await Product.find({});
    res.status(200).json(getProducts);
  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const getProduct = await Product.findById(req.params.id);
    res.status(200).json(getProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
});

router.put("/update/:id", async (req, res) => {
  const { ProductName, ProductPrice, ProductBarcode, Quantity } = req.body;

  try {
    const updateProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { ProductName, ProductPrice, ProductBarcode, Quantity }, 
      { new: true }
    );
    res.status(200).json(updateProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
});


router.delete("/delete/:id", async (req, res) => {
  try {
    const deleteProduct = await Product.findByIdAndDelete(req.params.id);
    res.status(200).json(deleteProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
});

router.post("/buy/:id", async (req, res) => {
  const { quantity } = req.body; 
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json("Product not found");

    if (product.Quantity < quantity) return res.status(400).json("Not enough stock");

    product.Quantity -= quantity;
    await product.save();
    res.status(200).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
});


export default router;
