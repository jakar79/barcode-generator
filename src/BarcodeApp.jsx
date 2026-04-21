
import React, { useState } from "react";
import Barcode from "react-barcode";
import html2canvas from "html2canvas";

const BarcodeApp = () => {
const [value, setValue] = useState("123456789012");
const [format, setFormat] = useState("CODE128");
const [width, setWidth] = useState(2);
const [height, setHeight] = useState(100);

const downloadBarcode = () => {
    const barcode = document.getElementById("barcode-container");
    html2canvas(barcode).then((canvas) => {
    const link = document.createElement("a");
    link.download = "barcode.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    });
};

return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
    <h2>ReactJS Dynamic Barcode Generator</h2>

    {/* Input Field */}
    <input
        type="text"
    value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter product ID, SKU, invoice number"
        style={{
        padding: "10px",
        width: "100%",
        marginBottom: "20px",
        border: "1px solid #ccc",
        borderRadius: "5px"
        }}
    />

    {/* Format Dropdown */}
    <label>Barcode Format</label>
    <select
        value={format}
        onChange={(e) => setFormat(e.target.value)}
        style={{
        padding: "10px",
        width: "100%",
        marginBottom: "20px",
        borderRadius: "5px"
        }}
    >
        <option value="CODE128">Code128</option>
        <option value="EAN13">EAN-13</option>
        <option value="UPC">UPC</option>
        <option value="CODE39">Code39</option>
    </select>

    {/* Width Slider */}
    <label>Width ({width})</label>
    <input
        type="range"
        min="1"
        max="4"
        value={width}
        onChange={(e) => setWidth(Number(e.target.value))}
        style={{ width: "100%", marginBottom: "20px" }}
    />

    {/* Height Slider */}
    <label>Height ({height})</label>
    <input
        type="range"
        min="50"
        max="200"
        value={height}
        onChange={(e) => setHeight(Number(e.target.value))}
        style={{ width: "100%", marginBottom: "20px" }}
    />

    {/* Barcode Display */}
    <div
        id="barcode-container"
        style={{
        padding: "20px",
        background: "#fff",
        display: "flex",
        justifyContent: "center"
        }}
    >
        <Barcode
        value={value}
        format={format}
        width={width}
        height={height}
        />
    </div>

    {/* Download Button */}
    <button
        onClick={downloadBarcode}
        style={{
        padding: "12px",
        width: "100%",
        background: "black",
        color: "white",
        border: "none",
        marginTop: "20px",
        cursor: "pointer",
        borderRadius: "6px",
        fontWeight: "bold"
        }}
    >
        Download Barcode as PNG
    </button>
    </div>
);
};

export default BarcodeApp;

