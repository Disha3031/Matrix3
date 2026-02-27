'use client';

import { useState, useCallback } from 'react';
import type { AnalysisResult } from '@/lib/types';
import { mockAnalysisResult } from '@/lib/mock-data';
import UploadZone from '@/app/components/verisight/UploadZone';
import AnalysisLoader from '@/app/components/verisight/AnalysisLoader';
import VerisightDashboard from '@/app/components/verisight/VerisightDashboard';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Shield, Binary } from 'lucide-react';

export default function Home() {
  const [image, setImage] = useState<{ file: File; previewUrl: string } | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mockMode, setMockMode] = useState(true);
  const { toast } = useToast();

  const handleReset = useCallback(() => {
    setImage(null);
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  }, []);

  const triggerAnalysis = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);

    if (mockMode) {
      setTimeout(() => {
        setAnalysisResult(mockAnalysisResult);
        setIsLoading(false);
      }, 3000);
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred.' }));
        throw new Error(errorData.message || `Server responded with status: ${response.status}`);
      }

      const result: AnalysisResult = await response.json();
      setAnalysisResult(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Analysis failed. Please try again.';
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Analysis Error',
        description: errorMessage,
      });
      handleReset(); // Reset part of the state to allow re-upload
    } finally {
      setIsLoading(false);
    }
  }, [mockMode, toast, handleReset]);

  const handleImageUpload = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Invalid file type. Please upload an image.');
      toast({
        variant: 'destructive',
        title: 'Upload Error',
        description: 'Please upload a valid image file (PNG, JPG, etc.).',
      });
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    setImage({ file, previewUrl });
    triggerAnalysis(file);
  }, [triggerAnalysis, toast]);
  
  return (
    <main className="min-h-screen w-full bg-background text-foreground flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-center w-full mb-8">
          <div className="flex items-center gap-3 mb-4 sm:mb-0">
            <Shield className="w-10 h-10 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold text-glow-primary">
              VeriSight
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <Label htmlFor="mock-mode" className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
              <Binary className="w-4 h-4" />
              <span>Mock Mode</span>
            </Label>
            <Switch
              id="mock-mode"
              checked={mockMode}
              onCheckedChange={setMockMode}
              aria-label="Toggle mock mode"
            />
          </div>
        </header>

        <div className="w-full">
          {isLoading ? (
            <AnalysisLoader />
          ) : analysisResult && image ? (
            <VerisightDashboard 
              result={analysisResult} 
              originalImage={image.previewUrl}
              onReset={handleReset}
            />
          ) : (
            <UploadZone onImageUpload={handleImageUpload} />
          )}
        </div>

        <footer className="text-center text-muted-foreground text-sm mt-12">
          <p>&copy; {new Date().getFullYear()} VeriSight. Built for the hackathon.</p>
        </footer>
      </div>
    </main>
  );
}
