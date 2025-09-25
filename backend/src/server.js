const express = require('express');
const cors = require('cors');
const db = require('./models');

const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');
const categoryRoutes = require('./routes/categoryRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/posts/:postId/comments', commentRoutes);
app.use('/api/categories', categoryRoutes);

// Função atualizada com apenas 4 categorias
const createInitialCategories = async () => {
  try {
    const count = await db.Category.count();
    if (count === 0) {
      await db.Category.bulkCreate([
        { name: 'Anime' },
        { name: 'Jogos' },
        { name: 'Filmes' },
        { name: 'Tecnologia' },
      ]);
      console.log('Categorias iniciais (4) criadas com sucesso.');
    }
  } catch (error) {
    console.error('Erro ao criar categorias iniciais:', error);
  }
};

const startServer = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Conexão com o banco de dados estabelecida com sucesso.');

    await db.sequelize.sync({ alter: true });
    console.log("Todos os modelos foram sincronizados com sucesso.");
    
    await createInitialCategories();
    
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error('Não foi possível conectar ou sincronizar o banco de dados:', error);
  }
};

startServer();