import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const products = [
    { name: "Mobile", price: 15000 },
    { name: "Watch", price: 10000 },
    { name: "Headphones", price: 5000 },
    { name: "Power Bank", price: 3000 },
  ];
  return (
    <div style={{ textAlign: "center", fontFamily: "Arial", paddingTop: "20px" }}>
      <h2>Flipkart Homepage</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          width: "80%",
          margin: "20px auto",
          justifyItems: "center",
        }}
      >
        {products.map((p) => (
          <div
            key={p.name}
            onClick={() => navigate(`/product/${encodeURIComponent(p.name)}`)}
            style={{
              border: "1px solid gray",
              padding: "20px",
              width: "220px",
              cursor: "pointer",
            }}
          >
            <p><b>Product:</b> {p.name}</p>
            <p>Price: ₹{p.price}</p>
            <p style={{ color: "blue" }}>Click to view</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;