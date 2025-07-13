'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import 'react-quill/dist/quill.snow.css';

// Type for ReactQuill props
interface ReactQuillProps {
  theme?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  modules?: any;
  formats?: string[];
  style?: React.CSSProperties;
}

interface ReactQuillEditorProps {
  value: string;
  onChange: (data: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function ReactQuillEditor({ value, onChange, placeholder, disabled }: ReactQuillEditorProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Custom toolbar configuration with extensive options
  const modules = {
    toolbar: {
      container: [
        // Font and size options
        [{ 'font': ['sans-serif', 'serif', 'monospace', 'hindi'] }],
        [{ 'size': ['small', false, 'large', 'huge'] }],
        
        // Text formatting
        ['bold', 'italic', 'underline', 'strike'],
        
        // Colors - this is what you wanted!
        [{ 'color': [
          '#000000', '#e60000', '#ff9900', '#ffff00', '#008a00', '#0066cc', '#9933ff', '#ffffff',
          '#facccc', '#ffebcc', '#ffffcc', '#cce8cc', '#cce0f5', '#ebd6ff', '#bbbbbb',
          '#f06666', '#ffc266', '#ffff66', '#66b966', '#66a3e0', '#c285ff', '#888888',
          '#a10000', '#b26b00', '#b2b200', '#006100', '#0047b2', '#6b24b2', '#444444',
          '#5c0000', '#663d00', '#666600', '#003700', '#002966', '#3d1466', '#000000',
          // Hindu religious colors
          '#FF6B35', '#F7931E', '#FFD23F', '#06FFA5', '#4D9DE0', '#E15554', '#3BB273',
          '#FF9F1C', '#2EC4B6', '#E71D36', '#011627', '#FDFFFC', '#FF006E', '#FB8500'
        ] }],
        [{ 'background': [
          '#000000', '#e60000', '#ff9900', '#ffff00', '#008a00', '#0066cc', '#9933ff', '#ffffff',
          '#facccc', '#ffebcc', '#ffffcc', '#cce8cc', '#cce0f5', '#ebd6ff', '#bbbbbb',
          '#f06666', '#ffc266', '#ffff66', '#66b966', '#66a3e0', '#c285ff', '#888888',
          '#a10000', '#b26b00', '#b2b200', '#006100', '#0047b2', '#6b24b2', '#444444',
          '#5c0000', '#663d00', '#666600', '#003700', '#002966', '#3d1466', '#000000',
          // Spiritual background colors
          '#FFF8DC', '#F0E68C', '#FFE4B5', '#FFEFD5', '#F5F5DC', '#FAF0E6', '#FDF5E6'
        ] }],
        
        // Headers and text alignment
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'align': [] }],
        
        // Lists and indentation
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'indent': '-1'}, { 'indent': '+1' }],
        
        // Special formatting
        [{ 'script': 'sub'}, { 'script': 'super' }],
        ['blockquote', 'code-block'],
        
        // Media and links
        ['link', 'image', 'video'],
        
        // Cleanup
        ['clean']
      ],
      handlers: {
        // Custom handlers can be added here
      }
    },
    clipboard: {
      matchVisual: false // Improve paste behavior
    }
  };

  // Formats that are allowed
  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet', 'indent',
    'link', 'image', 'video',
    'color', 'background',
    'align', 'script',
    'code-block'
  ];

  if (!mounted) {
    return (
      <div className="border border-gray-300 rounded-lg p-4 min-h-[300px] bg-gray-50">
        <p className="text-gray-500">एडिटर लोड हो रहा है...</p>
      </div>
    );
  }

  // Cast ReactQuill to any to avoid type issues
  const QuillEditor = ReactQuill as any;

  return (
    <div className="react-quill-editor">
      <QuillEditor
        theme="snow"
        value={value}
        onChange={onChange}
        placeholder={placeholder || 'सामग्री यहाँ लिखें...'}
        readOnly={disabled}
        modules={modules}
        formats={formats}
        style={{ minHeight: '300px' }}
      />
      
      <style jsx global>{`
        .react-quill-editor .ql-editor {
          min-height: 300px;
          font-family: 'Noto Sans Devanagari', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          font-size: 16px;
          line-height: 1.6;
        }
        
        .react-quill-editor .ql-editor p {
          margin-bottom: 1em;
        }
        
        .react-quill-editor .ql-editor h1,
        .react-quill-editor .ql-editor h2,
        .react-quill-editor .ql-editor h3,
        .react-quill-editor .ql-editor h4,
        .react-quill-editor .ql-editor h5,
        .react-quill-editor .ql-editor h6 {
          font-weight: bold;
          margin-top: 1.5em;
          margin-bottom: 0.5em;
        }
        
        .react-quill-editor .ql-editor h1 {
          font-size: 2em;
        }
        
        .react-quill-editor .ql-editor h2 {
          font-size: 1.5em;
        }
        
        .react-quill-editor .ql-editor h3 {
          font-size: 1.2em;
        }
        
        .react-quill-editor .ql-editor blockquote {
          border-left: 4px solid #ccc;
          margin: 1.5em 0;
          padding-left: 1em;
          font-style: italic;
        }
        
        .react-quill-editor .ql-editor ul,
        .react-quill-editor .ql-editor ol {
          margin: 1em 0;
          padding-left: 2em;
        }
        
        /* Custom spiritual styling */
        .react-quill-editor .ql-editor .ql-font-hindi {
          font-family: 'Noto Sans Devanagari', 'Mangal', 'Devanagari Sangam MN', sans-serif;
        }
        
        /* Toolbar customization */
        .react-quill-editor .ql-toolbar {
          border-top: 1px solid #ccc;
          border-left: 1px solid #ccc;
          border-right: 1px solid #ccc;
          border-radius: 8px 8px 0 0;
          background: #f8f9fa;
        }
        
        .react-quill-editor .ql-container {
          border-bottom: 1px solid #ccc;
          border-left: 1px solid #ccc;
          border-right: 1px solid #ccc;
          border-radius: 0 0 8px 8px;
        }
        
        .react-quill-editor .ql-picker-label:hover,
        .react-quill-editor .ql-picker-item:hover {
          color: #ff6b35;
        }
        
        .react-quill-editor .ql-active {
          color: #ff6b35 !important;
        }
        
        /* Color picker styling */
        .react-quill-editor .ql-color-picker .ql-picker-options {
          width: 252px;
        }
        
        .react-quill-editor .ql-color-picker .ql-picker-item {
          width: 18px;
          height: 18px;
          margin: 2px;
          border: 1px solid #ccc;
        }
        
        /* Font family options */
        .ql-font-hindi .ql-picker-label::before,
        .ql-font-hindi .ql-picker-item::before {
          content: 'हिंदी';
          font-family: 'Noto Sans Devanagari', sans-serif;
        }
        
        .ql-font-serif .ql-picker-label::before,
        .ql-font-serif .ql-picker-item::before {
          content: 'Serif';
          font-family: Georgia, serif;
        }
        
        .ql-font-monospace .ql-picker-label::before,
        .ql-font-monospace .ql-picker-item::before {
          content: 'Monospace';
          font-family: Monaco, monospace;
        }
        
        /* Enhanced focus states */
        .react-quill-editor .ql-editor:focus {
          outline: 2px solid #ff6b35;
          outline-offset: 2px;
        }
        
        /* Placeholder styling */
        .react-quill-editor .ql-editor.ql-blank::before {
          color: #999;
          font-style: italic;
        }
        
        /* Responsive toolbar */
        @media (max-width: 768px) {
          .react-quill-editor .ql-toolbar {
            font-size: 14px;
          }
          
          .react-quill-editor .ql-editor {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
} 