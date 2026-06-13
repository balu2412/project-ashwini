import React, { useState, useRef } from 'react';
import { Upload, X, FileImage, CheckCircle2 } from 'lucide-react';

const DragDropUpload = ({ onFile, accept = 'image/jpeg,image/png,image/webp', label = 'Upload Image' }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const inputRef = useRef();

  const processFile = (f) => {
    if (!f) return;
    setFile(f);
    onFile(f);
    if (f.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(f);
    } else {
      setPreview(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) processFile(dropped);
  };

  const handleChange = (e) => {
    const selected = e.target.files[0];
    if (selected) processFile(selected);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    setFile(null);
    setPreview(null);
    onFile(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer
                  ${isDragging
                    ? 'border-ashwini-primary bg-ashwini-primary/5 scale-[1.01]'
                    : file
                    ? 'border-ashwini-primary/50 bg-ashwini-primary/5'
                    : 'border-ashwini-border bg-ashwini-surface hover:border-ashwini-primary/50 hover:bg-ashwini-card'
                  }`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />

      {file && preview ? (
        <div className="p-4">
          <div className="relative inline-block">
            <img
              src={preview}
              alt="Preview"
              className="max-h-48 rounded-lg object-contain border border-ashwini-border"
            />
            <button
              onClick={handleRemove}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full
                         flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <X size={12} />
            </button>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <CheckCircle2 size={16} className="text-ashwini-primary" />
            <span className="text-sm text-ashwini-text font-medium truncate max-w-xs">{file.name}</span>
            <span className="text-xs text-ashwini-subtle ml-auto">
              {(file.size / 1024).toFixed(0)} KB
            </span>
          </div>
        </div>
      ) : file ? (
        <div className="p-6 flex items-center gap-3">
          <FileImage size={24} className="text-ashwini-primary" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ashwini-text truncate">{file.name}</p>
            <p className="text-xs text-ashwini-subtle">{(file.size / 1024).toFixed(0)} KB</p>
          </div>
          <button onClick={handleRemove} className="text-ashwini-subtle hover:text-red-400 transition-colors">
            <X size={16} />
          </button>
        </div>
      ) : (
        <div className="p-8 flex flex-col items-center gap-3 text-center">
          <div className="w-12 h-12 rounded-xl bg-ashwini-primary/10 flex items-center justify-center">
            <Upload size={22} className="text-ashwini-primary" />
          </div>
          <div>
            <p className="text-ashwini-text font-medium">{label}</p>
            <p className="text-ashwini-subtle text-sm mt-1">
              Drag & drop or click to upload
            </p>
            <p className="text-ashwini-subtle text-xs mt-1">PNG, JPG, WEBP · Max 10MB</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DragDropUpload;
