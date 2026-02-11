require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/orders", require("./routes/orders"));

// Database connect
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("Database connected");
  app.listen(5000, () => {
    console.log("Server running on 5000");
  });
});
 