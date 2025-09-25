const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authMiddleware = require('../middleware/authMiddleware');
const db = require('../models');

router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);

router.post('/', authMiddleware, postController.createPost);
router.put('/:id', authMiddleware, postController.updatePost);
router.delete('/:id', authMiddleware, postController.deletePost);

router.post('/:id/like', authMiddleware, async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id;

    const existingLike = await db.Like.findOne({
      where: { PostId: postId, UserId: userId },
    });

    if (existingLike) {
      await existingLike.destroy();
      res.status(200).json({ message: 'Post descurtido.' });
    } else {
      await db.Like.create({ PostId: postId, UserId: userId });
      res.status(201).json({ message: 'Post curtido.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Erro ao processar a curtida.', error: error.message });
  }
});

module.exports = router;