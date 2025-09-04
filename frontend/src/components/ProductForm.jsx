import { useState, useEffect } from "react";
import axios from "axios";

export default function ProductDashboard() {
  const [product, setProduct] = useState({
    ProductName: "",
    ProductPrice: "",
    ProductBarcode: "",
    Quantity: ""
  });
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/insert", {
        ...product,
        ProductPrice: Number(product.ProductPrice),
        ProductBarcode: Number(product.ProductBarcode),
        Quantity: Number(product.Quantity),
      });
      setProduct({ ProductName: "", ProductPrice: "", ProductBarcode: "", Quantity: "" });
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Error adding product");
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>Product Dashboard</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "30px",
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}
      >
        <input
          name="ProductName"
          placeholder="Product Name"
          value={product.ProductName}
          onChange={handleChange}
          required
          style={{
            flex: "1 1 45%",
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
        <input
          name="ProductPrice"
          placeholder="Price"
          type="number"
          value={product.ProductPrice}
          onChange={handleChange}
          required
          style={{
            flex: "1 1 45%",
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
        <input
          name="ProductBarcode"
          placeholder="Barcode"
          type="number"
          value={product.ProductBarcode}
          onChange={handleChange}
          required
          style={{
            flex: "1 1 45%",
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
        <input
          name="Quantity"
          placeholder="Quantity"
          type="number"
          value={product.Quantity}
          onChange={handleChange}
          required
          style={{
            flex: "1 1 45%",
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
        <button
          type="submit"
          style={{
            flex: "1 1 100%",
            padding: "12px",
            backgroundColor: "#4CAF50",
            color: "white",
            fontWeight: "bold",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            transition: "background-color 0.3s"
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#45a049")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#4CAF50")}
        >
          Add Product
        </button>
      </form>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", borderRadius: "10px", overflow: "hidden" }}>
          <thead style={{ backgroundColor: "#4CAF50", color: "white" }}>
            <tr>
              <th style={{ padding: "12px 15px", textAlign: "left" }}>Name</th>
              <th style={{ padding: "12px 15px", textAlign: "left" }}>Price</th>
              <th style={{ padding: "12px 15px", textAlign: "left" }}>Barcode</th>
              <th style={{ padding: "12px 15px", textAlign: "left" }}>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p._id} style={{ backgroundColor: p.Quantity < 5 ? "#ffe6e6" : "#f9f9f9", transition: "background-color 0.3s" }}>
                  <td style={{ padding: "12px 15px" }}>{p.ProductName}</td>
                  <td style={{ padding: "12px 15px" }}>₹{p.ProductPrice}</td>
                  <td style={{ padding: "12px 15px" }}>{p.ProductBarcode}</td>
                  <td style={{ padding: "12px 15px" }}>{p.Quantity}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ padding: "12px 15px", textAlign: "center" }}>No products found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
