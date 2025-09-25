import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select'; // 1. Importar o novo componente

function CreatePostPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  
  const [categoryOptions, setCategoryOptions] = useState([]); // Opções para o select
  const [selectedCategories, setSelectedCategories] = useState([]); // Categorias selecionadas
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/categories');
        // 2. Transformar os dados para o formato que a biblioteca espera: { value, label }
        const options = response.data.map(category => ({
          value: category.id,
          label: category.name
        }));
        setCategoryOptions(options);
      } catch (error) {
        console.error('Erro ao buscar categorias:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 3. Transformar de volta para apenas uma lista de IDs para enviar ao backend
      const categoryIds = selectedCategories.map(option => option.value);

      await axios.post('http://localhost:3001/api/posts', { 
        title, 
        content, 
        imageUrl, 
        categoryIds: categoryIds 
      });
      navigate('/dashboard');
    } catch (error) {
      console.error('Erro ao criar post:', error);
      alert('Falha ao criar o post.');
    }
  };

  return (
    <div className="form-container">
      <h2>Criar Novo Post</h2>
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
        <button type="submit" className="btn-primary">Publicar</button>
      </form>
    </div>
  );
}

export default CreatePostPage;