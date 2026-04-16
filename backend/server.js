const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");
const app = express();
app.use("/api/products", productRoutes);

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/flipkart");

app.get("/", (req, res) => {
    res.send("API Running");
});

app.listen(5000, () => console.log("Server running on port 5000"));