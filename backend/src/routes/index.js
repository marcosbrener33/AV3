const sequelize = require('../config/database');
const User = require('./User');
const Post = require('./Post');
const Comment = require('./Comment');

// Relações existentes
User.hasMany(Post);
Post.belongsTo(User);

// Novas relações para comentários
User.hasMany(Comment);
Comment.belongsTo(User);

Post.hasMany(Comment);
Comment.belongsTo(Post);

const db = {
  sequelize,
  User,
  Post,
  Comment,
};

module.exports = db;