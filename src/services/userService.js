const User = require("../models/userModel");
const Post = require("../models/userPostModel");

exports.getAllUsers = async () => {
  return await User.find();
};

exports.createUser = async (userData) => {
  try {
    const user = new User(userData);
    return await user.save();
  } catch (error) {
    console.error("Error creating user:", error);
  }
};

exports.createPost = async (userPost) => {
  try {
    const findUserId = await User.findOne({ userId: userPost.userId });
    if (!findUserId) {
      console.error({ message: "userId not found in DB" });
    }

    const newPost = new Post({ ...userPost, name: findUserId.fullName });
    const savedPost = await newPost.save();

    // Update the user's myPosts array with the new postId
    await User.findOneAndUpdate(
      { userId: userPost.userId },
      { $push: { myPosts: savedPost.postId } }, // Push the new postId into myPosts
      { new: true }
    );

    return savedPost;
  } catch (error) {
    console.error("Error creating post:", error);
  }
};

exports.getAllPosts = async () => {
  return await Post.find();
};

exports.myAllPosts = async (userId) => {
  const findUser = await User.findOne({ userId: userId }, "myPosts");
  return await Post.find({ postId: { $in: findUser.myPosts } });
};

exports.myLikedPosts = async (userId) => {
  const findUser = await User.findOne({ userId: userId }, "myLikes");
  if (!findUser) {
    throw new Error("User not found");
  }
  return await Post.find({ postId: { $in: findUser.myLikes } });
};

exports.myBookmarkedPosts = async (userId) => {
  const findUser = await User.findOne({ userId: userId }, "myBookmarks");
  if (!findUser) {
    throw new Error("User not found");
  }
  return await Post.find({ postId: { $in: findUser.myBookmarks } });
};

exports.likePost = async (postId, userId) => {
  try {
    const findPostId = await Post.findOne({ postId: postId });
    const findUserId = await User.findOne({ userId: userId });

    if (!findPostId) {
      console.error({ message: "postId not found in DB" });
    }
    const post = await Post.findOne({ postId: postId });
    if (!findUserId) {
      console.error({ message: "userId not found in DB" });
    }
    if (post.likes.includes(userId)) {
      const [userUpdate, postUpdate] = await Promise.all([
        User.findOneAndUpdate(
          { userId: userId },
          { $pull: { myLikes: postId } }, // Pull postId from user's myLikes array
          { new: true }
        ),
        Post.findOneAndUpdate(
          { postId: postId },
          { $pull: { likes: userId } }, // Remove userId from post's likes array
          { new: true }
        ),
      ]);
      return { userUpdate, postUpdate };
    } else {
      const [userUpdate, postUpdate] = await Promise.all([
        User.findOneAndUpdate(
          { userId: userId },
          { $addToSet: { myLikes: postId } }, // Pull postId from user's myLikes array
          { new: true }
        ),
        Post.findOneAndUpdate(
          { postId: postId },
          { $addToSet: { likes: userId } }, // Remove userId from post's likes array
          { new: true }
        ),
      ]);
      return { userUpdate, postUpdate };
    }
  } catch (error) {
    console.error("Error liking post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.bookmarkPost = async (postId, userId) => {
  try {
    const findPostId = await Post.findOne({ postId: postId });
    const findUserId = await User.findOne({ userId: userId });

    if (!findPostId) {
      console.error({ message: "postId not found in DB" });
    }
    const post = await Post.findOne({ postId: postId });
    if (!findUserId) {
      console.error({ message: "userId not found in DB" });
    }
    if (post.bookmarks.includes(userId)) {
      const [userUpdate, postUpdate] = await Promise.all([
        User.findOneAndUpdate(
          { userId: userId },
          { $pull: { myBookmarks: postId } }, // Pull postId from user's myLikes array
          { new: true }
        ),
        Post.findOneAndUpdate(
          { postId: postId },
          { $pull: { bookmarks: userId } }, // Remove userId from likes
          { new: true } // Return the updated post
        ),
      ]);
      return { userUpdate, postUpdate };
    } else {
      const [userUpdate, postUpdate] = await Promise.all([
        User.findOneAndUpdate(
          { userId: userId },
          { $addToSet: { myBookmarks: postId } }, // Pull postId from user's myLikes array
          { new: true }
        ),
        Post.findOneAndUpdate(
          { postId: postId },
          { $addToSet: { bookmarks: userId } }, // Add userId to likes, avoid duplicates
          { new: true } // Return the updated post
        ),
      ]);
      return { userUpdate, postUpdate };
    }
  } catch (error) {
    console.error("Error liking post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.commentPost = async (postId, userId, userComment) => {
  try {
    const findPostId = await Post.findOne({ postId: postId });
    const findUserId = await User.findOne({ userId: userId });

    if (!findPostId) {
      console.error({ message: "postId not found in DB" });
    }
    if (!findUserId) {
      console.error({ message: "userId not found in DB" });
    }
    return await Post.findOneAndUpdate(
      { postId: postId },
      {
        $addToSet: {
          comment: {
            userId: userId,
            userComment: userComment,
            commentorName: findUserId.fullName,
          },
        },
      }, // Add userId to likes, avoid duplicates
      { new: true }
    );
  } catch (error) {
    console.error("Error commenting post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.updateComment = async (postId, userId, commentId, userComment) => {
  try {
    const findPost = await Post.findOne({ postId: postId });
    const findUser = await User.findOne({ userId: userId });

    if (!findPost) {
      console.error({ message: "postId not found in DB" });
    }
    if (!findUser) {
      console.error({ message: "userId not found in DB" });
    }

    const comment = findPost.comment.find((item) =>
      item.commentId.equals(commentId)
    );
    if (!comment) {
      console.error({ message: "commentId not found in the post" });
      return;
    }

    if (!comment.userId.equals(userId)) {
      console.error({ message: "userId does not match the comment's userId" });
      return;
    }

    comment.userComment = userComment;

    return await findPost.save();
  } catch (error) {
    console.error("Error commenting post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.deletePostComment = async (postId, userId, commentId) => {
  try {
    const result = await Post.findOneAndUpdate(
      {
        postId: postId,
        "comment.commentId": commentId,
        "comment.userId": userId,
      },
      { $pull: { comment: { commentId: commentId, userId: userId } } },
      { new: true }
    );
    if (!result) {
      console.error({
        message: "Comment not found or user not authorized to delete it",
      });
      return;
    }

    console.log({ message: "Comment deleted successfully", post: result });
    return result;
  } catch (error) {
    console.error("Error commenting post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.deletePost = async (postId, userId) => {
  try {
    const findUserId = await User.findOne({ userId: userId });

    if (!findUserId) {
      console.error({ message: "userId not found in DB" });
    }
    return await Post.findOneAndDelete({ postId: postId });
  } catch (error) {
    console.error("Error liking post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
