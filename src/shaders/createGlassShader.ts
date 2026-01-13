import { QualityMode } from '../types';

export function createGlassShader(quality: QualityMode) {
  const blur = quality === QualityMode.High ? 8 : quality === QualityMode.Medium ? 4 : 2;

  const source = `
uniform float2 size;
uniform float time;
uniform float blur;
uniform float glow;
uniform float opacity;
uniform float3 color1;
uniform float3 color2;

half4 main(float2 coord) {
  float2 uv = coord / size;
  float2 center = float2(0.5, 0.5);
  float dist = distance(uv, center);
  
  // Glass morphism effect
  float2 offset = (uv - center) * 0.1 * sin(time * 0.5);
  float2 distorted = uv + offset;
  
  // Gradient with blur
  float gradient = smoothstep(0.0, 0.6, 1.0 - dist);
  float3 color = mix(color1, color2, gradient);
  
  // Glass edge highlight
  float edge = 1.0 - smoothstep(0.35, 0.5, dist);
  float highlight = smoothstep(0.4, 0.45, dist) * (1.0 - smoothstep(0.45, 0.5, dist));
  
  float alpha = edge * opacity + highlight * glow;
  return half4(color.rgb, alpha);
}
  `.trim();

  return {
    name: 'glass',
    quality,
    source,
    defaults: {
      blur,
      glow: quality === QualityMode.High ? 1.5 : 0.8,
      opacity: 0.9,
      color1: [1.0, 1.0, 1.0],
      color2: [0.9, 0.95, 1.0],
    },
  } as const;
}
