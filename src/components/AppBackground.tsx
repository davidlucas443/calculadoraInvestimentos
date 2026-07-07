import { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';

export function AppBackground({ children }: PropsWithChildren) {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#08101f', '#102645', '#07111f']} style={StyleSheet.absoluteFill} />
      <View style={styles.orbOne} />
      <View style={styles.orbTwo} />
      <BlurView intensity={24} tint="dark" style={StyleSheet.absoluteFill} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111f',
  },
  orbOne: {
    position: 'absolute',
    top: -120,
    right: -80,
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: 'rgba(34, 211, 238, 0.18)',
  },
  orbTwo: {
    position: 'absolute',
    bottom: 120,
    left: -120,
    width: 260,
    height: 260,
    borderRadius: 999,
    backgroundColor: 'rgba(167, 139, 250, 0.12)',
  },
});
