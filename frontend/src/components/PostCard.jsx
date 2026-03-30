import { useNavigate } from 'react-router-dom';

const PostCard = ({ post }) => {
  const navigate = useNavigate();
  const author = post.author || {};

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getExcerpt = (content, maxLen = 120) => {
    if (!content) return '';
    return content.length > maxLen
      ? content.substring(0, maxLen) + '...'
      : content;
  };

  return (
    <div
      className="glass-card post-card"
      onClick={() => navigate(`/posts/${post.id}`)}
      id={`post-card-${post.id}`}
      role="article"
    >
      {post.image_url ? (
        <img
          className="post-card-image"
          src={post.image_url}
          alt={post.title}
          loading="lazy"
        />
      ) : (
        <div className="post-card-placeholder">📝</div>
      )}

      <div className="post-card-body">
        <h2 className="post-card-title">{post.title}</h2>
        <p className="post-card-excerpt">{getExcerpt(post.content)}</p>

        <div className="post-card-meta">
          <div className="post-card-author">
            <span className="avatar">
              {author.name ? author.name.charAt(0) : '?'}
            </span>
            <span>{author.name || 'Unknown'}</span>
          </div>
          <span>{formatDate(post.created_at)}</span>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
