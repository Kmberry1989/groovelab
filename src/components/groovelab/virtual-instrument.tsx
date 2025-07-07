"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Piano } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useState } from "react";

const numSteps = 16;
const numNotes = 12; // One octave

const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export default function VirtualInstrument() {
  const [grid, setGrid] = useState(() =>
    Array(numNotes).fill(null).map(() => Array(numSteps).fill(false))
  );

  const toggleStep = (noteIndex: number, stepIndex: number) => {
    const newGrid = grid.map(row => [...row]);
    newGrid[noteIndex][stepIndex] = !newGrid[noteIndex][stepIndex];
    setGrid(newGrid);
  };

  const isBlackKey = (noteIndex: number) => {
    const note = (numNotes - 1 - noteIndex) % 12;
    return [1, 3, 6, 8, 10].includes(note);
  };

  return (
    <Card className="w-full h-full bg-card/70">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Piano className="w-5 h-5 text-primary"/>
          <CardTitle>Virtual Instrument</CardTitle>
        </div>
        <Select defaultValue="piano">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Instrument" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="piano">Grand Piano</SelectItem>
            <SelectItem value="bass">Bass Guitar</SelectItem>
            <SelectItem value="acoustic">Acoustic Guitar</SelectItem>
            <SelectItem value="electric">Electric Guitar</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="flex gap-2">
        <div className="grid grid-rows-12">
            {grid.map((_, noteIndex) => (
                <div key={noteIndex} className={cn("h-full w-8 text-xs flex items-center justify-center rounded-l-sm", isBlackKey(noteIndex) ? "bg-gray-800 text-white" : "bg-gray-300 text-black")}>
                    {noteNames[(numNotes-1-noteIndex)%12]}
                </div>
            ))}
        </div>
        <div className="flex-grow grid grid-cols-16 grid-rows-12 gap-px bg-muted/30 p-px rounded-r-md">
           {grid.map((row, noteIndex) => 
            row.map((isActive, stepIndex) => (
              <button
                key={`${noteIndex}-${stepIndex}`}
                onClick={() => toggleStep(noteIndex, stepIndex)}
                className={cn(
                  'w-full h-full rounded-sm transition-colors',
                  isActive ? 'bg-primary' : (isBlackKey(noteIndex) ? 'bg-background/80 hover:bg-muted/60' : 'bg-background/50 hover:bg-muted/80'),
                )}
              />
            ))
           )}
        </div>
      </CardContent>
    </Card>
  )
}
