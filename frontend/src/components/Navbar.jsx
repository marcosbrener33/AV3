import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
        <img src="/logo.png" alt="Logo do Blog" className="navbar-logo" />
        </Link>
        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/dashboard">Meus Posts</Link>
              <Link to="/profile" className="navbar-profile-link">
                <img src={user.avatarUrl || 'https://i.imgur.com/3YtQq0M.png'} alt="Avatar" className="navbar-avatar" />
                Olá, {user.name}
              </Link>
              <button onClick={logout} className="btn-logout">Sair</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Registro</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;