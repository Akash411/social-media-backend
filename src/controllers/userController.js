const { isValidObjectId } = require("mongoose");
const { createObjectId, isIdValid } = require("../../utils/helper");
const userService = require("../services/userService");

exports.getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).send("Server error");
  }
};

exports.createUser = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).send("Server error");
  }
};

exports.createPost = async (req, res) => {
  try {
    const userObjectId = createObjectId(req.query.userId);

    const post = await userService.createPost({
      ...req.body,
      userId: userObjectId,
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const allPosts = await userService.getAllPosts();
    res.status(200).send(allPosts);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.myAllPosts = async (req, res) => {
  try {
    const userObjectId = createObjectId(req.query.userId);
    const allPosts = await userService.myAllPosts(userObjectId);
    res.status(200).send(allPosts);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.myLikedPosts = async (req, res) => {
  try {
    let userId = req.query.userId;
    const allPosts = await userService.myLikedPosts(userId);
    res.status(200).send(allPosts);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.myBookmarkedPosts = async (req, res) => {
  try {
    let userId = req.query.userId;
    const allPosts = await userService.myBookmarkedPosts(userId);
    res.status(200).send(allPosts);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.likePost = async (req, res) => {
  try {
    let postId = req.body.postId;
    let userId = req.query.userId;
    postId = createObjectId(postId);
    userId = createObjectId(userId);

    // console.log(postId, userId, isIdValid(postId));

    const post = await userService.likePost(postId, userId);
    res.status(201).json(post);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.bookmarkPost = async (req, res) => {
  try {
    let postId = req.body.postId;
    let userId = req.query.userId;
    postId = createObjectId(postId);
    userId = createObjectId(userId);

    // console.log(postId, userId, isIdValid(postId));

    const post = await userService.bookmarkPost(postId, userId);
    res.status(200).json(post);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.commentPost = async (req, res) => {
  try {
    let { postId, userComment } = req.body;
    let userId = req.query.userId;
    postId = createObjectId(postId);
    userId = createObjectId(userId);

    const post = await userService.commentPost(postId, userId, userComment);
    res.status(200).json(post);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.updateComment = async (req, res) => {
  try {
    let { postId, commentId, userComment } = req.body;
    let userId = req.query.userId;
    postId = createObjectId(postId);
    userId = createObjectId(userId);
    commentId = createObjectId(commentId);

    const post = await userService.updateComment(
      postId,
      userId,
      commentId,
      userComment
    );
    res.status(200).json(post);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.deletePostComment = async (req, res) => {
  try {
    let { postId, commentId } = req.body;
    let userId = req.query.userId;
    postId = createObjectId(postId);
    userId = createObjectId(userId);
    commentId = createObjectId(commentId);

    const post = await userService.deletePostComment(postId, userId, commentId);
    res.status(200).json(post);
  } catch (error) {
    res.status(500).send("server error");
  }
};

exports.deletePost = async (req, res) => {
  try {
    let postId = req.body.postId;
    let userId = req.query.userId;
    postId = createObjectId(postId);
    userId = createObjectId(userId);

    const post = await userService.deletePost(postId, userId);
    if (!post) {
      res.status(404).json({ message: "Post not found" });
    }
    res.status(201).json({ message: "Post deleted successfully", post: post });
  } catch (error) {
    res.status(500).send("server error");
  }
};
