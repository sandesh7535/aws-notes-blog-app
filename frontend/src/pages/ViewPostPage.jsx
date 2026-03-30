import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { postsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ViewPostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await postsAPI.getById(id);
        setPost(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Post not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    setDeleting(true);
    try {
      await postsAPI.delete(id);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete post.');
      setDeleting(false);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container page-content fade-in" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: 16 }}>⚠️ Oops!</h2>
        <p className="form-error" style={{ fontSize: '1.2rem', marginBottom: 24 }}>
          {error}
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          ← Back to Dashboard
        </button>
      </div>
    );
  }

  const isAuthor = user && user.id === post.user_id;

  return (
    <div className="container page-content fade-in">
      <article className="post-view">
        <div className="post-view-header">
          <h1 className="post-view-title">{post.title}</h1>

          <div className="post-view-meta">
            <div className="post-card-author">
              <span className="avatar">
                {post.author?.name ? post.author.name.charAt(0) : '?'}
              </span>
              <span style={{ fontWeight: 600 }}>{post.author?.name || 'Unknown'}</span>
            </div>
            <span>•</span>
            <span>{formatDate(post.created_at)}</span>
            {post.created_at !== post.updated_at && (
              <>
                <span>•</span>
                <span style={{ opacity: 0.7, fontSize: '0.85rem' }}>Edited</span>
              </>
            )}
          </div>
        </div>

        {post.image_url && (
          <img src={post.image_url} alt={post.title} className="post-view-image" />
        )}

        <div className="post-view-content">{post.content}</div>

        <div className="post-view-actions">
          <button className="btn btn-secondary" onClick={() => navigate(-1)}>
            ← Back
          </button>

          {isAuthor && (
            <>
              <div style={{ flex: 1 }}></div>
              <Link to={`/edit/${post.id}`} className="btn btn-primary">
                ✏️ Edit
              </Link>
              <button
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting…' : '🗑️ Delete'}
              </button>
            </>
          )}
        </div>
      </article>
    </div>
  );
};

export default ViewPostPage;
