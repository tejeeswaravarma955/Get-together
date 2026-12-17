import { Image, StyleSheet, View, Text } from 'react-native';
import { Colors } from '@/constants/colors';

interface Props {
  source: string;
  size?: number;
  isOnline?: boolean;
  name?: string;
}

export default function Avatar({ source, size = 48, isOnline, name }: Props) {
  const initials = name
    ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'GT';

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      <Image
        source={{ uri: source }}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
      />
      {isOnline && (
        <View
          style={[
            styles.onlineDot,
            { width: size * 0.25, height: size * 0.25, borderRadius: size * 0.125, right: size * 0.02, bottom: size * 0.02 },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'relative' },
  image: { backgroundColor: '#E2E8F0' },
  fallback: { backgroundColor: '#7C3AED', alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#FFFFFF', fontWeight: '700' },
  onlineDot: {
    position: 'absolute',
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
