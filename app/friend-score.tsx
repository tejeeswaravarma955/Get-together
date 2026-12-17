import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_USER, DUMMY_RANKINGS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';

export default function FriendScoreScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();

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
        <Text style={styles.headerTitle}>Friendship Score</Text>
        <Text style={styles.headerSub}>Your bond, measured 💪</Text>
      </LinearGradient>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <GlassCard style={styles.scoreCard}>
          <View style={styles.scoreMain}>
            <Text style={[styles.scoreNumber, { color: c.primary }]}>{DUMMY_USER.friendshipScore}</Text>
            <Text style={[styles.scoreLabel, { color: c.textSecondary }]}>Total Points</Text>
          </View>
          <View style={styles.scoreDetails}>
            <View style={styles.scoreStat}>
              <Ionicons name="flame" size={20} color="#F59E0B" />
              <Text style={[styles.scoreStatValue, { color: c.text }]}>{DUMMY_USER.streak}</Text>
              <Text style={[styles.scoreStatLabel, { color: c.textSecondary }]}>Day Streak</Text>
            </View>
            <View style={styles.scoreStat}>
              <Ionicons name="speedometer-outline" size={20} color="#3B82F6" />
              <Text style={[styles.scoreStatValue, { color: c.text }]}>{DUMMY_USER.activityScore}</Text>
              <Text style={[styles.scoreStatLabel, { color: c.textSecondary }]}>Activity</Text>
            </View>
            <View style={styles.scoreStat}>
              <Ionicons name="trophy-outline" size={20} color="#8B5CF6" />
              <Text style={[styles.scoreStatValue, { color: c.text }]}>#{DUMMY_USER.groupRank}</Text>
              <Text style={[styles.scoreStatLabel, { color: c.textSecondary }]}>Rank</Text>
            </View>
          </View>
        </GlassCard>

        <Text style={[styles.sectionTitle, { color: c.text }]}>🏆 Group Rankings</Text>

        {DUMMY_RANKINGS.map((p, index) => {
          const isMe = p.id === DUMMY_USER.id;
          const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : null;

          return (
            <GlassCard
              key={p.id}
              style={[
                styles.rankCard,
                isMe ? { borderColor: c.primary, borderWidth: 2 } : {},
              ]}
            >
              <View style={styles.rankLeft}>
                <Text style={[styles.rankNumber, { color: c.text }]}>
                  {medal || `#${p.rank}`}
                </Text>
                <Avatar source={p.avatar} size={44} name={p.name} />
                <View style={styles.rankInfo}>
                  <Text style={[styles.rankName, { color: c.text }]}>
                    {p.name} {isMe && '(You)'}
                  </Text>
                  <Text style={[styles.rankNickname, { color: c.textTertiary }]}>@{p.nickname}</Text>
                </View>
              </View>
              <View style={styles.rankRight}>
                <Text style={[styles.rankScore, { color: c.primary }]}>{p.score}</Text>
                <View style={[styles.streakBadge, { backgroundColor: '#FEF3C7' }]}>
                  <Ionicons name="flame" size={12} color="#F59E0B" />
                  <Text style={[styles.streakText, { color: '#92400E' }]}>{p.streak}</Text>
                </View>
              </View>
            </GlassCard>
          );
        })}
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
  backBtn: { marginBottom: 12, width: 40 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', textAlign: 'center' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginTop: 4 },
  body: { padding: 16, flex: 1 },
  scoreCard: { marginBottom: 24 },
  scoreMain: { alignItems: 'center', paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.06)' },
  scoreNumber: { fontSize: 48, fontWeight: '900' },
  scoreLabel: { fontSize: 14, fontWeight: '600', marginTop: 4 },
  scoreDetails: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 16 },
  scoreStat: { alignItems: 'center', gap: 4 },
  scoreStatValue: { fontSize: 18, fontWeight: '800' },
  scoreStatLabel: { fontSize: 11 },
  sectionTitle: { fontSize: 17, fontWeight: '800', marginBottom: 12 },
  rankCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  rankLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  rankNumber: { fontSize: 20, fontWeight: '800', width: 36 },
  rankInfo: { flex: 1 },
  rankName: { fontSize: 15, fontWeight: '700' },
  rankNickname: { fontSize: 11, marginTop: 1 },
  rankRight: { alignItems: 'flex-end', gap: 4 },
  rankScore: { fontSize: 18, fontWeight: '800' },
  streakBadge: { flexDirection: 'row', alignItems: 'center', gap: 2, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  streakText: { fontSize: 11, fontWeight: '700' },
});
