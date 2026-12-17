import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  icon?: React.ReactNode;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  style,
  icon,
}: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const isPrimary = variant === 'primary';

  const sizeStyles = {
    sm: { py: 8, px: 16, fs: 13 },
    md: { py: 14, px: 24, fs: 15 },
    lg: { py: 18, px: 32, fs: 17 },
  }[size];

  if (isPrimary) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={style}
      >
        <LinearGradient
          colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.button,
            { paddingVertical: sizeStyles.py, paddingHorizontal: sizeStyles.px, opacity: disabled ? 0.5 : 1 },
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              {icon}
              <Text style={[styles.text, { fontSize: sizeStyles.fs }]}>{title}</Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        styles.outlineButton,
        {
          paddingVertical: sizeStyles.py,
          paddingHorizontal: sizeStyles.px,
          borderColor: c.primary,
          opacity: disabled ? 0.5 : 1,
          backgroundColor: variant === 'ghost' ? 'transparent' : 'transparent',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={c.primary} />
      ) : (
        <>
          {icon}
          <Text style={[styles.outlineText, { fontSize: sizeStyles.fs, color: c.primary }]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontFamily: 'Inter_700Bold',
  },
  outlineButton: {
    borderRadius: 16,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  outlineText: {
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
});
