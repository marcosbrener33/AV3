import React, { useState } from 'react';

function CommentForm({ onSubmit }) {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(content);
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <h4>Deixe um comentário</h4>
      <textarea
        rows="4"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Escreva seu comentário aqui..."
        required
      />
      <button type="submit" className="btn-primary">Enviar Comentário</button>
    </form>
  );
}

export default CommentForm;