const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const mealRoutes = require("./routes/mealRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/meals", mealRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server started on port 5000"));
  })
  .catch(err => console.error(err));
