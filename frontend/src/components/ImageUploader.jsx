import { useState, useRef } from 'react';

const ImageUploader = ({ onFileSelect, currentImage, onRemove }) => {
  const [preview, setPreview] = useState(currentImage || null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be under 5MB.');
      return;
    }
    setPreview(URL.createObjectURL(file));
    onFileSelect(file);
  };

  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleRemove = () => {
    setPreview(null);
    onFileSelect(null);
    if (onRemove) onRemove();
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="form-group" id="image-uploader">
      <label className="form-label">Cover Image (optional)</label>

      {preview ? (
        <div className="image-preview-container">
          <img src={preview} alt="Preview" className="image-preview" />
          <button
            type="button"
            className="image-preview-remove"
            onClick={handleRemove}
            title="Remove image"
          >
            ✕
          </button>
        </div>
      ) : (
        <div
          className={`image-uploader ${dragOver ? 'drag-over' : ''}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <div className="image-uploader-icon">🖼️</div>
          <p>
            Drag & drop an image here, or{' '}
            <span className="highlight">click to browse</span>
          </p>
          <p style={{ fontSize: '0.78rem', marginTop: 6, opacity: 0.6 }}>
            JPEG, PNG, GIF, WebP — Max 5MB
          </p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        style={{ display: 'none' }}
      />
    </div>
  );
};

export default ImageUploader;
