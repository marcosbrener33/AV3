import React from 'react';

function CommentList({ comments }) {
  return (
    <div className="comment-list">
      <h3>Comentários ({comments.length})</h3>
      {comments.length > 0 ? (
        comments.map(comment => (
          <div key={comment.id} className="comment-card">
            <div className="author-info">
              <img src={comment.User?.avatarUrl || 'https://i.imgur.com/3YtQq0M.png'} alt="Avatar" className="author-avatar small" />
              <p className="comment-author">{comment.User?.name || 'Usuário'}</p>
            </div>
            <p className="comment-content">{comment.content}</p>
          </div>
        ))
      ) : (
        <p>Ainda não há comentários. Seja o primeiro a comentar!</p>
      )}
    </div>
  );
}

export default CommentList;