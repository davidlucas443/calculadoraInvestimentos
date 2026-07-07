import { Dimensions, StyleSheet, View } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';

import { GlassCard } from './GlassCard';
import { AppText } from './AppText';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';
import { SeriesPoint } from '@/types/domain';

interface ChartPanelProps {
  title: string;
  subtitle?: string;
  data: SeriesPoint[];
  mode?: 'line' | 'bar';
}

const width = Dimensions.get('window').width - 32;

export function ChartPanel({ title, subtitle, data, mode = 'line' }: ChartPanelProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);
  const chartWidth = width;
  const chartHeight = 220;
  const series = data.length ? data : [{ label: 'Sem dados', value: 0 }];
  const values = series.map((point) => point.value);
  const max = Math.max(...values, 1);
  const barWidth = chartWidth / Math.max(series.length * 1.4, 1);

  return (
    <GlassCard style={styles.card} padding={14}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <AppText variant="heading">{title}</AppText>
          {subtitle ? <AppText variant="caption" style={{ color: theme.muted, marginTop: 4 }}>{subtitle}</AppText> : null}
        </View>
      </View>
      <Svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
        {mode === 'bar' ? (
          series.map((point, index) => {
            const x = index * barWidth * 1.4 + 6;
            const barHeight = (point.value / max) * (chartHeight - 42);
            const y = chartHeight - barHeight - 22;

            return <Rect key={point.label} x={x} y={y} width={barWidth} height={barHeight} rx={10} fill={theme.primary} opacity={0.9} />;
          })
        ) : (
          series.map((point, index) => {
            const x = (index / Math.max(series.length - 1, 1)) * (chartWidth - 20) + 10;
            const y = chartHeight - (point.value / max) * (chartHeight - 42) - 18;

            return <Rect key={point.label} x={x - 2} y={y} width={4} height={chartHeight - y - 16} rx={2} fill={theme.primary} />;
          })
        )}
        {series.map((point, index) => (
          <SvgText key={`${point.label}-label`} x={index * (chartWidth / Math.max(series.length - 1, 1))} y={chartHeight - 6} fill={theme.muted} fontSize="10" textAnchor="middle">
            {point.label}
          </SvgText>
        ))}
      </Svg>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
  },
  header: {
    marginBottom: 8,
  },
});
