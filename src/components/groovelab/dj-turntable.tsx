"use client";

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Disc, SlidersHorizontal } from 'lucide-react';
import { cn } from "@/lib/utils";

export default function DjTurntable() {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const platterRef = useRef<SVGGElement>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !platterRef.current) return;
    const { movementX, movementY } = e;
    setRotation(prev => prev + (movementX - movementY) * 1.5);
  };

  return (
    <Card className="w-full h-full bg-card/70 overflow-hidden">
      <CardHeader className="flex flex-row items-center gap-2">
        <Disc className="w-5 h-5 text-primary" />
        <CardTitle>DJ Turntable</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <svg viewBox="0 0 300 300" className="w-full max-w-[250px] aspect-square">
          {/* Base */}
          <rect x="10" y="10" width="280" height="280" rx="15" fill="hsl(var(--muted))" />
          <rect x="20" y="20" width="260" height="260" rx="10" fill="hsl(var(--background))" />
          
          {/* Platter */}
          <g
            ref={platterRef}
            transform={`rotate(${rotation} 150 150)`}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerMove={handlePointerMove}
            className={cn("cursor-grab", isDragging && "cursor-grabbing")}
          >
            <circle cx="150" cy="150" r="120" fill="#222" />
            <circle cx="150" cy="150" r="115" stroke="hsl(var(--border))" strokeWidth="2" fill="none" />
            
            {/* Grooves */}
            {Array.from({ length: 40 }).map((_, i) => (
              <circle key={i} cx="150" cy="150" r={40 + i * 1.8} stroke="#333" strokeWidth="0.5" fill="none" />
            ))}

            {/* Label */}
            <circle cx="150" cy="150" r="35" fill="hsl(var(--primary))" />
            <circle cx="150" cy="150" r="33" fill="hsl(var(--primary-foreground))" stroke="hsl(var(--primary))" strokeWidth="2" />
            <text x="150" y="155" textAnchor="middle" fill="hsl(var(--primary))" fontSize="12" fontWeight="bold">GrooveLab</text>

            {/* Indicator */}
            <circle cx="150" cy="60" r="5" fill="hsl(var(--accent))" />
          </g>

          {/* Spindle */}
          <circle cx="150" cy="150" r="7" fill="#555" />
          <circle cx="150" cy="150" r="2" fill="#999" />

          {/* Tonearm */}
          <g transform="rotate(25 250 250)">
            <circle cx="250" cy="250" r="10" fill="hsl(var(--muted-foreground))" />
            <rect x="140" y="247" width="110" height="6" rx="3" fill="hsl(var(--muted-foreground))" />
            <rect x="135" y="242" width="15" height="16" rx="3" fill="hsl(var(--muted-foreground))" />
          </g>
        </svg>
      </CardContent>
    </Card>
  );
}
