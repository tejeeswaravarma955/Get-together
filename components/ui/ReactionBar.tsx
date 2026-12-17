import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  reactions: { likes: number; loves: number; wow: number };
  comments: number;
  onReact?: (type: string) => void;
  onComment?: () => void;
}

export default function ReactionBar({ reactions, comments, onReact, onComment }: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn} onPress={() => onReact?.('like')}>
        <Ionicons name="thumbs-up-outline" size={20} color={c.textSecondary} />
        <Text style={[styles.text, { color: c.textSecondary }]}>{reactions.likes}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => onReact?.('love')}>
        <Ionicons name="heart-outline" size={20} color={c.textSecondary} />
        <Text style={[styles.text, { color: c.textSecondary }]}>{reactions.loves}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => onReact?.('wow')}>
        <Ionicons name="happy-outline" size={20} color={c.textSecondary} />
        <Text style={[styles.text, { color: c.textSecondary }]}>{reactions.wow}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={onComment}>
        <Ionicons name="chatbubble-outline" size={20} color={c.textSecondary} />
        <Text style={[styles.text, { color: c.textSecondary }]}>{comments}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  btn: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 6 },
  text: { fontSize: 13, fontWeight: '500' },
});
