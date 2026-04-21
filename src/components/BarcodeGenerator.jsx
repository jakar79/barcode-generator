
import React, { useState } from "react";
import Barcode from "react-barcode";

const BarcodeGenerator = () => {
const [value, setValue] = useState("123456789012");

return (
    <div style={{ padding: "10px", maxWidth: "400px", margin: "auto" }}>
    <h4>Dynamic Barcode Generator in ReactJS</h4>

    {/* User Input */}
    <input
        type="text"
    value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter product ID, SKU, or invoice number"
        style={{
        padding: "10px",
        width: "100%",
        marginBottom: "20px",
        borderRadius: "6px",
        border: "1px solid #ccc"
        }}
    />

    {/* Barcode Output */}
    {value.trim() !== "" ? (
        <Barcode value={value} />
    ) : (
        <p style={{ color: "red" }}>Please enter a valid value to generate barcode</p>
    )}
    </div>
);
};
export default BarcodeGenerator;
