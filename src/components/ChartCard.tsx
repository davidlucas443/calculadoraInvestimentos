import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, Path, Stop } from 'react-native-svg';

import { SeriesPoint } from '@/types/domain';
import { GlassCard } from './GlassCard';
import { useAppStore } from '@/store/useAppStore';
import { useAppTheme } from '@/theme';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  data: SeriesPoint[];
  height?: number;
  color?: string;
}

export function ChartCard({ title, subtitle, data, height = 210, color }: ChartCardProps) {
  const themeMode = useAppStore((state) => state.settings.themeMode);
  const theme = useAppTheme(themeMode);
  const accent = color ?? theme.primary;
  const chartWidth = 320;
  const chartHeight = Math.max(height - 70, 140);
  const series = data.length ? data : [{ label: '0', value: 0 }];
  const values = series.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = chartWidth / Math.max(series.length - 1, 1);
  const points = series.map((point, index) => ({
    x: index * stepX,
    y: chartHeight - ((point.value - min) / range) * (chartHeight - 24) - 8,
  }));
  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1]?.x ?? 0} ${chartHeight} L 0 ${chartHeight} Z`;

  return (
    <GlassCard padding={14}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
          {subtitle ? <Text style={[styles.subtitle, { color: theme.muted }]}>{subtitle}</Text> : null}
        </View>
      </View>
      <Svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
        <Defs>
          <SvgLinearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={accent} stopOpacity="0.35" />
            <Stop offset="100%" stopColor={accent} stopOpacity="0" />
          </SvgLinearGradient>
        </Defs>
        <Path d={areaPath} fill="url(#chart-fill)" />
        <Path d={linePath} stroke={accent} strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((point, index) => (
          <Circle key={`${series[index]?.label ?? index}`} cx={point.x} cy={point.y} r={3.5} fill={accent} />
        ))}
      </Svg>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 12,
  },
});
