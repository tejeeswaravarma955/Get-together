import { TextInput, StyleSheet, View, Text, TextInputProps } from 'react-native';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Props extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export default function Input({ label, error, icon, style, ...props }: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];

  return (
    <View style={styles.wrapper}>
      {label && <Text style={[styles.label, { color: c.text }]}>{label}</Text>}
      <View
        style={[
          styles.container,
          { backgroundColor: c.inputBg, borderColor: error ? c.error : c.border },
        ]}
      >
        {icon && <View style={styles.icon}>{icon}</View>}
        <TextInput
          placeholderTextColor={c.textTertiary}
          style={[styles.input, { color: c.text }]}
          {...props}
        />
      </View>
      {error && <Text style={[styles.error, { color: c.error }]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 6, width: '100%' },
  label: { fontSize: 14, fontWeight: '600', marginLeft: 4 },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    height: 52,
  },
  icon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, height: '100%' },
  error: { fontSize: 12, marginLeft: 4 },
});
