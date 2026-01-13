import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { GlassOrb } from '../../src/components/GlassOrb';
import { ShaderPreset, QualityMode } from '../../src/types';

const presets = [
  { name: 'Glass', value: ShaderPreset.Glass },
  { name: 'Liquid', value: ShaderPreset.Liquid },
  { name: 'Aurora', value: ShaderPreset.Aurora },
  { name: 'Neon', value: ShaderPreset.Neon },
];

export default function App() {
  const [preset, setPreset] = useState(ShaderPreset.Glass);
  const [quality, setQuality] = useState(QualityMode.Medium);
  const [autoQuality, setAutoQuality] = useState(false);
  const [showFPS, setShowFPS] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [motion, setMotion] = useState({
    float: true,
    wobble: false,
    breathing: true,
  });

  useEffect(() => {
    // Verify Hermes is enabled
    const isHermes =
      typeof HermesInternal === 'object' && HermesInternal !== null;
    console.log('Hermes enabled:', isHermes);

    // Add a small delay to ensure Skia is fully initialized
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.loading}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
          <View style={styles.center}>
            <GlassOrb
              size={200}
              shaderConfig={{ preset }}
              motion={motion}
              quality={quality}
              autoQuality={autoQuality}
              showFPS={showFPS}
              onQualityChange={(q, reason) => {
                console.log(`Quality changed to ${q} (${reason})`);
                setQuality(q);
              }}
            />
          </View>

          <View style={styles.controls}>
            <Text style={styles.title}>Presets</Text>
            <View style={styles.row}>
              {presets.map((p) => (
                <TouchableOpacity
                  key={p.value}
                  style={[styles.button, preset === p.value && styles.active]}
                  onPress={() => setPreset(p.value)}
                >
                  <Text style={styles.buttonText}>{p.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.switches}>
              <View style={styles.switch}>
                <Text style={styles.label}>Auto Quality</Text>
                <Switch value={autoQuality} onValueChange={setAutoQuality} />
              </View>
              <View style={styles.switch}>
                <Text style={styles.label}>Show FPS</Text>
                <Switch value={showFPS} onValueChange={setShowFPS} />
              </View>
              <View style={styles.switch}>
                <Text style={styles.label}>Float</Text>
                <Switch
                  value={motion.float}
                  onValueChange={(v) => setMotion({ ...motion, float: v })}
                />
              </View>
              <View style={styles.switch}>
                <Text style={styles.label}>Wobble</Text>
                <Switch
                  value={motion.wobble}
                  onValueChange={(v) => setMotion({ ...motion, wobble: v })}
                />
              </View>
            </View>
          </View>
        </SafeAreaView>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a1a' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  controls: { padding: 20, backgroundColor: '#2a2a2a' },
  title: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  row: { flexDirection: 'row', marginBottom: 20 },
  button: {
    flex: 1,
    padding: 10,
    margin: 2,
    backgroundColor: '#444',
    borderRadius: 5,
  },
  active: { backgroundColor: '#666' },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 12 },
  switches: { gap: 10 },
  switch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: { color: '#fff', fontSize: 14 },
  loading: { color: '#fff', fontSize: 18 },
});
