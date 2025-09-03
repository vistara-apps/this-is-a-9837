import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';

function FileUpload({ onFileUpload }) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    handleFileSelection(files[0]);
  };

  const handleFileSelection = (file) => {
    setError('');
    
    if (!file) return;
    
    // Validate file type
    const validExtensions = ['.fasta', '.fa', '.fas', '.txt'];
    const fileName = file.name.toLowerCase();
    const isValidExtension = validExtensions.some(ext => fileName.endsWith(ext));
    
    if (!isValidExtension) {
      setError('Please upload a valid FASTA file (.fasta, .fa, .fas, or .txt)');
      return;
    }
    
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }
    
    onFileUpload(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    handleFileSelection(file);
  };

  return (
    <section className="mb-12">
      <div className="max-w-2xl mx-auto">
        <div
          className={`
            relative border-2 border-dashed rounded-lg p-8 sm:p-12 text-center cursor-pointer
            transition-all duration-200 glass-effect
            ${isDragging 
              ? 'border-white bg-white/20' 
              : 'border-white/50 hover:border-white hover:bg-white/10'
            }
          `}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".fasta,.fa,.fas,.txt"
            onChange={handleFileInputChange}
            className="hidden"
          />
          
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <Upload className="w-8 h-8 text-white" />
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Upload your FASTA file
              </h3>
              <p className="text-white/80 mb-4">
                Drag and drop your genetic data file here, or click to browse
              </p>
              <p className="text-sm text-white/60">
                Supports .fasta, .fa, .fas, and .txt files (max 10MB)
              </p>
            </div>
            
            <button className="inline-flex items-center space-x-2 bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
              <FileText className="w-4 h-4" />
              <span>Choose File</span>
            </button>
          </div>
        </div>
        
        {error && (
          <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0" />
            <p className="text-red-200">{error}</p>
          </div>
        )}
        
        <div className="mt-6 text-center">
          <p className="text-sm text-white/60">
            Don't have genetic data? You can use our{' '}
            <button className="text-white underline hover:text-white/80">
              sample FASTA file
            </button>{' '}
            to try Gene Genie
          </p>
        </div>
      </div>
    </section>
  );
}

export default FileUpload;