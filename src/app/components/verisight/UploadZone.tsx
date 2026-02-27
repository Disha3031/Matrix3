'use client';

import { useState, useCallback, DragEvent, useRef } from 'react';
import { UploadCloud, FileImage } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type UploadZoneProps = {
  onImageUpload: (file: File) => void;
};

const UploadZone = ({ onImageUpload }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: DragEvent<HTMLDivElement>) => {
    handleDrag(e);
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, [handleDrag]);
  
  const handleDragOut = useCallback((e: DragEvent<HTMLDivElement>) => {
    handleDrag(e);
    setIsDragging(false);
  }, [handleDrag]);
  
  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    handleDrag(e);
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onImageUpload(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, [handleDrag, onImageUpload]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
        onImageUpload(e.target.files[0]);
    }
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };
  
  return (
    <div
      className={cn(
        "relative w-full h-[60vh] max-h-[500px] flex flex-col justify-center items-center p-8 border-2 border-dashed rounded-xl transition-all duration-300",
        isDragging ? "border-primary bg-primary/10 shadow-glow-primary" : "border-muted hover:border-primary/50"
      )}
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <div className="text-center flex flex-col items-center">
        <div className="relative w-24 h-24 mb-6">
            <UploadCloud className={cn("absolute inset-0 m-auto w-16 h-16 transition-all duration-300", isDragging ? "text-primary scale-110 opacity-0" : "text-muted-foreground scale-100 opacity-100")} />
            <FileImage className={cn("absolute inset-0 m-auto w-16 h-16 text-primary transition-all duration-300", isDragging ? "scale-100 opacity-100" : "scale-90 opacity-0")} />
        </div>
        
        <h2 className="text-2xl font-bold mb-2">
            {isDragging ? "Drop it like it's hot!" : "Drag & Drop Image Here"}
        </h2>
        <p className="text-muted-foreground mb-6">
          or click below to select a file from your device
        </p>
        <Button onClick={openFilePicker} size="lg" variant="outline" className="bg-background hover:bg-primary/10 hover:text-primary">
          Select File
        </Button>
        <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
        />
      </div>
    </div>
  );
};

export default UploadZone;
