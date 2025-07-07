"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Drum, Play, Square, Pause, Volume2, Loader2, Unplug } from "lucide-react";

const instruments = [
    { id: 'kick', name: 'Kick' }, { id: 'snare', name: 'Snare' }, { id: 'rimshot', name: 'Rimshot' },
    { id: 'highTom', name: 'High Tom' }, { id: 'midTom', name: 'Mid Tom' }, { id: 'lowTom', name: 'Low Tom' },
    { id: 'closedHat', name: 'Closed Hat' }, { id: 'openHat', name: 'Open Hat' }, { id: 'crash', name: 'Crash' },
    { id: 'ride', name: 'Ride' }, { id: 'splash', name: 'Splash' }
];
const numSteps = 16;
const numInstruments = instruments.length;

const StepButton = ({ isActive, velocity, onUpdate, onToggle }: {
  isActive: boolean;
  velocity: number;
  onUpdate: (velocity: number) => void;
  onToggle: () => void;
}) => {
    const handlePointerDown = (e: React.PointerEvent) => {
        e.preventDefault();
        const cell = e.currentTarget;
        cell.setPointerCapture(e.pointerId);
        let hasDragged = false;

        const moveHandler = (moveEvent: PointerEvent) => {
            hasDragged = true;
            const rect = cell.getBoundingClientRect();
            const y = moveEvent.clientY - rect.top;
            const newVelocity = Math.max(0.05, Math.min(1.0, 1 - (y / rect.height)));
            onUpdate(newVelocity);
        };

        const upHandler = () => {
            cell.releasePointerCapture(e.pointerId);
            window.removeEventListener('pointermove', moveHandler);
            window.removeEventListener('pointerup', upHandler);
            if (!hasDragged) {
                onToggle();
            }
        };
        window.addEventListener('pointermove', moveHandler);
        window.addEventListener('pointerup', upHandler);
    };

    return (
        <button onPointerDown={handlePointerDown} className="w-full aspect-square rounded-sm bg-background/50 hover:bg-muted/80 relative overflow-hidden focus:outline-none">
            <div
                className="absolute bottom-0 left-0 w-full bg-primary"
                style={{ height: isActive ? `${velocity * 100}%` : '0%', transition: 'height 0.05s ease' }}
            />
        </button>
    );
};

