import { useEffect, useRef, useState } from 'react';

export interface FPSConfig {
  enabled: boolean;
  sampleSize?: number;
  targetFPS?: number;
  lowThreshold?: number;
  highThreshold?: number;
}

export interface FPSData {
  current: number;
  average: number;
  isLow: boolean;
  isHigh: boolean;
}

export function useFPS(config: FPSConfig): FPSData {
  const [fps, setFPS] = useState<FPSData>({
    current: 60,
    average: 60,
    isLow: false,
    isHigh: false,
  });

  const frameCount = useRef(0);
  const lastTime = useRef(Date.now());
  const samples = useRef<number[]>([]);
  const rafId = useRef<number | undefined>(undefined);

  const {
    enabled,
    sampleSize = 30,
    lowThreshold = 45,
    highThreshold = 55,
  } = config;

  useEffect(() => {
    if (!enabled) return;

    const measure = () => {
      const now = Date.now();
      const delta = now - lastTime.current;
      
      if (delta >= 1000) {
        const currentFPS = Math.round((frameCount.current * 1000) / delta);
        
        samples.current.push(currentFPS);
        if (samples.current.length > sampleSize) {
          samples.current.shift();
        }
        
        const average = samples.current.reduce((a, b) => a + b, 0) / samples.current.length;
        
        setFPS({
          current: currentFPS,
          average: Math.round(average),
          isLow: average < lowThreshold,
          isHigh: average > highThreshold,
        });
        
        frameCount.current = 0;
        lastTime.current = now;
      }
      
      frameCount.current++;
      rafId.current = requestAnimationFrame(measure);
    };

    rafId.current = requestAnimationFrame(measure);
    
    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [enabled, sampleSize, lowThreshold, highThreshold]);

  return fps;
}