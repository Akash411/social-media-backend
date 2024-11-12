const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, unique: true },
  password: { type: String, required: true },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    default: () => new mongoose.Types.ObjectId(),
    index: true,
  },
  myLikes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "posts",
      index: true,
    },
  ],
  myBookmarks: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "posts",
      index: true,
    },
  ],
  myPosts: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "posts",
      index: true,
    },
  ],
});

module.exports = mongoose.model("User", userSchema);
