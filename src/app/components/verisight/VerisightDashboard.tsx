'use client';

import type { AnalysisResult } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import ScoreGauge from './ScoreGauge';
import MetadataCard from './MetadataCard';
import ImageComparison from './ImageComparison';
import ReverseResults from './ReverseResults';

type VerisightDashboardProps = {
  result: AnalysisResult;
  originalImage: string;
  onReset: () => void;
};

const VerisightDashboard = ({ result, originalImage, onReset }: VerisightDashboardProps) => {
  const isManipulated = result.verdict === 'Likely Manipulated';

  return (
    <div className="w-full space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <h2 className="text-2xl md:text-3xl font-bold">Analysis Report</h2>
            <Button onClick={onReset} variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                Analyze Another Image
            </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-1 space-y-6">
                <Card className="glass-card text-center">
                    <CardHeader>
                        <CardTitle className="text-glow-primary">Digital Trust Score</CardTitle>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <ScoreGauge score={result.digital_trust_score} />
                    </CardContent>
                </Card>

                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="text-glow-accent">Verdict</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <Badge variant="outline" className={cn("px-6 py-3 text-xl md:text-2xl font-bold border-2", 
                            isManipulated 
                            ? "border-accent text-accent shadow-glow-accent" 
                            : "border-green-400 text-green-400 shadow-[0_0_24px_rgba(74,222,128,0.5)]"
                        )}>
                            {isManipulated ? <AlertTriangle className="mr-2"/> : <CheckCircle className="mr-2"/>}
                            {result.verdict}
                        </Badge>
                    </CardContent>
                </Card>

                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle>AI Authenticity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                             <div className="flex justify-between text-sm font-medium">
                                <span className={cn(isManipulated ? "text-accent" : "text-primary")}>
                                    {isManipulated ? "Manipulation Probability" : "Human-Made Probability"}
                                </span>
                                <span>{(result.ai_score * 100).toFixed(0)}%</span>
                            </div>
                            <Progress value={result.ai_score * 100} className={cn("[&>div]:bg-primary", isManipulated && "[&>div]:bg-accent")} />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-2 space-y-6">
                <ImageComparison originalUrl={originalImage} elaUrl={result.ela_image_url} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <MetadataCard metadata={result.metadata} />
                    <ReverseResults results={result.reverse_results} />
                </div>
            </div>
        </div>
    </div>
  );
};

export default VerisightDashboard;
