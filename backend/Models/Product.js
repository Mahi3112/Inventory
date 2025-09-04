import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  ProductName: {
    type: String,
    required: true,
  },
  ProductPrice: {
    type: Number,
    required: true,
  },

     ProductBarcode: {
        type: Number,
        required: true,
    },
  Quantity:{
     type: Number,
        required: true,
  }
});

const Product = mongoose.model("Product", productSchema);

export default Product;
