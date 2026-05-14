require("./scheduler");
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const digestRoutes = require("./routes/digestRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
    "mongodb://127.0.0.1:27017/newsdigest"
)
.then(() => {
    console.log("MongoDB Connected");
});

app.use("/api", digestRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});