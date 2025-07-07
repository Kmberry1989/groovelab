"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Drum } from "lucide-react";

const drumSounds = [
  { name: 'Kick', key: 'K' },
  { name: 'Snare', key: 'S' },
  { name: 'Hi-Hat (C)', key: 'HC' },
  { name: 'Hi-Hat (O)', key: 'HO' },
  { name: 'Tom 1', key: 'T1' },
  { name: 'Tom 2', key: 'T2' },
  { name: 'Crash', key: 'CR' },
  { name: 'Ride', key: 'RD' },
];

const numSteps = 16;

export default function DrumMachine() {
  const [grid, setGrid] = useState(() =>
    Array(drumSounds.length).fill(null).map(() => Array(numSteps).fill(false))
  );
  const [activeStep, setActiveStep] = useState(0);

  const toggleStep = (drumIndex: number, stepIndex: number) => {
    const newGrid = grid.map(row => [...row]);
    newGrid[drumIndex][stepIndex] = !newGrid[drumIndex][stepIndex];
    setGrid(newGrid);
  };

  // This would be driven by a transport control in a real app
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setActiveStep(prev => (prev + 1) % numSteps);
  //   }, 125); // 120 BPM
  //   return () => clearInterval(interval);
  // }, []);

  return (
    <Card className="w-full h-full bg-card/70">
      <CardHeader className="flex flex-row items-center gap-2">
        <Drum className="w-5 h-5 text-primary"/>
        <CardTitle>Drum Machine</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col lg:flex-row gap-4">
        <div className="flex-grow space-y-1">
          {grid.map((row, drumIndex) => (
            <div key={drumIndex} className="flex items-center gap-2">
              <div className="w-24 text-xs text-right truncate text-muted-foreground">{drumSounds[drumIndex].name}</div>
              <div className="flex-grow grid grid-cols-16 gap-1">
                {row.map((isActive, stepIndex) => (
                  <button
                    key={stepIndex}
                    onClick={() => toggleStep(drumIndex, stepIndex)}
                    className={cn(
                      'w-full aspect-square rounded-sm transition-colors',
                      isActive ? 'bg-primary' : 'bg-background/50 hover:bg-muted/80',
                      stepIndex % 4 === 0 && 'bg-muted/20',
                      isActive && stepIndex % 4 === 0 && 'bg-primary/90',
                      activeStep === stepIndex && 'ring-2 ring-accent'
                    )}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {drumSounds.map((sound) => (
            <Button key={sound.name} variant="outline" className="h-16 text-xs text-center">{sound.name}</Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
