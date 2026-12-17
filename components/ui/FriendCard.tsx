import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import GlassCard from './GlassCard';
import Avatar from './Avatar';
import Button from './Button';

interface Friend {
  id: string;
  name: string;
  nickname?: string;
  avatar: string;
  city?: string;
  college?: string;
  branch?: string;
  mutualFriends?: number;
  isOnline?: boolean;
  friendshipScore?: number;
}

interface Props {
  friend: Friend;
  variant?: 'friend' | 'suggested' | 'nearby';
  onAdd?: () => void;
  onMessage?: () => void;
}

export default function FriendCard({ friend, variant = 'friend', onAdd, onMessage }: Props) {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];

  return (
    <GlassCard style={styles.card}>
      <View style={styles.row}>
        <Avatar source={friend.avatar} size={52} isOnline={friend.isOnline} name={friend.name} />
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: c.text }]}>{friend.name}</Text>
            {friend.nickname && (
              <Text style={[styles.nickname, { color: c.textTertiary }]}>@{friend.nickname}</Text>
            )}
          </View>
          {friend.city && <Text style={[styles.detail, { color: c.textSecondary }]}>📍 {friend.city}</Text>}
          {friend.mutualFriends !== undefined && (
            <Text style={[styles.mutual, { color: c.textTertiary }]}>{friend.mutualFriends} mutual friends</Text>
          )}
          {friend.college && (
            <Text style={[styles.detail, { color: c.textSecondary }]}>{friend.college} • {friend.branch}</Text>
          )}
        </View>
      </View>

      {variant === 'suggested' && onAdd && (
        <Button title="Add Friend" onPress={onAdd} size="sm" style={{ marginTop: 10 }} />
      )}

      {variant === 'friend' && (
        <View style={styles.actions}>
          <Button title="Message" onPress={onMessage || (() => {})} size="sm" variant="outline" style={{ flex: 1 }} />
          {friend.friendshipScore && (
            <View style={[styles.scoreBadge, { backgroundColor: c.badge }]}>
              <Text style={[styles.scoreText, { color: c.primary }]}>{friend.friendshipScore} pts</Text>
            </View>
          )}
        </View>
      )}

      {variant === 'nearby' && (
        <TouchableOpacity style={[styles.meetupBtn, { backgroundColor: c.primary }]}>
          <Text style={styles.meetupText}>Suggest Meetup</Text>
        </TouchableOpacity>
      )}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
  info: { flex: 1, marginLeft: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontSize: 16, fontWeight: '700' },
  nickname: { fontSize: 12 },
  detail: { fontSize: 13, marginTop: 2 },
  mutual: { fontSize: 12, marginTop: 2 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  scoreBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  scoreText: { fontSize: 12, fontWeight: '700' },
  meetupBtn: { marginTop: 10, borderRadius: 12, padding: 10, alignItems: 'center' },
  meetupText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
