'use client';

import React, { useCallback, useState } from 'react';
import { Upload, X, FileText, Image, AlertCircle } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface FileUploadProps {
    onUpload: (file: File) => void;
    accept?: string;
    maxSize?: number; // en MB
    multiple?: boolean;
    label?: string;
    error?: string;
    className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
    onUpload,
    accept = 'image/*,application/pdf',
    maxSize = 5,
    multiple = false,
    label = 'Subir archivo',
    error,
    className,
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [fileError, setFileError] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const validateFile = (file: File): boolean => {
        const fileSizeMB = file.size / (1024 * 1024);
        if (fileSizeMB > maxSize) {
            setFileError(`El archivo excede el tamaño máximo de ${maxSize}MB`);
            return false;
        }

        const acceptedTypes = accept.split(',').map(t => t.trim());
        const fileType = file.type;
        const fileExt = `.${file.name.split('.').pop()?.toLowerCase()}`;

        const isValidType = acceptedTypes.some(type => {
            if (type.startsWith('.')) {
                return fileExt === type;
            }
            return fileType.match(type.replace('*', '.*'));
        });

        if (!isValidType) {
            setFileError(`Tipo de archivo no permitido. Formatos aceptados: ${accept}`);
            return false;
        }

        setFileError(null);
        return true;
    };

    const handleFile = (file: File) => {
        if (validateFile(file)) {
            setSelectedFile(file);
            onUpload(file);
        }
    };

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) {
            handleFile(files[0]);
        }
    }, []);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleFile(files[0]);
        }
    };

    const handleRemove = () => {
        setSelectedFile(null);
        setFileError(null);
    };

    const getFileIcon = () => {
        if (!selectedFile) return <Upload className="w-8 h-8 text-gray-400" />;
        if (selectedFile.type.startsWith('image/')) {
            return <Image className="w-8 h-8 text-blue-500" />;
        }
        return <FileText className="w-8 h-8 text-orange-500" />;
    };

    return (
        <div className={cn('w-full', className)}>
            {!selectedFile ? (
                <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={cn(
                        'border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer',
                        isDragging
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-300 hover:border-primary-400',
                        error || fileError ? 'border-red-500 bg-red-50' : ''
                    )}
                    onClick={() => document.getElementById('file-upload')?.click()}
                >
                    <div className="flex flex-col items-center gap-3">
                        {getFileIcon()}
                        <div>
                            <p className="text-sm font-medium text-gray-700">{label}</p>
                            <p className="text-xs text-gray-500 mt-1">
                                Arrastra o haz clic para subir
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                                {accept} (máx. {maxSize}MB)
                            </p>
                        </div>
                    </div>
                    <input
                        id="file-upload"
                        type="file"
                        accept={accept}
                        multiple={multiple}
                        onChange={handleFileInput}
                        className="hidden"
                    />
                </div>
            ) : (
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {getFileIcon()}
                            <div>
                                <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">
                                    {selectedFile.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {(selectedFile.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleRemove}
                            className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                        >
                            <X className="w-4 h-4 text-gray-500" />
                        </button>
                    </div>
                </div>
            )}
            
            {(error || fileError) && (
                <div className="mt-2 flex items-center gap-1 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error || fileError}</span>
                </div>
            )}
        </div>
    );
};

FileUpload.displayName = 'FileUpload';
