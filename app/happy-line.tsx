import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_POSTS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '@/components/ui/PostCard';

const HAPPY_TYPES = [
  { id: 'job', label: 'Job Placement', icon: '💼' },
  { id: 'salary', label: 'Salary Hike', icon: '💰' },
  { id: 'marriage', label: 'Marriage', icon: '💍' },
  { id: 'baby', label: 'Baby Born', icon: '👶' },
  { id: 'achievement', label: 'Achievement', icon: '🏆' },
  { id: 'vehicle', label: 'New Vehicle', icon: '🚗' },
];

export default function HappyLineScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();

  const happyPosts = DUMMY_POSTS.filter(p => p.type === 'happy');

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <LinearGradient
        colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Happy Line</Text>
          <TouchableOpacity>
            <Ionicons name="add-circle" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerSub}>Share your happy moments! 🎉</Text>
      </LinearGradient>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesRow}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}
      >
        {HAPPY_TYPES.map(type => (
          <TouchableOpacity key={type.id} style={[styles.categoryChip, { backgroundColor: c.card, borderColor: c.border }]}>
            <Text style={styles.categoryIcon}>{type.icon}</Text>
            <Text style={[styles.categoryLabel, { color: c.text }]}>{type.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {happyPosts.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="happy-outline" size={48} color={c.textTertiary} />
            <Text style={[styles.emptyTitle, { color: c.text }]}>No happy posts yet</Text>
            <Text style={[styles.emptySub, { color: c.textSecondary }]}>Share your first achievement!</Text>
          </View>
        ) : (
          happyPosts.map(post => <PostCard key={post.id} post={post} />)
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
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#FFFFFF' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 6, textAlign: 'center' },
  categoriesRow: { marginTop: 16, paddingBottom: 8 },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  categoryIcon: { fontSize: 16 },
  categoryLabel: { fontSize: 13, fontWeight: '600' },
  body: { flex: 1 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60, gap: 8 },
  emptyTitle: { fontSize: 18, fontWeight: '700' },
  emptySub: { fontSize: 13 },
});
