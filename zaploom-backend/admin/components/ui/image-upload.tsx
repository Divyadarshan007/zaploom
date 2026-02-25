'use client';

import { useState } from 'react';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import { Upload, X } from 'lucide-react';
import { uploadAPI, getImageUrl } from '@/lib/api-client';
import { toast } from 'sonner';

interface ImageUploadProps {
    value: string;
    onChange: (value: string) => void;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
}

export function ImageUpload({
    value,
    onChange,
    label,
    placeholder = 'Image URL or upload...',
    disabled = false
}: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const response = await uploadAPI.upload(file);
            const path = response.path || response.url || response.message?.url;
            if (path) {
                // Ensure we store a relative path if it's from our backend
                const pathToStore = path.startsWith('http') ? new URL(path).pathname : path;
                onChange(pathToStore);
                toast.success('Image uploaded successfully');
            } else {
                toast.error('Upload failed: No path returned');
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Upload failed');
        } finally {
            setUploading(false);
            // Reset the input value so the same file can be uploaded again if needed
            e.target.value = '';
        }
    };

    return (
        <div className="space-y-4 w-full">
            {label && <Label>{label}</Label>}
            <div className="flex items-center gap-4">
                {value && (
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border bg-muted">
                        <img
                            src={getImageUrl(value) || ''}
                            alt="Preview"
                            className="h-full w-full object-cover"
                        />
                        <button
                            type="button"
                            onClick={() => onChange('')}
                            className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 hover:opacity-80"
                        >
                            <X className="h-3 w-3" />
                        </button>
                    </div>
                )}
                <div className="flex-1 flex gap-2">
                    <Input
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={placeholder}
                        disabled={disabled || uploading}
                        className="flex-1"
                    />
                    <div className="relative">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleUpload}
                            disabled={disabled || uploading}
                            className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                            title="Upload image"
                        />
                        <Button
                            type="button"
                            variant="outline"
                            disabled={disabled || uploading}
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            {uploading ? '...' : 'Upload'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
