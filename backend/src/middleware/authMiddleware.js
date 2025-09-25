const jwt = require('jsonwebtoken');
const { User } = require('../models');

const JWT_SECRET = 'seu_segredo_super_secreto';

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Acesso negado. Nenhum token fornecido.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findByPk(decoded.id, { attributes: { exclude: ['password'] } });
    if (!req.user) {
      return res.status(401).json({ message: 'Usuário não encontrado.' });
    }
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido.' });
  }
};