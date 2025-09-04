import { useEffect, useState } from "react";
import axios from "axios";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

export default function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory Dashboard</h1>
      <ProductForm fetchProducts={fetchProducts} />
      <ProductTable products={products} fetchProducts={fetchProducts} />
    </div>
  );
}
