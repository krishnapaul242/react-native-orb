export enum QualityMode {
  Low = 0,
  Medium = 1,
  High = 2,
}

export enum ShaderPreset {
  Glass = 'glass',
  Liquid = 'liquid',
  Aurora = 'aurora',
  Neon = 'neon',
}

export interface ShaderConfig {
  preset?: ShaderPreset;
  uniforms?: Record<string, number | number[]>;
  gradientColors?: string[];
  blur?: number;
  glow?: number;
  opacity?: number;
  quality?: QualityMode;
}

export interface MotionConfig {
  float?: boolean;
  floatRange?: number;
  floatSpeed?: number;
  wobble?: boolean;
  wobbleIntensity?: number;
  breathing?: boolean;
  breathingSpeed?: number;
}

export interface OrbProps {
  size?: number;
  shaderConfig?: ShaderConfig;
  motion?: MotionConfig;
  autoQuality?: boolean;
  showFPS?: boolean;
  quality?: QualityMode;
  onQualityChange?: (
    quality: QualityMode,
    reason: 'auto-downgrade' | 'auto-upgrade' | 'manual'
  ) => void;
  style?: any;
  onPress?: () => void;
}

export type { ShaderConfig as OrbShaderConfig };
