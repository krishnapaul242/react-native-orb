import { QualityMode } from '../types';

export function createLiquidShader(quality: QualityMode) {
  const complexity = quality === QualityMode.High ? 3.0 : quality === QualityMode.Medium ? 2.0 : 1.0;
  const blur = quality === QualityMode.High ? 6 : quality === QualityMode.Medium ? 3 : 1;

  const source = `
uniform float2 size;
uniform float time;
uniform float blur;
uniform float glow;
uniform float opacity;
uniform float3 color1;
uniform float3 color2;
uniform float complexity;

half4 main(float2 coord) {
  float2 uv = coord / size;
  float2 center = float2(0.5, 0.5);
  
  // Liquid distortion
  float2 distortion = float2(
    sin(uv.y * 8.0 + time * 2.0) * 0.02 * complexity,
    cos(uv.x * 6.0 + time * 1.5) * 0.03 * complexity
  );
  
  float2 liquid_uv = uv + distortion;
  float dist = distance(liquid_uv, center);
  
  // Flowing gradient
  float flow = sin(dist * 10.0 - time * 3.0) * 0.5 + 0.5;
  float3 color = mix(color1, color2, flow);
  
  // Liquid blob shape
  float blob = 1.0 - smoothstep(0.2, 0.5, dist);
  float surface = smoothstep(0.35, 0.4, dist) * (1.0 - smoothstep(0.4, 0.5, dist));
  
  float alpha = blob * opacity + surface * glow;
  return half4(color.rgb, alpha);
}
  `.trim();

  return {
    name: 'liquid',
    quality,
    source,
    defaults: {
      blur,
      glow: quality === QualityMode.High ? 1.2 : 0.7,
      opacity: 0.95,
      complexity,
      color1: [0.6, 1.0, 1.0] as number[],
      color2: [0.3, 0.5, 1.0] as number[],
    },
  } as const;
}
