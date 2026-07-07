import { StyleSheet, View } from 'react-native';

export function SkeletonCard() {
  return <View style={styles.card} />;
}

const styles = StyleSheet.create({
  card: {
    height: 120,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 12,
  },
});
