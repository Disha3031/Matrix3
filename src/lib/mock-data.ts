import type { AnalysisResult } from './types';
import { PlaceHolderImages } from './placeholder-images';

const elaImage = PlaceHolderImages.find(img => img.id === 'ela-placeholder');

export const mockAnalysisResult: AnalysisResult = {
  ai_score: 0.88,
  digital_trust_score: 24,
  verdict: 'Likely Manipulated',
  ela_image_url: elaImage?.imageUrl || 'https://picsum.photos/seed/ela/800/600',
  metadata: {
    camera: 'SM-G998U1',
    software: 'Adobe Photoshop 23.5 (Windows)',
    created_at: '2023-10-27T10:30:00Z',
    gps: {
      latitude: 34.052235,
      longitude: -118.243683,
    },
  },
  reverse_results: [
    {
      title: 'Contest-winning photo was AI-generated, photographer admits',
      url: '#',
      first_seen: 'news.artnet.com',
    },
    {
      title: 'The best AI image generators in 2024',
      url: '#',
      first_seen: 'creativebloq.com',
    },
    {
      title: 'How to Spot an AI-Generated Image - PCMag',
      url: '#',
      first_seen: 'pcmag.com',
    },
  ],
};
