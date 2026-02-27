'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { AnalysisResult } from '@/lib/types';
import { Globe, Link as LinkIcon } from 'lucide-react';

type ReverseResultsProps = {
  results: AnalysisResult['reverse_results'];
};

const ReverseResults = ({ results }: ReverseResultsProps) => {
  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="text-glow-primary">Reverse Image Search</CardTitle>
      </CardHeader>
      <CardContent>
        {results && results.length > 0 ? (
          <ScrollArea className="h-72">
            <div className="space-y-4 pr-4">
              {results.map((result, index) => (
                <a
                  key={index}
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 rounded-lg bg-background/50 hover:bg-primary/10 border border-transparent hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold truncate text-foreground group-hover:text-primary transition-colors">
                      {result.title}
                    </h4>
                    <LinkIcon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors ml-2 flex-shrink-0" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                    <Globe className="w-3 h-3" />
                    <span>{result.first_seen}</span>
                  </p>
                </a>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center text-muted-foreground">
            <Globe className="w-10 h-10 mb-2" />
            <p>No matches found on the web.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ReverseResults;
