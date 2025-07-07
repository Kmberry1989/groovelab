"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Waves } from "lucide-react";

const EffectControl = ({ name, isEnabled, onToggle, level, onLevelChange }: {
  name: string;
  isEnabled: boolean;
  onToggle: (enabled: boolean) => void;
  level: number;
  onLevelChange: (level: number) => void;
}) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between">
      <Label htmlFor={`${name}-enable`} className="font-medium text-primary-foreground/90">{name}</Label>
      <Switch id={`${name}-enable`} checked={isEnabled} onCheckedChange={onToggle} />
    </div>
    {isEnabled && (
      <div className="grid gap-2">
        <Label htmlFor={`${name}-level`} className="text-xs text-muted-foreground">Mix</Label>
        <div className="flex items-center gap-2">
          <Slider
            id={`${name}-level`}
            min={0}
            max={100}
            step={1}
            value={[level]}
            onValueChange={(value) => onLevelChange(value[0])}
          />
          <span className="text-xs font-mono w-8 text-right">{level}%</span>
        </div>
      </div>
    )}
  </div>
)

export default function AudioEffects() {
  const [reverb, setReverb] = useState({ enabled: true, level: 30 });
  const [echo, setEcho] = useState({ enabled: false, level: 50 });
  const [distortion, setDistortion] = useState({ enabled: true, level: 15 });

  return (
    <Card className="w-full h-full bg-card/70">
      <CardHeader className="flex flex-row items-center gap-2">
        <Waves className="w-5 h-5 text-primary" />
        <CardTitle>Audio Effects</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <EffectControl
          name="Reverb"
          isEnabled={reverb.enabled}
          onToggle={(enabled) => setReverb(prev => ({ ...prev, enabled }))}
          level={reverb.level}
          onLevelChange={(level) => setReverb(prev => ({ ...prev, level }))}
        />
        <EffectControl
          name="Echo"
          isEnabled={echo.enabled}
          onToggle={(enabled) => setEcho(prev => ({ ...prev, enabled }))}
          level={echo.level}
          onLevelChange={(level) => setEcho(prev => ({ ...prev, level }))}
        />
        <EffectControl
          name="Distortion"
          isEnabled={distortion.enabled}
          onToggle={(enabled) => setDistortion(prev => ({ ...prev, enabled }))}
          level={distortion.level}
          onLevelChange={(level) => setDistortion(prev => ({ ...prev, level }))}
        />
      </CardContent>
    </Card>
  );
}
