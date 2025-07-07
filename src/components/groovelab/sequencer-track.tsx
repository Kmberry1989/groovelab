"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface SequencerTrackProps {
  title: string;
}

export default function SequencerTrack({ title }: SequencerTrackProps) {
  const [volume, setVolume] = useState(75);
  const [pan, setPan] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSolo, setIsSolo] = useState(false);

  return (
    <div className="p-3 rounded-lg border bg-background/50">
      <h3 className="font-semibold text-primary-foreground/90 truncate mb-3">{title}</h3>
      <div className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor={`volume-${title}`} className="text-xs text-muted-foreground">Volume</Label>
          <div className="flex items-center gap-2">
            <Slider
              id={`volume-${title}`}
              min={0}
              max={100}
              step={1}
              value={[volume]}
              onValueChange={(value) => setVolume(value[0])}
              className="w-full"
            />
            <span className="text-xs font-mono w-8 text-right">{volume}</span>
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`pan-${title}`} className="text-xs text-muted-foreground">Pan</Label>
           <div className="flex items-center gap-2">
            <Slider
              id={`pan-${title}`}
              min={-100}
              max={100}
              step={1}
              value={[pan]}
              onValueChange={(value) => setPan(value[0])}
              className="w-full"
            />
            <span className="text-xs font-mono w-8 text-right">{pan > 0 ? `R${pan}` : pan < 0 ? `L${Math.abs(pan)}` : 'C'}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant={isMuted ? "destructive" : "outline"}
            size="sm"
            onClick={() => setIsMuted(!isMuted)}
            className="flex-1"
          >
            Mute
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSolo(!isSolo)}
            className={cn("flex-1", isSolo && "bg-accent text-accent-foreground")}
          >
            Solo
          </Button>
        </div>
      </div>
    </div>
  );
}
