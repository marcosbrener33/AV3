const db = require('../models');

exports.createComment = async (req, res) => {
  try {
    const { content } = req.body;
    const { postId } = req.params;
    
    if (!content) {
      return res.status(400).json({ message: 'O conteúdo do comentário é obrigatório.' });
    }

    const comment = await db.Comment.create({
      content,
      PostId: postId,
      UserId: req.user.id,
    });
    
    const newComment = await db.Comment.findByPk(comment.id, {
      include: {
        model: db.User,
        attributes: ['name', 'avatarUrl']
      }
    });

    res.status(201).json(newComment);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar o comentário.', error: error.message });
  }
};

exports.getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await db.Comment.findAll({
      where: { PostId: postId },
      order: [['createdAt', 'ASC']],
      include: {
        model: db.User,
        attributes: ['name', 'avatarUrl'],
      },
    });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar comentários.', error: error.message });
  }
};