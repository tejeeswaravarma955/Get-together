import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_CHAT_TOPICS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';

export default function AISundayChatScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();

  const categories = [...new Set(DUMMY_CHAT_TOPICS.map(t => t.category))];

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <LinearGradient
        colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Sunday Chat</Text>
        <Text style={styles.headerSub}>Let AI spark the conversation 🤖</Text>
      </LinearGradient>

      <View style={styles.body}>
        <GlassCard style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <View style={styles.aiIcon}>
              <Ionicons name="sparkles" size={24} color="#7C3AED" />
            </View>
            <View style={styles.aiInfo}>
              <Text style={[styles.aiTitle, { color: c.text }]}>AI Chat Assistant</Text>
              <Text style={[styles.aiStatus, { color: c.success }]}>● Ready to chat</Text>
            </View>
          </View>
          <Text style={[styles.aiDesc, { color: c.textSecondary }]}>
            Pick a topic and I&apos;ll guide the conversation with your friends!
          </Text>
        </GlassCard>

        {categories.map(category => (
          <View key={category} style={styles.categorySection}>
            <Text style={[styles.categoryLabel, { color: c.textSecondary }]}>
              {category === 'College Memories' ? '🎓' : category === 'Movies' ? '🎬' : category === 'Relationships' ? '💕' : category === 'Life Discussions' ? '💭' : '😂'} {category}
            </Text>
            {DUMMY_CHAT_TOPICS.filter(t => t.category === category).map(topic => (
              <TouchableOpacity
                key={topic.id}
                style={[styles.topicCard, { backgroundColor: c.card, borderColor: c.border }]}
                activeOpacity={0.7}
              >
                <Text style={styles.topicIcon}>{topic.icon}</Text>
                <View style={styles.topicInfo}>
                  <Text style={[styles.topicTitle, { color: c.text }]}>{topic.title}</Text>
                  <Text style={[styles.topicCategory, { color: c.textTertiary }]}>{topic.category}</Text>
                </View>
                <Ionicons name="play-circle" size={28} color={c.primary} />
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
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
  backBtn: { marginBottom: 12, width: 40 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', textAlign: 'center' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginTop: 4 },
  body: { padding: 16, flex: 1 },
  aiCard: { marginBottom: 20 },
  aiHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  aiIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiInfo: { marginLeft: 12, flex: 1 },
  aiTitle: { fontSize: 16, fontWeight: '700' },
  aiStatus: { fontSize: 12, marginTop: 2 },
  aiDesc: { fontSize: 13, lineHeight: 18 },
  categorySection: { marginBottom: 20 },
  categoryLabel: { fontSize: 14, fontWeight: '700', marginBottom: 10, letterSpacing: 0.5 },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  topicIcon: { fontSize: 28 },
  topicInfo: { flex: 1 },
  topicTitle: { fontSize: 14, fontWeight: '600' },
  topicCategory: { fontSize: 11, marginTop: 2 },
});
