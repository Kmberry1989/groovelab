"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { NotebookText } from 'lucide-react';
import { useState } from "react";

export default function Notepad() {
  const [notes, setNotes] = useState("Verse 1:\nWalking through the city lights...");
  
  return (
    <Card className="w-full h-full bg-card/70 flex flex-col">
      <CardHeader className="flex flex-row items-center gap-2">
        <NotebookText className="w-5 h-5 text-primary"/>
        <CardTitle>Notepad</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <Textarea
          placeholder="Write your lyrics or ideas here..."
          className="w-full h-full resize-none bg-background/50"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </CardContent>
    </Card>
  )
}
