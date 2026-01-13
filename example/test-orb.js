// Simple test to verify the orb component can be imported and used
import React from 'react';
import { View } from 'react-native';
import { GlassOrb } from '../src/components/GlassOrb';
import { ShaderPreset, QualityMode } from '../src/types';

const TestOrb = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <GlassOrb
        size={200}
        shaderConfig={{ preset: ShaderPreset.Glass }}
        motion={{ float: true, wobble: false, breathing: true }}
        quality={QualityMode.Medium}
        autoQuality={false}
        showFPS={true}
      />
    </View>
  );
};

export default TestOrb;