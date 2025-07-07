"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2 } from "lucide-react";
import { suggestSamples, type SuggestSamplesInput, type SuggestSamplesOutput } from '@/ai/flows/suggest-samples';

const currentSamples: SuggestSamplesInput['currentSamples'] = [
  { name: "Future Funk Beat 01", key: "Amin", tempo: 120, instrument: "Drums" },
  { name: "Vocal Chop Melody", key: "Cmaj", tempo: 120, instrument: "Vocals" },
];

export default function AiSuggestions() {
  const [suggestedSamplesState, setSuggestedSamplesState] = useState<SuggestSamplesOutput['suggestedSamples']>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSuggest = async () => {
    setIsLoading(true);
    setSuggestedSamplesState([]);
    try {
      const result = await suggestSamples({ currentSamples });
      setSuggestedSamplesState(result.suggestedSamples);
    } catch (error) {
      console.error("Failed to get suggestions:", error);
      // Here you would typically show a toast notification
    }
    setIsLoading(false);
  };

  return (
    <Card className="w-full h-full bg-card/70">
      <CardHeader className="flex flex-row items-center gap-2">
        <Sparkles className="w-5 h-5 text-primary"/>
        <CardTitle>AI Sample Suggestions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-medium mb-2 text-muted-foreground">Current Samples</h4>
          <div className="space-y-2">
            {currentSamples.map((sample, index) => (
               <div key={index} className="flex items-center justify-between p-2 rounded-md border bg-background/30 text-xs">
                 <p className="font-medium text-primary-foreground/80">{sample.name}</p>
                 <p className="text-muted-foreground">{sample.instrument}</p>
               </div>
            ))}
          </div>
        </div>
        
        <Button onClick={handleSuggest} disabled={isLoading} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {isLoading ? 'Thinking...' : 'Get Suggestions'}
        </Button>

        {isLoading && (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-background/50 animate-pulse">
                <div className="h-4 bg-muted rounded w-2/3"></div>
              </div>
            ))}
          </div>
        )}
        
        {suggestedSamplesState.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2 text-muted-foreground">Suggestions</h4>
            <div className="space-y-2">
              {suggestedSamplesState.map((sample, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border bg-background/50 hover:bg-muted/50 transition-colors cursor-pointer">
                  <div>
                    <p className="font-medium text-primary-foreground/90">{sample.name}</p>
                    <p className="text-xs text-muted-foreground">{sample.instrument}</p>
                  </div>
                  <div className="flex gap-2 text-xs">
                    <Badge variant="secondary">{sample.key}</Badge>
                    <Badge variant="secondary">{sample.tempo} BPM</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
