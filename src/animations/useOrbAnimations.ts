import { useClock } from '@shopify/react-native-skia';
import type { MotionConfig } from '../types';

export function useOrbAnimations(motion: MotionConfig = {}) {
  const clock = useClock();
  
  // Simple time-based animations without useLoop
  const time = clock.value / 1000;

  const animations = {
    time: clock.value,
    float: motion.float ? Math.sin(time * (motion.floatSpeed || 0.5)) * (motion.floatRange || 10) : 0,
    wobble: motion.wobble ? Math.sin(time * 2) * (motion.wobbleIntensity || 5) : 0,
    breathing: motion.breathing ? (Math.sin(time * (motion.breathingSpeed || 0.25)) + 1) * 0.1 + 0.9 : 1,
  };

  return animations;
}