import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const DashboardPage = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 1,
    page: 1,
  });

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await postsAPI.getAll({ page, limit: 9, search });
      setPosts(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error('Failed to load posts:', err);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Debounced search
  useEffect(() => {
    setPage(1);
  }, [search]);

  const renderPagination = () => {
    if (pagination.totalPages <= 1) return null;

    const pages = [];
    for (let i = 1; i <= pagination.totalPages; i++) {
      pages.push(
        <button
          key={i}
          className={`pagination-btn ${page === i ? 'active' : ''}`}
          onClick={() => setPage(i)}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="pagination" id="pagination">
        <button
          className="pagination-btn"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          ← Prev
        </button>
        {pages}
        <button
          className="pagination-btn"
          onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
          disabled={page === pagination.totalPages}
        >
          Next →
        </button>
      </div>
    );
  };

  return (
    <div className="container page-content fade-in">
      <div className="dashboard-header">
        <h1>📰 Latest Posts</h1>

        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            className="form-input"
            type="text"
            placeholder="Search posts…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="search-input"
          />
        </div>

        {user && (
          <Link to="/create" className="btn btn-primary" id="create-post-btn">
            ✍️ New Post
          </Link>
        )}
      </div>

      {loading ? (
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>
      ) : posts.length === 0 ? (
        <div className="empty-state" id="empty-state">
          <div className="empty-icon">📭</div>
          <h2>{search ? 'No results found' : 'No posts yet'}</h2>
          <p>
            {search
              ? `No posts match "${search}". Try a different search term.`
              : 'Be the first to share something with the community!'}
          </p>
          {user && !search && (
            <Link to="/create" className="btn btn-primary">
              Write Your First Post
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="posts-grid" id="posts-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          {renderPagination()}
        </>
      )}
    </div>
  );
};

export default DashboardPage;
