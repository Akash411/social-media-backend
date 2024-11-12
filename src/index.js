const express = require("express");
const config = require("./config/config");
const userRoutes = require("./routes/userRoutes");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Connect to MongoDB

mongoose
  .connect(config.dbURL, {
    // useNewUrlParser: true,
    // useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/users", userRoutes);
// Basic route
const port = config.port || 8001;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
