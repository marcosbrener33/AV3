const sequelize = require('../config/database');
const User = require('./User');
const Post = require('./Post');
const Comment = require('./Comment');
const Category = require('./Category');
const Like = require('./Like');

User.hasMany(Post, { foreignKey: 'UserId', onDelete: 'CASCADE' });
Post.belongsTo(User, { foreignKey: 'UserId' });

User.hasMany(Comment, { foreignKey: 'UserId', onDelete: 'CASCADE' });
Comment.belongsTo(User, { foreignKey: 'UserId' });

Post.hasMany(Comment, { foreignKey: 'PostId', onDelete: 'CASCADE' });
Comment.belongsTo(Post, { foreignKey: 'PostId' });

Post.belongsToMany(Category, { through: 'PostCategory' });
Category.belongsToMany(Post, { through: 'PostCategory' });

User.hasMany(Like, { foreignKey: 'UserId', onDelete: 'CASCADE' });
Like.belongsTo(User, { foreignKey: 'UserId' });

Post.hasMany(Like, { foreignKey: 'PostId', onDelete: 'CASCADE' });
Like.belongsTo(Post, { foreignKey: 'PostId' });

const db = {
  sequelize,
  User,
  Post,
  Comment,
  Category,
  Like,
};

module.exports = db;