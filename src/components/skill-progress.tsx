"use client";

import { useState, useEffect } from 'react';
import { Progress } from "@/components/ui/progress";

interface SkillProgressProps {
  value: number;
}

export function SkillProgress({ value }: SkillProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate the progress bar on mount
    const timer = setTimeout(() => setProgress(value), 300);
    return () => clearTimeout(timer);
  }, [value]);

  return <Progress value={progress} className="w-full h-2 bg-primary/20" />;
}
