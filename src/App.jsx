import { useState } from 'react'
import './App.css'
import './tailwind.css'
import ProductDetails from "./ProductDetails";
import BillingDetails from "./BillingDetails";

function App() {
const [billingInfo, setBillingInfo] = useState(null);

const handleCalculate = (productName, quantity, unitPrice) => {
const total = quantity * unitPrice;
setBillingInfo({ productName, quantity, unitPrice, total });
};

const handleReset = () => {
setBillingInfo(null);
};

return (
<div>
<h1>Price Checker</h1>
<ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
<BillingDetails billingInfo={billingInfo} />
</div>
);
}



export default App
