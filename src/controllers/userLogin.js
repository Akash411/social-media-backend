const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const config = require("../config/config");

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    console.log("Request Body:", req.body);

    const user = await User.findOne({ email });
    console.log("Found User:", user);

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password Match:", isMatch);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user._id }, config.secretKey, {
      expiresIn: "1h",
    });
    console.log("JWT Token:", token);

    const userId = user?.userId;
    res.json({ token, userId });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
