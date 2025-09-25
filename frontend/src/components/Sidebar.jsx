import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Searchbar from './Searchbar';

function Sidebar({ onSelectCategory, onSort, onSearch, activeCategory, activeSort }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/categories');
        setCategories(response.data);
      } catch (error) {
        console.error('Erro ao buscar categorias para a sidebar:', error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <aside className="sidebar">
      <Searchbar onSearch={onSearch} />

      <div className="sidebar-section">
        <h3 className="sidebar-title">Ordenar por</h3>
        <ul className="sidebar-list">
          <li><button className={`sidebar-button ${activeSort === 'createdAt' ? 'active' : ''}`} onClick={() => onSort('createdAt')}>Mais Recentes</button></li>
          <li><button className={`sidebar-button ${activeSort === 'engagement' ? 'active' : ''}`} onClick={() => onSort('engagement')}>Mais Populares</button></li>
        </ul>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">Categorias</h3>
        <ul className="sidebar-list">
          <li><button className={`sidebar-button ${!activeCategory ? 'active' : ''}`} onClick={() => onSelectCategory(null)}>Todos os Posts</button></li>
          {categories.map(category => (
            <li key={category.id}><button className={`sidebar-button ${activeCategory === category.name ? 'active' : ''}`} onClick={() => onSelectCategory(category.name)}>{category.name}</button></li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;