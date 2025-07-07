import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Library } from "lucide-react";

const samples = [
  { name: "Future Funk Beat 01", key: "Amin", tempo: 120, instrument: "Drums" },
  { name: "Ambient Pad", key: "Cmaj", tempo: 90, instrument: "Synth" },
  { name: "Jazzy Bassline", key: "Dmin", tempo: 110, instrument: "Bass" },
  { name: "Lo-fi Guitar Riff", key: "Fmaj", tempo: 85, instrument: "Guitar" },
  { name: "Tech House Kick", key: "Gmaj", tempo: 128, instrument: "Drums" },
  { name: "Vocal Chop Melody", key: "Cmaj", tempo: 120, instrument: "Vocals" },
];

export default function SampleLibrary() {
  return (
    <Card className="w-full h-full bg-card/70">
      <CardHeader className="flex flex-row items-center gap-2">
        <Library className="w-5 h-5 text-primary"/>
        <CardTitle>Sample Library</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {samples.map((sample, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg border bg-background/50 hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="flex-grow">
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
      </CardContent>
    </Card>
  );
}
