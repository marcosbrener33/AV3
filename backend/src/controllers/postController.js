const { Op } = require('sequelize');
const db = require('../models');

exports.createPost = async (req, res) => {
  const transaction = await db.sequelize.transaction();
  try {
    const { title, content, imageUrl, categoryIds } = req.body;

    const post = await db.Post.create({
      title,
      content,
      imageUrl,
      UserId: req.user.id,
    }, { transaction });

    if (categoryIds && categoryIds.length > 0) {
      const associations = categoryIds.map(catId => ({
        PostId: post.id,
        CategoryId: catId,
      }));
      await db.sequelize.models.PostCategory.bulkCreate(associations, { transaction });
    }

    await transaction.commit();
    res.status(201).json(post);
  } catch (error) {
    await transaction.rollback();
    console.error("ERRO DETALHADO AO CRIAR POST:", error);
    res.status(500).json({ message: 'Erro ao criar o post.', error: error.message });
  }
};

exports.updatePost = async (req, res) => {
  const transaction = await db.sequelize.transaction();
  try {
    const { title, content, imageUrl, categoryIds } = req.body;
    const { id } = req.params;

    const post = await db.Post.findByPk(id, { transaction });
    if (!post) {
      await transaction.rollback();
      return res.status(404).json({ message: 'Post não encontrado.' });
    }
    if (post.UserId !== req.user.id) {
      await transaction.rollback();
      return res.status(403).json({ message: 'Acesso negado.' });
    }

    await post.update({ title, content, imageUrl }, { transaction });

    if (categoryIds) {
      await db.sequelize.models.PostCategory.destroy({ where: { PostId: id }, transaction });
      if (categoryIds.length > 0) {
        const associations = categoryIds.map(catId => ({
          PostId: id,
          CategoryId: catId,
        }));
        await db.sequelize.models.PostCategory.bulkCreate(associations, { transaction });
      }
    }

    await transaction.commit();
    return res.json(post);
  } catch (error) {
    await transaction.rollback();
    console.error("ERRO AO ATUALIZAR POST:", error);
    return res.status(500).json({ message: 'Erro ao atualizar o post.' });
  }
};

// --- Funções de busca e deleção (permanecem as mesmas) ---

exports.getAllPosts = async (req, res) => {
  try {
    const { category, sortBy, search } = req.query;
    const queryOptions = {
      distinct: true,
      include: [
        { model: db.User, attributes: ['name', 'avatarUrl'] },
        { model: db.Category, attributes: ['id', 'name'], through: { attributes: [] } },
      ],
      order: [['createdAt', 'DESC']],
    };
    if (search) {
      queryOptions.where = {
        [Op.or]: [
          { title: { [Op.iLike]: `%${search}%` } },
          { content: { [Op.iLike]: `%${search}%` } },
        ],
      };
    }
    if (category) {
      if (!queryOptions.include[1].where) {
        queryOptions.include[1].where = {};
      }
      queryOptions.include[1].where.name = category;
    }
    if (sortBy === 'engagement') {
      queryOptions.attributes = {
        include: [
          [db.sequelize.fn('COUNT', db.sequelize.col('Likes.id')), 'likeCount'],
          [db.sequelize.fn('COUNT', db.sequelize.col('Comments.id')), 'commentCount'],
        ],
      };
      queryOptions.include.push({ model: db.Like, attributes: [] });
      queryOptions.include.push({ model: db.Comment, attributes: [] });
      queryOptions.group = ['Post.id', 'User.id', 'Categories.id', 'Categories->PostCategory.createdAt', 'Categories->PostCategory.updatedAt', 'Categories->PostCategory.PostId', 'Categories->PostCategory.CategoryId'];
      queryOptions.order = [[db.sequelize.literal('likeCount + commentCount'), 'DESC']];
    }
    const posts = await db.Post.findAll(queryOptions);
    res.json(posts);
  } catch (error) {
    console.error("ERRO AO BUSCAR POSTS:", error);
    res.status(500).json({ message: 'Erro ao buscar posts.', error: error.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user ? req.user.id : null;

    const post = await db.Post.findByPk(postId, {
      attributes: {
        include: [
          [db.sequelize.fn("COUNT", db.sequelize.col("Likes.id")), "likeCount"],
          [db.sequelize.literal(`(SELECT COUNT(*) FROM Likes WHERE Likes.PostId = Post.id AND Likes.UserId = ${userId})`), 'userHasLiked']
        ]
      },
      include: [
        { model: db.User, attributes: ['name', 'avatarUrl'] },
        { model: db.Category, attributes: ['id', 'name'], through: { attributes: [] } },
        { model: db.Like, attributes: [] }
      ],
      group: ['Post.id', 'User.id', 'Categories.id', 'Categories->PostCategory.createdAt', 'Categories->PostCategory.updatedAt', 'Categories->PostCategory.PostId', 'Categories->PostCategory.CategoryId']
    });
    
    if (!post) {
      return res.status(404).json({ message: 'Post não encontrado.' });
    }
    
    post.dataValues.userHasLiked = post.dataValues.userHasLiked > 0;
    
    return res.json(post);
  } catch (error) {
    console.error("ERRO AO BUSCAR POST POR ID:", error);
    return res.status(500).json({ message: 'Erro ao buscar o post.' });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await db.Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post não encontrado.' });
    if (post.UserId !== req.user.id) return res.status(403).json({ message: 'Acesso negado.' });
    await post.destroy();
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao deletar o post.' });
  }
};