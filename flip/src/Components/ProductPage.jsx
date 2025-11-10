import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProductPage() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [payment, setPayment] = useState("");
  const [message, setMessage] = useState("");

  const handleBuy = () => {
    if (!amount || !payment) {
      setMessage("Please enter amount and select payment method");
    } else {
      setMessage(` You bought ${name} successfully!`);
    }
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial", paddingTop: "20px" }}>
      <h2>Product Details</h2>
      <div style={{ border: "1px solid gray", padding: "20px", width: "300px", margin: "20px auto" }}>
        <p><b>Product:</b> {name}</p>

        <label>Enter Amount:</label><br />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ marginTop: "6px" }}
        />
        <br /><br />

        <label>Payment Method:</label><br />
        <select value={payment} onChange={(e) => setPayment(e.target.value)} style={{ marginTop: "6px" }}>
          <option value="">--Select--</option>
          <option value="Google Pay">Google Pay</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
        </select>

        <br /><br />
        <button onClick={handleBuy}>Buy Now</button>

        {message && <p style={{ marginTop: "12px", fontWeight: "bold" }}>{message}</p>}

        <br />
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    </div>
  );
}

export default ProductPage;