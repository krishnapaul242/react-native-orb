import { QualityMode, ShaderPreset } from '../types';
import { createGlassShader } from './createGlassShader';
import { createLiquidShader } from './createLiquidShader';

interface CompiledShader {
  shader: string;
  uniforms: Record<string, number | number[]>;
  quality: QualityMode;
}

class ShaderCache {
  private cache: Map<string, CompiledShader> = new Map();
  private initialized = false;

  async precompileAll() {
    if (this.initialized) return;
    
    try {
      const presets: ShaderPreset[] = [
        ShaderPreset.Glass,
        ShaderPreset.Liquid,
        ShaderPreset.Aurora,
        ShaderPreset.Neon,
      ];

      const qualities: QualityMode[] = [QualityMode.Low, QualityMode.Medium, QualityMode.High];

      for (const p of presets) {
        for (const q of qualities) {
          const key = this.key(p, q);
          let descriptor;
          
          try {
            descriptor = p === ShaderPreset.Glass ? createGlassShader(q) : 
                        p === ShaderPreset.Liquid ? createLiquidShader(q) :
                        { name: p, quality: q, defaults: {}, source: this.getBasicShader() };
          } catch (error) {
            console.warn(`Failed to create shader for ${p}:${q}`, error);
            descriptor = { name: p, quality: q, defaults: {}, source: this.getBasicShader() };
          }
          
          // Store shader source for runtime compilation
          this.cache.set(key, {
            shader: descriptor.source || this.getBasicShader(),
            uniforms: descriptor.defaults ? { ...descriptor.defaults } as Record<string, number | number[]> : {},
            quality: q,
          });
        }
      }

      this.initialized = true;
    } catch (error) {
      console.error('Failed to precompile shaders:', error);
      // Initialize with basic shaders as fallback
      this.initializeFallback();
    }
  }

  private initializeFallback() {
    const presets: ShaderPreset[] = [ShaderPreset.Glass, ShaderPreset.Liquid, ShaderPreset.Aurora, ShaderPreset.Neon];
    const qualities: QualityMode[] = [QualityMode.Low, QualityMode.Medium, QualityMode.High];

    for (const p of presets) {
      for (const q of qualities) {
        const key = this.key(p, q);
        this.cache.set(key, {
          shader: this.getBasicShader(),
          uniforms: { color: [1.0, 1.0, 1.0] },
          quality: q,
        });
      }
    }
    
    this.initialized = true;
  }

  private getBasicShader(): string {
    return `
uniform float2 size;
uniform float time;
uniform float3 color;

half4 main(float2 coord) {
  float2 uv = coord / size;
  float2 center = float2(0.5, 0.5);
  float dist = distance(uv, center);
  
  float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
  float3 finalColor = color.rgb;
  return half4(finalColor, alpha * 0.8);
}
    `.trim();
  }

  get(preset: ShaderPreset, quality: QualityMode) {
    return this.cache.get(this.key(preset, quality));
  }

  private key(preset: ShaderPreset, quality: QualityMode) {
    return `${preset}:${quality}`;
  }
}

export const shaderCache = new ShaderCache();

export default ShaderCache;
