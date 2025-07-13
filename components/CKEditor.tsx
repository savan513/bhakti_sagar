'use client';

import { useEffect, useRef } from 'react';

interface CKEditorProps {
  value: string;
  onChange: (data: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function CKEditor({ value, onChange, placeholder, disabled }: CKEditorProps) {
  const editorRef = useRef<any>(null);
  const isLoadingRef = useRef(false);

  useEffect(() => {
    const loadEditor = async () => {
      if (isLoadingRef.current || editorRef.current) return;
      isLoadingRef.current = true;

      try {
        const { default: ClassicEditor } = await import('@ckeditor/ckeditor5-build-classic');
        
        if (editorRef.current) return;

        const editor = await ClassicEditor.create(document.querySelector('#editor') as HTMLElement, {
          placeholder: placeholder || 'सामग्री यहाँ लिखें...',
          toolbar: [
            'heading',
            '|',
            'bold',
            'italic',
            'underline',
            '|',
            'bulletedList',
            'numberedList',
            '|',
            'outdent',
            'indent',
            '|',
            'blockQuote',
            'insertTable',
            'link',
            '|',
            'undo',
            'redo'
          ],
          heading: {
            options: [
              { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
              { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
              { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
              { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' }
            ]
          },
          table: {
            contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells']
          },
          link: {
            addTargetToExternalLinks: true
          }
        });

        editor.setData(value);
        
        editor.model.document.on('change:data', () => {
          const data = editor.getData();
          onChange(data);
        });

        if (disabled) {
          editor.enableReadOnlyMode('disabled');
        }

        editorRef.current = editor;
      } catch (error) {
        console.error('Error loading CKEditor:', error);
      } finally {
        isLoadingRef.current = false;
      }
    };

    loadEditor();

    return () => {
      if (editorRef.current) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (editorRef.current && editorRef.current.getData() !== value) {
      editorRef.current.setData(value);
    }
  }, [value]);

  useEffect(() => {
    if (editorRef.current) {
      if (disabled) {
        editorRef.current.enableReadOnlyMode('disabled');
      } else {
        editorRef.current.disableReadOnlyMode('disabled');
      }
    }
  }, [disabled]);

  return (
    <div className="ck-editor-wrapper">
      <div id="editor" style={{ minHeight: '300px' }}></div>
      <style jsx global>{`
        .ck-editor__editable {
          min-height: 300px;
          font-family: 'Noto Sans Devanagari', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          font-size: 16px;
          line-height: 1.6;
        }
        .ck-editor__editable p {
          margin-bottom: 1em;
        }
        .ck-editor__editable h1,
        .ck-editor__editable h2,
        .ck-editor__editable h3 {
          font-weight: bold;
          margin-top: 1.5em;
          margin-bottom: 0.5em;
        }
        .ck-editor__editable h1 {
          font-size: 2em;
        }
        .ck-editor__editable h2 {
          font-size: 1.5em;
        }
        .ck-editor__editable h3 {
          font-size: 1.2em;
        }
        .ck-editor__editable blockquote {
          border-left: 4px solid #ccc;
          margin: 1.5em 0;
          padding-left: 1em;
          font-style: italic;
        }
        .ck-editor__editable ul,
        .ck-editor__editable ol {
          margin: 1em 0;
          padding-left: 2em;
        }
        .ck-editor__editable table {
          border-collapse: collapse;
          margin: 1em 0;
          width: 100%;
        }
        .ck-editor__editable table td,
        .ck-editor__editable table th {
          border: 1px solid #ddd;
          padding: 0.5em;
        }
        .ck-editor__editable table th {
          background-color: #f5f5f5;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
} 