export type AnalysisResult = {
  ai_score: number; // Probability (0-1) of being AI-generated/manipulated
  digital_trust_score: number; // Overall trust score (0-100)
  verdict: 'Likely Human' | 'Likely Manipulated';
  ela_image_url: string;
  metadata: {
    camera: string | null;
    software: string | null;
    created_at: string | null;
    gps: {
      latitude: number;
      longitude: number;
    } | null;
  };
  reverse_results: {
    title: string;
    url: string;
    first_seen: string;
  }[];
};
