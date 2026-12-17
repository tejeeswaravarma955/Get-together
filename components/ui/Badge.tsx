import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Props {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}

export default function Badge({ label, variant = 'primary', size = 'sm' }: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];

  const colorMap = {
    primary: c.primary,
    success: c.success,
    warning: c.warning,
    error: c.error,
    info: c.secondary,
  };

  const bgMap = {
    primary: c.badge,
    success: '#D1FAE5',
    warning: '#FEF3C7',
    error: '#FEE2E2',
    info: '#DBEAFE',
  };

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: bgMap[variant],
          paddingHorizontal: size === 'sm' ? 10 : 14,
          paddingVertical: size === 'sm' ? 4 : 6,
        },
      ]}
    >
      <Text style={[styles.text, { color: colorMap[variant], fontSize: size === 'sm' ? 12 : 14 }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderRadius: 20, alignSelf: 'flex-start' },
  text: { fontWeight: '600' },
});
