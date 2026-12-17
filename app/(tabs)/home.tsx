import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState, useCallback } from 'react';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_POSTS, DUMMY_FRIENDS, DUMMY_USER } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';
import PostCard from '@/components/ui/PostCard';

export default function HomeScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const onlineFriends = DUMMY_FRIENDS.filter(f => f.isOnline);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: c.background }]}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <LinearGradient
        colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Hello, {DUMMY_USER.name}! 👋</Text>
            <Text style={styles.greetingSub}>Welcome back to your circle</Text>
          </View>
          <TouchableOpacity style={styles.notifBtn}>
            <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.quickActions}
          contentContainerStyle={{ gap: 10 }}
        >
          <TouchableOpacity style={styles.actionChip} onPress={() => router.push('/happy-line' as any)}>
            <Ionicons name="happy-outline" size={18} color="#7C3AED" />
            <Text style={styles.actionChipText}>Happy Line</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionChip} onPress={() => router.push('/help-circle' as any)}>
            <Ionicons name="heart-circle-outline" size={18} color="#EC4899" />
            <Text style={styles.actionChipText}>Help Circle</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionChip} onPress={() => router.push('/ai-sunday-chat' as any)}>
            <Ionicons name="chatbubbles-outline" size={18} color="#3B82F6" />
            <Text style={styles.actionChipText}>AI Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionChip} onPress={() => router.push('/gang-radar' as any)}>
            <Ionicons name="locate-outline" size={18} color="#10B981" />
            <Text style={styles.actionChipText}>Gang Radar</Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>

      <View style={styles.body}>
        {onlineFriends.length > 0 && (
          <GlassCard style={styles.onlineSection}>
            <Text style={[styles.sectionTitle, { color: c.text }]}>🟢 Online Now</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
              {onlineFriends.map(friend => (
                <TouchableOpacity key={friend.id} style={styles.onlineFriend}>
                  <Avatar source={friend.avatar} size={56} isOnline name={friend.name} />
                  <Text style={[styles.onlineName, { color: c.textSecondary }]} numberOfLines={1}>
                    {friend.name.split(' ')[0]}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </GlassCard>
        )}

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: c.text }]}>Recent Updates</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: c.primary }]}>See All</Text>
          </TouchableOpacity>
        </View>

        {DUMMY_POSTS.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 20 },
  headerGradient: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: { fontSize: 22, fontWeight: '900', color: '#FFFFFF' },
  greetingSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  notifBtn: { position: 'relative', padding: 4 },
  notifDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: '#7C3AED',
  },
  quickActions: { marginTop: 4 },
  actionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionChipText: { fontSize: 13, fontWeight: '700', color: '#1E293B' },
  body: { padding: 16 },
  onlineSection: { marginBottom: 16 },
  onlineFriend: { alignItems: 'center', marginRight: 16, width: 64 },
  onlineName: { fontSize: 11, marginTop: 4, textAlign: 'center' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  seeAll: { fontSize: 13, fontWeight: '600' },
});
