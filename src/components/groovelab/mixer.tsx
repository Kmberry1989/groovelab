import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SequencerTrack from "./sequencer-track";
import { Music } from "lucide-react";

export default function Mixer() {
  return (
    <Card className="w-full h-full bg-card/70">
      <CardHeader className="flex flex-row items-center gap-2">
        <Music className="w-5 h-5 text-primary"/>
        <CardTitle>Mixer</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <SequencerTrack title="Lead Synth" />
        <SequencerTrack title="Rhythm Guitar" />
        <SequencerTrack title="Bassline" />
        <SequencerTrack title="Drums" />
        <SequencerTrack title="Vocals" />
      </CardContent>
    </Card>
  );
}
