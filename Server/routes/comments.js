const express = require("express");
const router = express.Router();
const { Comments } = require("../models");
const { validateToken } = require("../middleware/AuthMiddleware");

router.get("/:postId", async (req, res) => {
  try {
    const postId = req.params.postId;
    const comments = await Comments.findAll({ where: { PostId: postId } });
    res.json(comments);
  } catch (error) {
    console.error('Error fetching comments:', error && error.stack ? error.stack : error);
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

router.post("/", validateToken, async (req, res) => {
  try {
    const { commentBody, PostId } = req.body;
    if (!commentBody || !PostId) {
      return res.status(400).json({ error: 'commentBody and PostId are required' });
    }
    const comment = {
      commentBody,
      PostId,
      username: req.user.username,
    };
    const createdComment = await Comments.create(comment);
    res.json(createdComment);
  } catch (error) {
    console.error('Error creating comment:', error && error.stack ? error.stack : error);
    res.status(500).json({ error: error.message || 'Failed to create comment' });
  }
});

router.delete("/:commentId",validateToken, async (req, res) => {
  const commentId = req.params.commentId;
 await  Comments.destroy({
    where: {
      id: commentId,
    },
  });
  res.json("Comment Deleted");
});

module.exports = router;