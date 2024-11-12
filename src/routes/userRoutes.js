const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const userRegister = require("../controllers/userRegister");
const userLogin = require("../controllers/userLogin");
const { authMiddleware } = require("../middlewares/authMiddleware");

router.post("/register", userRegister.register);
router.post("/login", userLogin.login);

router.get("/", userController.getUsers);
router.get("/fetchAllPosts", authMiddleware, userController.getAllPosts);
router.get("/myAllPosts", authMiddleware, userController.myAllPosts);
router.get("/myLikedPosts", authMiddleware, userController.myLikedPosts);
router.get(
  "/myBookmarkedPosts",
  authMiddleware,
  userController.myBookmarkedPosts
);

router.post("/createPost", authMiddleware, userController.createPost);
router.patch("/likePost", authMiddleware, userController.likePost);
router.patch("/bookmarkPost", authMiddleware, userController.bookmarkPost);

router.post("/commentPost", authMiddleware, userController.commentPost);
router.post("/updateComment", authMiddleware, userController.updateComment);

router.delete(
  "/deletePostComment",
  authMiddleware,
  userController.deletePostComment
);
router.delete("/deletePost", authMiddleware, userController.deletePost);

module.exports = router;
