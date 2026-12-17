import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_FRIENDS, DUMMY_SUGGESTED_FRIENDS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import FriendCard from '@/components/ui/FriendCard';
import Avatar from '@/components/ui/Avatar';

export default function FriendsScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'friends' | 'suggested'>('friends');

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <LinearGradient
        colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <Text style={styles.headerTitle}>Friends Circle</Text>
        <Text style={styles.headerSub}>{DUMMY_FRIENDS.length} friends connected</Text>

        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'friends' && styles.tabActive]}
            onPress={() => setActiveTab('friends')}
          >
            <Text style={[styles.tabText, activeTab === 'friends' && styles.tabTextActive]}>
              My Friends
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'suggested' && styles.tabActive]}
            onPress={() => setActiveTab('suggested')}
          >
            <Text style={[styles.tabText, activeTab === 'suggested' && styles.tabTextActive]}>
              Suggestions
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'friends' ? (
          <>
            <TouchableOpacity
              style={[styles.searchBar, { backgroundColor: c.inputBg, borderColor: c.border }]}
              onPress={() => {}}
            >
              <Ionicons name="search-outline" size={20} color={c.textSecondary} />
              <Text style={[styles.searchText, { color: c.textTertiary }]}>Search friends...</Text>
            </TouchableOpacity>
            {DUMMY_FRIENDS.map(friend => (
              <FriendCard
                key={friend.id}
                friend={friend}
                variant="friend"
                onMessage={() => router.push(`/chat?userId=${friend.id}` as any)}
              />
            ))}
          </>
        ) : (
          <>
            <Text style={[styles.suggestionInfo, { color: c.textSecondary }]}>
              Based on your college and batch
            </Text>
            {DUMMY_SUGGESTED_FRIENDS.map(friend => (
              <FriendCard
                key={friend.id}
                friend={friend}
                variant="suggested"
                onAdd={() => {}}
              />
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', textAlign: 'center' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginTop: 4 },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 14,
    padding: 4,
    marginTop: 16,
  },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  tabActive: { backgroundColor: '#FFFFFF' },
  tabText: { fontSize: 14, fontWeight: '600', color: 'rgba(255,255,255,0.8)' },
  tabTextActive: { color: '#7C3AED' },
  body: { padding: 16, flex: 1 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
  },
  searchText: { fontSize: 14 },
  suggestionInfo: { fontSize: 13, marginBottom: 16, fontStyle: 'italic' },
});
