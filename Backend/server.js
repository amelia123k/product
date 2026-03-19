//const express =require('express')
import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Product from "./models/product.model.js";

dotenv.config();

const app = express();
app.use(express.json());

app.post("/products", async (req, res) => {
  const product = req.body;
  if (!product?.name || product?.price == null || !product?.image) {
    return res
      .status(400)
      .json({ success: false, message: "please provide all fields" });
  }

  const newProduct = new Product(product);

  try {
    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: "server error" });
  }
});

app.listen(5000, () => {
  connectDB();
  console.log("server started at http://localhost:5000 ");
});
