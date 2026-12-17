import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import GlassCard from './GlassCard';
import Avatar from './Avatar';
import { Ionicons } from '@expo/vector-icons';

interface Post {
  id: string;
  userName: string;
  userNickname: string;
  userAvatar: string;
  type: string;
  content: string;
  image?: string;
  time: string;
  reactions: { likes: number; loves: number; wow: number };
  comments: number;
}

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];

  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <Avatar source={post.userAvatar} size={44} />
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: c.text }]}>{post.userName}</Text>
            <Text style={[styles.nickname, { color: c.textTertiary }]}>@{post.userNickname}</Text>
          </View>
          <Text style={[styles.time, { color: c.textTertiary }]}>{post.time}</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color={c.textTertiary} />
        </TouchableOpacity>
      </View>

      <Text style={[styles.content, { color: c.text }]}>{post.content}</Text>

      {post.image && (
        <Image source={{ uri: post.image }} style={styles.image} contentFit="cover" />
      )}

      <View style={[styles.divider, { backgroundColor: c.border }]} />

      <View style={styles.reactions}>
        <TouchableOpacity style={styles.reactionBtn}>
          <Ionicons name="thumbs-up-outline" size={18} color={c.textSecondary} />
          <Text style={[styles.reactionText, { color: c.textSecondary }]}>{post.reactions.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reactionBtn}>
          <Ionicons name="heart-outline" size={18} color={c.textSecondary} />
          <Text style={[styles.reactionText, { color: c.textSecondary }]}>{post.reactions.loves}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reactionBtn}>
          <Ionicons name="happy-outline" size={18} color={c.textSecondary} />
          <Text style={[styles.reactionText, { color: c.textSecondary }]}>{post.reactions.wow}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reactionBtn}>
          <Ionicons name="chatbubble-outline" size={18} color={c.textSecondary} />
          <Text style={[styles.reactionText, { color: c.textSecondary }]}>{post.comments}</Text>
        </TouchableOpacity>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 16 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  headerInfo: { flex: 1, marginLeft: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontSize: 15, fontWeight: '700' },
  nickname: { fontSize: 12 },
  time: { fontSize: 12, marginTop: 2 },
  content: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  image: { width: '100%', height: 200, borderRadius: 12, marginBottom: 12 },
  divider: { height: 1, marginBottom: 12 },
  reactions: { flexDirection: 'row', justifyContent: 'space-around' },
  reactionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 6 },
  reactionText: { fontSize: 13, fontWeight: '500' },
});
