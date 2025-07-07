import Header from '@/components/groovelab/header';
import Mixer from '@/components/groovelab/mixer';
import AudioEffects from '@/components/groovelab/audio-effects';
import DrumMachine from '@/components/groovelab/drum-machine';
import VirtualInstrument from '@/components/groovelab/virtual-instrument';
import SampleLibrary from '@/components/groovelab/sample-library';
import AiSuggestions from '@/components/groovelab/ai-suggestions';
import DjTurntable from '@/components/groovelab/dj-turntable';
import Notepad from '@/components/groovelab/notepad';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function GrooveLabPage() {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body overflow-hidden">
      <Header />
      <main className="flex-1 p-4 overflow-hidden bg-background">
        <ScrollArea className="h-full w-full rounded-md border">
          <div className="flex w-max p-4 space-x-4">
            {/* Channel 1: Mixer & Effects */}
            <div className="flex flex-col space-y-4 w-[380px] shrink-0">
              <Mixer />
              <AudioEffects />
            </div>

            {/* Channel 2: Drum Machine */}
            <div className="flex flex-col space-y-4 w-[650px] shrink-0">
              <DrumMachine />
            </div>
            
            {/* Channel 3: Virtual Instrument */}
            <div className="flex flex-col space-y-4 w-[650px] shrink-0">
              <VirtualInstrument />
            </div>

            {/* Channel 4: Library & AI */}
            <div className="flex flex-col space-y-4 w-[420px] shrink-0">
              <SampleLibrary />
              <AiSuggestions />
            </div>
            
            {/* Channel 5: Utilities */}
            <div className="flex flex-col space-y-4 w-[380px] shrink-0">
              <DjTurntable />
              <Notepad />
            </div>
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </main>
    </div>
  );
}
