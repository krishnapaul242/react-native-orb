import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { ViewStyle } from 'react-native';
import {
  Canvas,
  Circle,
  RuntimeShader,
  Skia,
} from '@shopify/react-native-skia';
import type { OrbProps } from '../types';
import { QualityMode, ShaderPreset } from '../types';
import { shaderCache } from '../shaders/ShaderCache';
import { useOrbAnimations } from '../animations/useOrbAnimations';
import { useFPS } from '../utils/useFPS';

export const GlassOrb: React.FC<OrbProps> = ({
  size = 200,
  shaderConfig = { preset: ShaderPreset.Glass },
  motion = {},
  autoQuality = false,
  showFPS = false,
  quality = QualityMode.Medium,
  onQualityChange,
  style,
  onPress,
}) => {
  const [currentQuality, setCurrentQuality] = useState(quality);
  const [isInitialized, setIsInitialized] = useState(false);

  const fps = useFPS({ enabled: autoQuality || showFPS });
  const animations = useOrbAnimations(motion);

  const preset = shaderConfig.preset || ShaderPreset.Glass;
  const compiledShader = useMemo(() => {
    return shaderCache.get(preset, currentQuality);
  }, [preset, currentQuality]);

  const runtimeEffect = useMemo(() => {
    if (!compiledShader?.shader) return null;
    try {
      return Skia.RuntimeEffect.Make(compiledShader.shader);
    } catch (error) {
      console.warn('Failed to create runtime effect:', error);
      return null;
    }
  }, [compiledShader]);

  useEffect(() => {
    const initializeShaders = async () => {
      try {
        await shaderCache.precompileAll();
        setIsInitialized(true);
      } catch (error) {
        console.warn('Failed to initialize shaders:', error);
        setIsInitialized(true); // Still allow fallback rendering
      }
    };
    initializeShaders();
  }, []);

  useEffect(() => {
    if (autoQuality && fps.current > 0) {
      if (fps.isLow && currentQuality > QualityMode.Low) {
        const newQuality = currentQuality - 1;
        setCurrentQuality(newQuality);
        onQualityChange?.(newQuality, 'auto-downgrade');
      } else if (fps.isHigh && currentQuality < QualityMode.High) {
        const newQuality = currentQuality + 1;
        setCurrentQuality(newQuality);
        onQualityChange?.(newQuality, 'auto-upgrade');
      }
    }
  }, [fps.isLow, fps.isHigh, currentQuality, autoQuality, onQualityChange]);

  const containerStyle: ViewStyle = {
    width: size,
    height: size,
    transform: [
      { translateY: animations.float },
      { scale: animations.breathing },
      { rotate: `${animations.wobble}deg` },
    ],
  };

  if (!isInitialized || !compiledShader || !runtimeEffect) {
    return (
      <Pressable
        onPress={onPress}
        style={[styles.wrapper, containerStyle, style]}
      >
        <Canvas style={{ width: size, height: size }}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2}
            color="rgba(255,255,255,0.1)"
          />
        </Canvas>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={[styles.wrapper, containerStyle, style]}
    >
      <Canvas style={{ width: size, height: size }}>
        <Circle cx={size / 2} cy={size / 2} r={size / 2}>
          <RuntimeShader
            source={runtimeEffect}
            uniforms={{
              size: [size, size],
              time: animations.time / 1000,
              ...compiledShader.uniforms,
              ...shaderConfig.uniforms,
            }}
          />
        </Circle>
      </Canvas>
      {showFPS && <Text style={styles.fps}>{fps.current} FPS</Text>}
    </Pressable>
  );
};

export default GlassOrb;

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fps: {
    position: 'absolute',
    top: 6,
    right: 8,
    color: '#0f0',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
