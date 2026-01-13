import { QualityMode, ShaderPreset } from '../types';

export const GLASS_SHADER = {
  preset: ShaderPreset.Glass,
  uniforms: {},
  gradientColors: ['#FFFFFF', '#E6F7FF'],
  blur: 4,
  glow: 1,
  opacity: 0.95,
  quality: QualityMode.Medium,
};

export const LIQUID_SHADER = {
  preset: ShaderPreset.Liquid,
  uniforms: {},
  gradientColors: ['#9BFFFE', '#4E7BFF'],
  blur: 2,
  glow: 0.9,
  opacity: 0.98,
  quality: QualityMode.Medium,
};

export const AURORA_SHADER = {
  preset: ShaderPreset.Aurora,
  uniforms: {},
  gradientColors: ['#00FFA3', '#00A3FF', '#7A00FF'],
  blur: 3,
  glow: 1.1,
  opacity: 0.9,
  quality: QualityMode.Medium,
};

export const NEON_SHADER = {
  preset: ShaderPreset.Neon,
  uniforms: {},
  gradientColors: ['#FF4D6D', '#FFB86D'],
  blur: 1,
  glow: 1.6,
  opacity: 0.95,
  quality: QualityMode.Medium,
};

export default {
  GLASS_SHADER,
  LIQUID_SHADER,
  AURORA_SHADER,
  NEON_SHADER,
};
