import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { postsAPI } from '../services/api';
import ImageUploader from '../components/ImageUploader';

const CreateEditPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: '', content: '' });
  const [imageFile, setImageFile] = useState(null);
  const [currentImage, setCurrentImage] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);

  useEffect(() => {
    if (isEditing) {
      const fetchPost = async () => {
        try {
          const res = await postsAPI.getById(id);
          const post = res.data.data;
          setForm({ title: post.title, content: post.content });
          setCurrentImage(post.image_url);
        } catch (err) {
          setError('Failed to load post for editing.');
        } finally {
          setFetching(false);
        }
      };
      fetchPost();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.title.trim().length < 3) {
      setError('Title must be at least 3 characters.');
      return;
    }
    if (form.content.trim().length < 10) {
      setError('Content must be at least 10 characters.');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', form.title.trim());
      formData.append('content', form.content.trim());

      if (imageFile) {
        formData.append('image', imageFile);
      }
      if (removeImage) {
        formData.append('remove_image', 'true');
      }

      if (isEditing) {
        await postsAPI.update(id, formData);
      } else {
        await postsAPI.create(formData);
      }

      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Failed to ${isEditing ? 'update' : 'create'} post.`
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container page-content fade-in">
      <div className="editor-container">
        <h1>{isEditing ? '✏️ Edit Post' : '✍️ Create New Post'}</h1>

        {error && (
          <div className="alert alert-error" id="editor-error">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="post-title">
              Title
            </label>
            <input
              className="form-input"
              type="text"
              id="post-title"
              name="title"
              placeholder="Give your post a compelling title…"
              value={form.title}
              onChange={handleChange}
              required
              minLength={3}
              maxLength={255}
            />
          </div>

          <ImageUploader
            onFileSelect={(file) => {
              setImageFile(file);
              setRemoveImage(false);
            }}
            currentImage={currentImage}
            onRemove={() => {
              setCurrentImage(null);
              setRemoveImage(true);
            }}
          />

          <div className="form-group">
            <label className="form-label" htmlFor="post-content">
              Content
            </label>
            <textarea
              className="form-textarea"
              id="post-content"
              name="content"
              placeholder="Share your thoughts, ideas, or knowledge…"
              value={form.content}
              onChange={handleChange}
              required
              minLength={10}
            />
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
              id="post-submit"
            >
              {loading
                ? isEditing
                  ? 'Saving…'
                  : 'Publishing…'
                : isEditing
                ? 'Save Changes'
                : 'Publish Post'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={() => navigate(-1)}
              id="post-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditPage;
