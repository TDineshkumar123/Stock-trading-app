import React, { useState } from "react";
import axios from "axios";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, type, onClose }) => {
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState("");

  const placeOrder = async () => {
    try {
      await axios.post("http://localhost:3002/newOrder", {
        name: uid,
        qty,
        price,
        mode: type,
      });

      alert(type + " order placed");
      onClose();
    } catch (err) {
      alert("Order failed");
      console.error(err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{type} {uid}</h3>

        <div className="row">
          <label>Quantity</label>
          <input
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
          />
        </div>

        <div className="row">
          <label>Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="actions">
          <button className="btn cancel" onClick={onClose}>
            Cancel
          </button>

          <button
            className={'btn ${type === "BUY" ? "buy" : "sell"}'}
            onClick={placeOrder}
          >
            {type}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;