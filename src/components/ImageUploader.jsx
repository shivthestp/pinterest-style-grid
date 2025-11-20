import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

export default function ImageUploader({ onImageUpload, onClose }) {
  const onDrop = useCallback(acceptedFiles => {
    const newImages = acceptedFiles.map(file => Object.assign(file, {
      id: Date.now() + Math.random(),
      url: URL.createObjectURL(file) 
    }));
    
    onImageUpload(newImages);
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
  });

  return (
    <div>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Upload New Pin</h2>
            <button 
                onClick={onClose} 
                className="text-gray-500 hover:text-gray-900 text-2xl leading-none"
            >
                &times; {/* Standard multiplication sign for close button */}
            </button>
        </div>

        <div 
          {...getRootProps()} 
          className={`
            border-dashed border-2 p-12 text-center cursor-pointer rounded-lg 
            transition-all duration-300 mx-auto
            ${isDragActive 
                ? 'border-brand-primary bg-brand-primary/10 text-brand-primary' 
                : 'border-gray-300 bg-gray-50 hover:border-brand-secondary/50'
            }
          `}
        >
          <input {...getInputProps()} />
          <p className="font-medium text-lg">
            {isDragActive 
              ? "Drop files here to upload..." 
              : "Drag 'n' drop files here, or click to select files"
            }
          </p>
        </div>
        
        <p className="text-xs text-gray-500 mt-2 text-center">
            Upload images only (e.g., JPEG, PNG).
        </p>
    </div>
  );
}