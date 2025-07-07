"use client"

import { Disc3, Save } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b border-border/60 bg-card/50 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <Disc3 className="text-primary h-6 w-6" />
        <h1 className="text-2xl font-bold tracking-tight text-primary-foreground">
          GrooveLab
        </h1>
      </div>
      <Button>
        <Save className="mr-2 h-4 w-4" />
        Save Project
      </Button>
    </header>
  );
}
