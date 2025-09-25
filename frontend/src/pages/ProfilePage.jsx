import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

function ProfilePage() {
  const { user, updateUser } = useContext(AuthContext);
  const [name, setName] = useState(user.name);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put('http://localhost:3001/api/auth/profile', {
        name,
        avatarUrl
      });
      updateUser(response.data);
      alert('Perfil atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar o perfil:', error);
      alert('Falha ao atualizar o perfil.');
    }
  };

  return (
    <div className="form-container">
      <h2>Meu Perfil</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>URL do Avatar</label>
          <input type="text" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} placeholder="https://exemplo.com/imagem.png"/>
        </div>
        {avatarUrl && <img src={avatarUrl} alt="Prévia do Avatar" className="avatar-preview" />}
        <button type="submit" className="btn-primary">Salvar Alterações</button>
      </form>
    </div>
  );
}

export default ProfilePage;