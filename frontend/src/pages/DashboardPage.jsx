import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function DashboardPage() {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/posts');
        const userPosts = response.data.filter(post => post.UserId === user.id);
        setPosts(userPosts);
      } catch (error) {
        console.error('Erro ao buscar posts:', error);
      }
    };
    if (user) {
      fetchPosts();
    }
  }, [user]);

  const handleDelete = async (postId) => {
    if (window.confirm('Tem certeza que deseja excluir este post?')) {
      try {
        await axios.delete(`http://localhost:3001/api/posts/${postId}`);
        setPosts(posts.filter(post => post.id !== postId));
      } catch (error) {
        console.error('Erro ao excluir post:', error);
        alert('Falha ao excluir o post.');
      }
    }
  };

  return (
    <div>
      <div className="dashboard-header">
        <h1>Meus Posts</h1>
        <Link to="/create-post" className="btn-primary">Criar Novo Post</Link>
      </div>
      <div className="post-list">
        {posts.length > 0 ? (
          posts.map(post => (
            <div key={post.id} className="post-card-manage">
              <h3>{post.title}</h3>
              <div className="post-actions">
                <Link to={`/edit-post/${post.id}`} className="btn-secondary">Editar</Link>
                <button onClick={() => handleDelete(post.id)} className="btn-danger">Excluir</button>
              </div>
            </div>
          ))
        ) : (
          <p>Você ainda não criou nenhum post.</p>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;