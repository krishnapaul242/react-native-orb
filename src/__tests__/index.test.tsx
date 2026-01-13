import { GlassOrb, ShaderPreset, QualityMode } from '../index';
import { shaderCache } from '../shaders/ShaderCache';
import { render } from '@testing-library/react-native';

describe('react-native-orb', () => {
  it('renders GlassOrb component', () => {
    const component = render(
      <GlassOrb size={100} />
    );
    expect(component).toBeTruthy();
  });

  it('shader cache precompiles all presets', async () => {
    await shaderCache.precompileAll();
    
    const glassShader = shaderCache.get(ShaderPreset.Glass, QualityMode.Medium);
    const liquidShader = shaderCache.get(ShaderPreset.Liquid, QualityMode.High);
    
    expect(glassShader).toBeDefined();
    expect(liquidShader).toBeDefined();
    expect(glassShader?.uniforms).toBeDefined();
  });

  it('exports all required types and components', () => {
    expect(GlassOrb).toBeDefined();
    expect(ShaderPreset.Glass).toBe('glass');
    expect(QualityMode.Medium).toBe(1);
  });
});
