'use client';

import { useRef } from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import Cookies from 'js-cookie';

interface CKEditorComponentProps {
  value: string;
  onChange: (data: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Remount editor when switching posts (e.g. id or 'new'). Ensures initial data is used. */
  editorKey?: string;
}

class CustomUploadAdapter {
  loader: any;
  url: string;
  token: string;

  constructor(loader: any, url: string, token: string) {
    this.loader = loader;
    this.url = url;
    this.token = token;
  }

  upload() {
    return this.loader.file.then(
      (file: File) =>
        new Promise((resolve, reject) => {
          const body = new FormData();
          body.append('file', file);

          fetch(this.url, {
            method: 'POST',
            body,
            headers: {
              'Authorization': `Bearer ${this.token}`,
            },
          })
            .then((res) => res.json())
            .then((res) => {
              if (res.url) {
                resolve({ default: res.url });
              } else if (res.data && res.data.url) {
                resolve({ default: res.data.url });
              } else {
                reject(res.message || 'Upload failed');
              }
            })
            .catch((err) => reject(err.message || 'Upload failed'));
        })
    );
  }

  abort() { }
}

function CustomUploadAdapterPlugin(editor: any) {
  editor.plugins.get('FileRepository').createUploadAdapter = (loader: any) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
    return new CustomUploadAdapter(loader, `${API_URL}/common/upload`, Cookies.get('auth_token') || '');
  };
}

/**
 * Uses initial `value` only for data. Updates flow out via onChange only.
 * Prevents controlled-data overwriting when applying headers/formatting.
 */
export function CKEditorComponent({
  value,
  onChange,
  placeholder = 'Start typing...',
  disabled = false,
  editorKey,
}: CKEditorComponentProps) {
  const initialData = useRef<string | null>(null);
  if (initialData.current === null) initialData.current = value;

  return (
    <div className="ckeditor-wrapper" key={editorKey}>
      <CKEditor
        editor={ClassicEditor as any}
        data={initialData.current}
        config={{
          placeholder,
          extraPlugins: [CustomUploadAdapterPlugin],
          toolbar: {
            items: [
              'heading',
              '|',
              'bold',
              'italic',
              'link',
              '|',
              'bulletedList',
              'numberedList',
              '|',
              'blockQuote',
              'uploadImage',
              'mediaEmbed',
              '|',
              'undo',
              'redo',
            ],
          },
          mediaEmbed: {
            previewsInData: true,
            extraProviders: [
              {
                name: 'youtube-shorts',
                url: /^https?:\/\/(?:www\.)?youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/,
                html: (match: any) => {
                  const id = match[1];
                  return (
                    '<div style="position: relative; padding-bottom: 100%; height: 0; padding-bottom: 56.25%;">' +
                    '<iframe src="https://www.youtube.com/embed/' +
                    id +
                    '" ' +
                    'style="position: absolute; width: 100%; height: 100%; top: 0; left: 0;" ' +
                    'frameborder="0" allow="autoplay; encrypted-media" allowfullscreen>' +
                    '</iframe>' +
                    '</div>'
                  );
                },
              },
            ],
          },
          image: {
            toolbar: [
              'imageStyle:inline',
              'imageStyle:block',
              'imageStyle:side',
              '|',
              'toggleImageCaption',
            ],
          },
          list: {
            properties: {
              styles: true,
              startIndex: true,
              reversed: true,
            },
          },
        }}
        onChange={(_event: unknown, editor: { getData: () => string }) => {
          onChange(editor.getData());
        }}
        disabled={disabled}
      />
      <style jsx global>{`
        .ckeditor-wrapper .ck-editor__editable {
          min-height: 300px;
        }
        .ckeditor-wrapper .ck-content {
          min-height: 300px;
        }
        .ckeditor-wrapper .ck-content h1 {
          font-size: 1.875rem;
          font-weight: 700;
          margin: 0.75em 0 0.5em;
          line-height: 1.2;
        }
        .ckeditor-wrapper .ck-content h2 {
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0.75em 0 0.5em;
          line-height: 1.3;
        }
        .ckeditor-wrapper .ck-content h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 0.5em 0 0.25em;
          line-height: 1.4;
        }
        .ckeditor-wrapper .ck-content h4 {
          font-size: 1.15rem;
          font-weight: 700;
          color: #1a1a1a;
          border-left: 4px solid #4f46e5;
          padding-left: 15px;
          margin: 1em 0 0.5em !important;
          line-height: 1.4;
        }
        .ckeditor-wrapper .ck-content ul,
        .ckeditor-wrapper .ck-content ol {
          margin: 0.75em 0;
          padding-left: 1.5em;
        }
        .ckeditor-wrapper .ck-content ul {
          list-style-type: disc;
        }
        .ckeditor-wrapper .ck-content ol {
          list-style-type: decimal;
        }
        .ckeditor-wrapper .ck-content li {
          margin: 0.25em 0;
          line-height: 1.6;
        }
        .ckeditor-wrapper .ck-content li p {
          margin: 0;
        }
        .ckeditor-wrapper .ck-content figure.image {
          margin: 1em 0;
        }
        .ckeditor-wrapper .ck-content figure.image img {
          max-width: 100%;
          height: auto;
          display: block;
        }
        .ckeditor-wrapper .ck-content figure.image.image-style-block,
        .ckeditor-wrapper .ck-content figure.image.image-style-align-center {
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }
        .ckeditor-wrapper .ck-content figure.image.image-style-align-left,
        .ckeditor-wrapper .ck-content figure.image.image-style-side {
          float: left;
          margin-right: 1em;
          margin-bottom: 0.5em;
        }
        .ckeditor-wrapper .ck-content figure.image.image-style-align-right {
          float: right;
          margin-left: 1em;
          margin-bottom: 0.5em;
        }
      `}</style>
    </div>
  );
}
