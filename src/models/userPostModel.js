const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    default: () => new mongoose.Types.ObjectId(),
    index: true,
  },
  date: { type: String, default: () => new Date().toLocaleDateString() },
  time: { type: String, default: () => new Date().toLocaleTimeString() },
  name: { type: String, required: true },
  comment: [
    {
      commentId: {
        type: mongoose.Schema.Types.ObjectId,
        default: () => new mongoose.Types.ObjectId(),
        index: true,
      },
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
      },
      commentorName: String,
      userComment: { type: String },
      date_of_comment: {
        type: String,
        default: () => new Date().toLocaleDateString(),
      },
      time_of_comment: {
        type: String,
        default: () => new Date().toLocaleTimeString(),
      },
      imgAvatar: String,
    },
  ],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
  desc: { type: String, required: true },
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
    index: true,
  },
  imgAvatar: { type: String },
  imgUrl: { type: String },
});

module.exports = mongoose.model("Post", postSchema);