export default function DrumMachine() {
    const ToneRef = useRef<any>(null);
    const [isToneLoaded, setIsToneLoaded] = useState(false);
    const [audioReady, setAudioReady] = useState(false);
    const [toneLoadError, setToneLoadError] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentStep, setCurrentStep] = useState(-1);
    const [sequence, setSequence] = useState(() =>
        Array(numInstruments).fill(null).map(() => Array(numSteps).fill({ active: false, velocity: 0 }))
    );
    const [tempo, setTempo] = useState(120);
    const [kit, setKit] = useState('standard');

    const synthsRef = useRef<{ [key: string]: any }>({});
    const drumBusRef = useRef<any | null>(null);
    const loopRef = useRef<any | null>(null);
    const sequenceRef = useRef(sequence);
    const currentStepRef = useRef(0);

    useEffect(() => {
        const loadTone = async () => {
            try {
                const ToneModule = await import('tone');
                ToneRef.current = ToneModule;
                // Tone is loaded onto the window object by side-effect
                if ((window as any).Tone) {
                    setIsToneLoaded(true);
                } else {
                     throw new Error("Tone.js loaded but not found on window object.");
                }
            } catch (error) {
                console.error("Failed to load Tone.js:", error);
                setToneLoadError(true);
            }
        };
        loadTone();
    }, []);

    useEffect(() => { sequenceRef.current = sequence; }, [sequence]);

    const createSynths = useCallback((selectedKit: string) => {
        if (!isToneLoaded || !drumBusRef.current || !ToneRef.current) return;
        const Tone = ToneRef.current;
        const kitPresets = {
            standard: {
                kick: () => new Tone.MembraneSynth({ pitchDecay: 0.05, octaves: 10, oscillator: { type: "sine" }, envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 1.4, attackCurve: "exponential" } }),
                snare: () => new Tone.NoiseSynth({ noise: { type: 'white' }, envelope: { attack: 0.005, decay: 0.2, sustain: 0 } }),
                rimshot: () => new Tone.MembraneSynth({ pitchDecay: 0.01, octaves: 5, oscillator: { type: "square" }, envelope: { attack: 0.001, decay: 0.1, sustain: 0.01, release: 0.2 } }),
                highTom: () => new Tone.MembraneSynth({ pitchDecay: 0.05, octaves: 4, oscillator: { type: 'sine' }, envelope: { attack: 0.01, decay: 0.2, sustain: 0, release: 0.1 } }),
                midTom: () => new Tone.MembraneSynth({ pitchDecay: 0.05, octaves: 3, oscillator: { type: 'sine' }, envelope: { attack: 0.01, decay: 0.3, sustain: 0, release: 0.1 } }),
                lowTom: () => new Tone.MembraneSynth({ pitchDecay: 0.05, octaves: 2, oscillator: { type: 'sine' }, envelope: { attack: 0.01, decay: 0.4, sustain: 0, release: 0.1 } }),
                closedHat: () => new Tone.MetalSynth({ frequency: 200, envelope: { attack: 0.001, decay: 0.1, release: 0.1 }, harmonicity: 5.1, modulationIndex: 32, resonance: 4000, octaves: 1.5 }),
                openHat: () => new Tone.MetalSynth({ frequency: 200, envelope: { attack: 0.001, decay: 0.5, release: 0.5 }, harmonicity: 5.1, modulationIndex: 32, resonance: 4000, octaves: 1.5 }),
                crash: () => new Tone.MetalSynth({ frequency: 100, envelope: { attack: 0.01, decay: 1.5, release: 1 }, harmonicity: 5.1, modulationIndex: 64, resonance: 2000, octaves: 2 }),
                ride: () => new Tone.MetalSynth({ frequency: 300, envelope: { attack: 0.01, decay: 1.0, release: 0.5 }, harmonicity: 6.1, modulationIndex: 40, resonance: 5000, octaves: 1.5 }),
                splash: () => new Tone.MetalSynth({ frequency: 400, envelope: { attack: 0.005, decay: 0.6, release: 0.5 }, harmonicity: 7.1, modulationIndex: 32, resonance: 6000, octaves: 1.2 }),
            },
            electro: {
                kick: () => new Tone.MembraneSynth({ pitchDecay: 0.02, octaves: 6, oscillator: { type: "sine" }, envelope: { attack: 0.001, decay: 0.5, sustain: 0, release: 0.1 } }),
                snare: () => new Tone.NoiseSynth({ noise: { type: 'pink' }, envelope: { attack: 0.001, decay: 0.15, sustain: 0 } }),
                rimshot: () => new Tone.Player("https://tonejs.github.io/audio/drum-samples/CR78/rim.mp3"),
                highTom: () => new Tone.MembraneSynth({ pitchDecay: 0.01, octaves: 5, oscillator: { type: 'triangle' }, envelope: { attack: 0.001, decay: 0.2, sustain: 0 } }),
                midTom: () => new Tone.MembraneSynth({ pitchDecay: 0.01, octaves: 4, oscillator: { type: 'triangle' }, envelope: { attack: 0.001, decay: 0.3, sustain: 0 } }),
                lowTom: () => new Tone.MembraneSynth({ pitchDecay: 0.01, octaves: 3, oscillator: { type: 'triangle' }, envelope: { attack: 0.001, decay: 0.4, sustain: 0 } }),
                closedHat: () => new Tone.MetalSynth({ frequency: 400, envelope: { attack: 0.001, decay: 0.05, release: 0.05 }, harmonicity: 3.1, modulationIndex: 64, resonance: 4000, octaves: 1 }),
                openHat: () => new Tone.MetalSynth({ frequency: 400, envelope: { attack: 0.001, decay: 0.4, release: 0.4 }, harmonicity: 3.1, modulationIndex: 64, resonance: 4000, octaves: 1 }),
                crash: () => new Tone.Player("https://tonejs.github.io/audio/drum-samples/CR78/cowbell.mp3"),
                ride: () => new Tone.Player("https://tonejs.github.io/audio/drum-samples/CR78/hihat.mp3"),
                splash: () => new Tone.Player("https://tonejs.github.io/audio/drum-samples/CR78/clave.mp3"),
            },
        };
        const kitFns = kitPresets[selectedKit as keyof typeof kitPresets];
        Object.values(synthsRef.current).forEach((synth: any) => synth.dispose());
        synthsRef.current = {};
        instruments.forEach(inst => {
            if (kitFns[inst.id as keyof typeof kitFns]) {
                synthsRef.current[inst.id] = kitFns[inst.id as keyof typeof kitFns]().connect(drumBusRef.current!);
            }
        });
    }, [isToneLoaded]);

    const loadInitialBeat = useCallback(() => {
        const initialPattern: { [key: string]: number[] } = {
            kick: [0, 4, 8, 12],
            snare: [4, 12],
            closedHat: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
            openHat: [14],
        };
        const newSequence = Array(numInstruments).fill(null).map(() => Array(numSteps).fill({ active: false, velocity: 0 }));
        Object.keys(initialPattern).forEach(instName => {
            const instIndex = instruments.findIndex(i => i.id === instName);
            if (instIndex > -1) {
                initialPattern[instName as keyof typeof initialPattern].forEach(step => {
                    newSequence[instIndex][step] = { active: true, velocity: instName === 'snare' ? 1.0 : 0.8 };
                });
            }
        });
        setSequence(newSequence);
    }, []);

    const loopCallback = useCallback((time: number) => {
        if (!isToneLoaded || !ToneRef.current) return;
        const Tone = ToneRef.current;
        const step = currentStepRef.current;
        sequenceRef.current.forEach((instrumentSteps, instIndex) => {
            const stepData = instrumentSteps[step];
            if (stepData.active) {
                const instId = instruments[instIndex].id;
                const synth = synthsRef.current[instId];
                if (synth) {
                    if (instId === 'closedHat' && synthsRef.current.openHat?.state === 'started') {
                         synthsRef.current.openHat.stop(time);
                    }
                    
                    if (synth instanceof Tone.Player) {
                        synth.start(time);
                    } else if (synth instanceof Tone.MembraneSynth) {
                        synth.triggerAttackRelease('C2', "8n", time, stepData.velocity);
                    } else { // For NoiseSynth, MetalSynth, etc.
                        synth.triggerAttackRelease("8n", time, stepData.velocity);
                    }
                }
            }
        });
        Tone.Draw.schedule(() => {
            setCurrentStep(step);
        }, time);
        currentStepRef.current = (step + 1) % numSteps;
    }, [isToneLoaded]);

    const startAudio = useCallback(async () => {
        if (audioReady || !isToneLoaded || !ToneRef.current) return;
        const Tone = ToneRef.current;
        
        if (Tone.context.state !== 'running') {
            await Tone.context.resume();
        }

        drumBusRef.current = new Tone.Channel({ volume: 0, pan: 0 }).toDestination();
        createSynths(kit);
        loadInitialBeat();
        Tone.Transport.bpm.value = tempo;
        loopRef.current = new Tone.Loop(loopCallback, '16n').start(0);
        setAudioReady(true);
        console.log("Audio is ready");
    }, [audioReady, createSynths, kit, loadInitialBeat, loopCallback, tempo, isToneLoaded]);

    const handlePlayToggle = () => {
        if (!audioReady || !isToneLoaded || !ToneRef.current) return;
        const Tone = ToneRef.current;
        if (isPlaying) {
            Tone.Transport.pause();
        } else {
            Tone.Transport.start();
        }
        setIsPlaying(!isPlaying);
    };

    const handleStop = () => {
        if (!audioReady || !isToneLoaded || !ToneRef.current) return;
        const Tone = ToneRef.current;
        Tone.Transport.stop();
        currentStepRef.current = 0;
        setCurrentStep(-1);
        setIsPlaying(false);
    };

    const handleTempoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newTempo = parseInt(e.target.value, 10);
        if (!isNaN(newTempo)) {
            setTempo(newTempo);
            if(audioReady && isToneLoaded && ToneRef.current) ToneRef.current.Transport.bpm.value = newTempo;
        }
    };
    
    const handleKitChange = (newKit: string) => {
        setKit(newKit);
        if (audioReady && isToneLoaded) {
           createSynths(newKit);
        }
    };

    const updateStep = (instIndex: number, stepIndex: number, newVelocity: number) => {
        const newSequence = sequence.map(row => [...row]);
        newSequence[instIndex][stepIndex] = { active: newVelocity > 0.05, velocity: newVelocity };
        setSequence(newSequence);
    };

    const toggleStep = (instIndex: number, stepIndex: number) => {
        const newSequence = sequence.map(row => [...row]);
        const currentStepData = newSequence[instIndex][stepIndex];
        const isActive = currentStepData.active;
        newSequence[instIndex][stepIndex] = { active: !isActive, velocity: isActive ? 0 : 1.0 };
        setSequence(newSequence);
    };

    return (
        <Card className="w-full h-full bg-card/70 relative flex flex-col">
            {!audioReady && (
                 <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10 flex-col gap-4 rounded-lg">
                    {toneLoadError ? (
                        <>
                            <Unplug className="w-16 h-16 text-destructive" />
                            <p className="text-destructive font-semibold">Failed to load Audio Library.</p>
                            <p className="text-xs text-muted-foreground">Please try refreshing the page.</p>
                        </>
                    ) : !isToneLoaded ? (
                        <>
                            <Loader2 className="w-16 h-16 text-primary animate-spin" />
                            <p className="text-sm text-muted-foreground">Loading Audio Library...</p>
                        </>
                    ) : (
                        <>
                            <Volume2 className="w-16 h-16 text-primary animate-pulse" />
                            <Button size="lg" onClick={startAudio}>Start Audio Engine</Button>
                            <p className="text-sm text-muted-foreground">Click to enable audio playback</p>
                        </>
                    )}
                </div>
            )}
            <CardHeader className="flex flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <Drum className="w-5 h-5 text-primary"/>
                    <CardTitle>Drum Machine</CardTitle>
                </div>
                 <div className="flex items-center gap-4">
                    <Select value={kit} onValueChange={handleKitChange} disabled={!audioReady}>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Select Kit" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="electro">Electro</SelectItem>
                        </SelectContent>
                    </Select>
                    <div className="flex items-center gap-2">
                        <Button onClick={handlePlayToggle} variant={isPlaying ? "secondary" : "default"} size="icon" disabled={!audioReady}>{isPlaying ? <Pause/> : <Play />}</Button>
                        <Button onClick={handleStop} variant="outline" size="icon" disabled={!audioReady}><Square/></Button>
                    </div>
                    <Input type="number" value={tempo} onChange={handleTempoChange} className="w-24 text-center" min="40" max="240" disabled={!audioReady} />
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex gap-2 overflow-hidden">
                <div className="flex flex-col gap-1">
                    {instruments.map(inst => (
                        <div key={inst.id} className="h-10 p-2 bg-muted/50 rounded-md flex items-center justify-start w-32 shrink-0">
                            <span className="text-sm font-medium text-primary-foreground/90 truncate">{inst.name}</span>
                        </div>
                    ))}
                </div>
                <div className="flex-grow overflow-x-auto relative">
                    <div className="grid grid-cols-16 gap-1 w-max relative" style={{ gridTemplateColumns: `repeat(${numSteps}, 1fr)` }}>
                         {sequence.map((row, instIndex) => (
                            row.map((stepData, stepIndex) => (
                                <div key={`${instIndex}-${stepIndex}`} className={cn(
                                    "w-10 h-10 flex items-center justify-center",
                                    stepIndex % 4 === 0 && !audioReady && "bg-muted/20",
                                )} style={{ gridRow: instIndex + 1, gridColumn: stepIndex + 1 }}>
                                    <StepButton
                                        isActive={stepData.active}
                                        velocity={stepData.velocity}
                                        onUpdate={(vel) => updateStep(instIndex, stepIndex, vel)}
                                        onToggle={() => toggleStep(instIndex, stepIndex)}
                                    />
                                </div>
                            ))
                        ))}
                        {isPlaying && currentStep > -1 && (
                             <div className="absolute top-0 h-full bg-accent/30 pointer-events-none rounded-sm"
                                style={{
                                    left: `calc(${currentStep} * (2.5rem + 0.25rem))`,
                                    width: '2.5rem',
                                    transition: 'left 0.05s linear'
                                }}
                            />
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
