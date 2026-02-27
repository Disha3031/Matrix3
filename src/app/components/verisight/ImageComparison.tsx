'use client';

import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useState, useRef, MouseEvent } from 'react';

type ImageComparisonProps = {
  originalUrl: string;
  elaUrl: string;
};

const ZoomableImage = ({ src, alt, title }: { src: string; alt: string, title: string }) => {
  const [zoom, setZoom] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setPosition({ x, y });
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-center font-medium text-lg mb-2 text-muted-foreground">{title}</h3>
      <div
        ref={containerRef}
        className="relative w-full aspect-video overflow-hidden rounded-md border-2 border-transparent transition-all duration-300 hover:border-primary shadow-lg"
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={handleMouseMove}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain transition-transform duration-300 ease-in-out"
          style={{
            transform: zoom ? 'scale(2)' : 'scale(1)',
            transformOrigin: `${position.x}% ${position.y}%`,
          }}
          unoptimized
        />
      </div>
    </div>
  );
};


const ImageComparison = ({ originalUrl, elaUrl }: ImageComparisonProps) => {
  return (
    <Card className="glass-card col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-glow-primary">Visual Analysis</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ZoomableImage src={originalUrl} alt="Original uploaded image" title="Original Image" />
        <ZoomableImage src={elaUrl} alt="Error Level Analysis image" title="Error Level Analysis (ELA)" />
      </CardContent>
    </Card>
  );
};

export default ImageComparison;
