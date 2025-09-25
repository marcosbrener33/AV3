import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useSearchParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        // Passa os parâmetros da URL diretamente para a API
        const response = await axios.get('http://localhost:3001/api/posts', { params: searchParams });
        setPosts(response.data);
      } catch (error) {
        console.error("Erro ao buscar posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [searchParams]);

  const updateQueryParams = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const searchTerm = searchParams.get('search');

  return (
    <div>
      <h1>{searchTerm ? `Resultados para "${searchTerm}"` : "Blog"}</h1>
      <div className="home-layout">
        <Sidebar 
          onSelectCategory={(cat) => updateQueryParams('category', cat)}
          onSort={(sort) => updateQueryParams('sortBy', sort)}
          onSearch={(query) => updateQueryParams('search', query)}
          activeCategory={searchParams.get('category')}
          activeSort={searchParams.get('sortBy') || 'createdAt'}
        />
        <main className="post-list-container">
          {loading ? (
            <p>Carregando posts...</p>
          ) : (
            <div className="post-list-home">
              {posts.length > 0 ? (
                posts.map(post => (
                  <Link to={`/post/${post.id}`} key={post.id} className="post-card-link">
                    <div className="post-card-home">
                      {post.imageUrl && <img src={post.imageUrl} alt={post.title} />}
                      <div className="post-card-content">
                        <div className="post-categories">
                          {post.Categories && post.Categories.map(cat => (
                            <span key={cat.id} className="category-tag">{cat.name}</span>
                          ))}
                        </div>
                        <h2>{post.title}</h2>
                        <p>por {post.User?.name || 'Autor desconhecido'}</p>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p>Nenhum post encontrado para esta seleção.</p>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default HomePage;