const bcrypt = require("bcrypt");
const User = require("../models/userModel");

exports.register = async (req, res) => {
  const { fullName, email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user = new User({
      fullName,
      email,
      password: hashedPassword,
      myLikes: [],
      myBookmarks: [],
      myPosts: [],
    });

    // Save user to DB
    const newUser = await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
