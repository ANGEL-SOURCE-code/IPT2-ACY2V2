import React, { useState } from "react";

function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState(null);
  const [unitPrice, setUnitPrice] = useState(null);

  const handleCalculateClick = () => {
    if (productName && quantity > 0 && unitPrice > 0) {
      onCalculate(productName, quantity, unitPrice);
    } else {
      alert("Please enter valid product details!");
    }
  };

  const handleResetClick = () => {
    setProductName("");
    setQuantity(null);
    setUnitPrice(null);
    onReset();
  };

  return (
    <div class="product">
      <h2>Product Detailss</h2>
      <label>
        Product Name:
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
      </label>
      <br />
      <label>
        Quantity:
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </label>
      <br />
      <label>
        Unit Price:
        <input
          type="number"
          value={unitPrice}
          onChange={(e) => setUnitPrice(Number(e.target.value))}
        />
      </label>
      <br />
      <div>
      <button onClick={handleCalculateClick}>Calculate</button>

      <button onClick={handleResetClick}>Reset</button>
      </div>
    </div>
  );
}

export default ProductDetails;
