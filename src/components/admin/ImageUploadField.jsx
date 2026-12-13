'use client';

import { useRef, useState } from 'react';
import { ImageIcon, Link2, Loader2, UploadCloud, X } from 'lucide-react';

const MAX_BYTES = 10 * 1024 * 1024;
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'];

/**
 * Cover-image field. Files go straight from the browser to Cloudinary using a
 * signature issued by /api/admin/upload-signature, so the API secret stays on
 * the server and large images never hit a serverless function body limit.
 * A plain URL can still be pasted instead.
 */
export default function ImageUploadField({ value, onChange, label = 'Cover image', folder }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);

  const upload = async (file) => {
    setError('');
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setError('Use a JPEG, PNG, WebP, AVIF or GIF image.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('That image is larger than 10 MB. Compress it first.');
      return;
    }

    setUploading(true);
    try {
      const signatureResponse = await fetch('/api/admin/upload-signature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(folder ? { folder } : {}),
      });
      const signature = await signatureResponse.json().catch(() => ({}));
      if (!signatureResponse.ok) {
        setError(signature.error || 'Could not start the upload.');
        return;
      }

      const form = new FormData();
      form.append('file', file);
      form.append('api_key', signature.apiKey);
      form.append('timestamp', String(signature.timestamp));
      form.append('folder', signature.folder);
      form.append('signature', signature.signature);

      const uploadResponse = await fetch(signature.uploadUrl, { method: 'POST', body: form });
      const result = await uploadResponse.json().catch(() => ({}));
      if (!uploadResponse.ok || !result.secure_url) {
        setError(result?.error?.message || 'Cloudinary rejected the upload.');
        return;
      }
      onChange(result.secure_url);
    } catch {
      setError('The upload failed. Check your connection and try again.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-neutral-800">{label}</label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          upload(e.dataTransfer.files?.[0]);
        }}
        className={`mt-2 overflow-hidden rounded-xl border-2 border-dashed transition ${
          dragging ? 'border-red-400 bg-red-50' : 'border-neutral-200 bg-neutral-50'
        }`}
      >
        {value ? (
          <div className="relative">
            {/* A plain <img> keeps the editor free of next/image host config
                while an editor pastes arbitrary URLs. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Cover preview"
              className="h-48 w-full bg-neutral-100 object-cover"
              onError={() => setError('That image URL could not be loaded.')}
            />
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute right-3 top-3 rounded-full bg-neutral-950/70 p-1.5 text-white transition hover:bg-neutral-950"
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
            <ImageIcon className="h-7 w-7 text-neutral-300" />
            <p className="text-sm text-neutral-500">
              Drop an image here, or paste a URL below
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 border-t border-neutral-200 bg-white px-3 py-2.5">
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED.join(',')}
            className="hidden"
            onChange={(e) => upload(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-700 transition hover:border-neutral-400 disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <UploadCloud className="h-3.5 w-3.5" />
            )}
            {uploading ? 'Uploading…' : 'Upload to Cloudinary'}
          </button>

          <div className="relative min-w-[200px] flex-1">
            <Link2 className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
            <input
              type="url"
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://res.cloudinary.com/…"
              className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2 pl-8 pr-2.5 text-xs outline-none transition focus:border-neutral-400 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
