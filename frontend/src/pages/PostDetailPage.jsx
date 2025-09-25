import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import CommentList from '../components/CommentList';
import CommentForm from '../components/CommentForm';
import LikeButton from '../components/LikeButton';

function PostDetailPage() {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPostAndComments = async () => {
      try {
        setLoading(true);
        const postPromise = axios.get(`http://localhost:3001/api/posts/${id}`);
        const commentsPromise = axios.get(`http://localhost:3001/api/posts/${id}/comments`);
        const [postRes, commentsRes] = await Promise.all([postPromise, commentsPromise]);
        setPost(postRes.data);
        setComments(commentsRes.data);
      } catch (error) {
        console.error("Erro ao buscar dados do post ou comentários:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPostAndComments();
  }, [id]);

  const handleLike = async () => {
    if (!user) {
      alert("Você precisa estar logado para curtir.");
      return;
    }
    try {
      setPost(prevPost => ({
        ...prevPost,
        likeCount: prevPost.userHasLiked ? Number(prevPost.likeCount) - 1 : Number(prevPost.likeCount) + 1,
        userHasLiked: !prevPost.userHasLiked,
      }));
      await axios.post(`http://localhost:3001/api/posts/${id}/like`);
    } catch (error) {
      console.error('Erro ao curtir o post:', error);
      setPost(prevPost => ({
        ...prevPost,
        likeCount: prevPost.userHasLiked ? Number(prevPost.likeCount) - 1 : Number(prevPost.likeCount) + 1,
        userHasLiked: !prevPost.userHasLiked,
      }));
    }
  };

  const handleCommentSubmit = async (content) => {
    if (!user) {
      alert('Você precisa estar logado para comentar.');
      return;
    }
    try {
      const response = await axios.post(`http://localhost:3001/api/posts/${id}/comments`, { content });
      setComments([...comments, response.data]);
    } catch (error) {
      console.error('Erro ao enviar comentário:', error);
      alert('Falha ao enviar o comentário.');
    }
  };

  if (loading) return <p className="container">Carregando...</p>;
  if (!post) return <p className="container">Post não encontrado.</p>;

  return (
    <div className="post-detail-container">
      <div className="post-categories">
        {post.Categories && post.Categories.map(cat => (
          <span key={cat.id} className="category-tag">{cat.name}</span>
        ))}
      </div>
      <h1>{post.title}</h1>
      <div className="post-meta">
        <div className="author-info">
          <img src={post.User?.avatarUrl || 'https://i.imgur.com/3YtQq0M.png'} alt="Avatar do autor" className="author-avatar" />
          <p className="post-author">por {post.User?.name || 'Autor desconhecido'}</p>
        </div>
        <LikeButton 
          onLike={handleLike}
          likeCount={Number(post.likeCount)}
          userHasLiked={post.userHasLiked}
        />
      </div>
      {post.imageUrl && <img src={post.imageUrl} alt={post.title} className="post-detail-image" />}
      <div className="post-content">
        {post.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <hr className="divider" />
      <div className="comments-section">
        {user ? (
          <CommentForm onSubmit={handleCommentSubmit} />
        ) : (
          <p>Você precisa <a href="/login">fazer login</a> para comentar.</p>
        )}
        <CommentList comments={comments} />
      </div>
    </div>
  );
}

export default PostDetailPage;