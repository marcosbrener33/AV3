import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import { AuthContext } from '../context/AuthContext';

function EditPostPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postPromise = axios.get(`http://localhost:3001/api/posts/${id}`);
        const categoriesPromise = axios.get('http://localhost:3001/api/categories');
        
        const [postRes, categoriesRes] = await Promise.all([postPromise, categoriesPromise]);
        
        const post = postRes.data;
        if (post.UserId !== user.id) {
          alert("Você não tem permissão para editar este post.");
          navigate('/dashboard');
          return;
        }

        const options = categoriesRes.data.map(category => ({
          value: category.id,
          label: category.name
        }));
        
        const currentCategories = post.Categories.map(cat => ({
            value: cat.id,
            label: cat.name
        }));

        setTitle(post.title);
        setContent(post.content);
        setImageUrl(post.imageUrl || '');
        setCategoryOptions(options);
        setSelectedCategories(currentCategories);
        
        setLoading(false);
      } catch (error) {
        console.error("Erro ao buscar dados para edição:", error);
        navigate('/dashboard');
      }
    };
    if (user) {
      fetchData();
    }
  }, [id, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const categoryIds = selectedCategories.map(option => option.value);
      await axios.put(`http://localhost:3001/api/posts/${id}`, { 
        title, 
        content, 
        imageUrl, 
        categoryIds: categoryIds 
      });
      navigate('/dashboard');
    } catch (error)      {
      console.error('Erro ao atualizar post:', error);
      alert('Falha ao atualizar o post.');
    }
  };
  
  if (loading) {
    return <p>Carregando post...</p>
  }

  return (
    <div className="form-container">
      <h2>Editar Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Título</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>URL da Imagem (Opcional)</label>
          <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Categorias</label>
          <Select
            isMulti
            options={categoryOptions}
            value={selectedCategories}
            onChange={setSelectedCategories}
            placeholder="Escolha uma ou mais categorias..."
            noOptionsMessage={() => "Nenhuma categoria encontrada"}
          />
        </div>
        <div className="form-group">
          <label>Conteúdo</label>
          <textarea rows="10" value={content} onChange={(e) => setContent(e.target.value)} required />
        </div>
        <button type="submit" className="btn-primary">Salvar Alterações</button>
      </form>
    </div>
  );
}

export default EditPostPage;