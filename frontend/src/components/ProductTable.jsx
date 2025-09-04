import axios from "axios";

export default function ProductTable({ products, fetchProducts }) {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/products/delete/${id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <thead style={{ backgroundColor: "#4CAF50", color: "white" }}>
          <tr>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Name</th>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Price</th>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Barcode</th>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Quantity</th>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr
              key={p._id}
              style={{
                backgroundColor: p.Quantity < 5 ? "#ffe6e6" : "#f9f9f9",
                transition: "background-color 0.3s",
              }}
            >
              <td style={{ padding: "12px 15px" }}>{p.ProductName}</td>
              <td style={{ padding: "12px 15px" }}>₹{p.ProductPrice}</td>
              <td style={{ padding: "12px 15px" }}>{p.ProductBarcode}</td>
              <td style={{ padding: "12px 15px" }}>{p.Quantity}</td>
              <td style={{ padding: "12px 15px" }}>
                <button
                  onClick={() => handleDelete(p._id)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#ff4d4f",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.backgroundColor = "#e33e3e")}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff4d4f")}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
