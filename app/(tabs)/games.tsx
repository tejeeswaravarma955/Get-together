import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_GAMES, DUMMY_ACTIVE_FRIENDS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';

const GAME_TYPES = [
  { id: 'movie', title: 'Movie Battles', icon: '🎬', desc: 'Which movie is better?' },
  { id: 'roast', title: 'Roast Battles', icon: '🔥', desc: 'Funniest roast wins' },
  { id: 'relationship', title: 'Relationship Qs', icon: '💕', desc: 'Answer truthfully' },
  { id: 'rapid', title: 'Rapid Fire', icon: '⚡', desc: 'Answer fast!' },
  { id: 'vote', title: 'Voting Challenges', icon: '🗳️', desc: 'Vote on anything' },
];

export default function GamesScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <LinearGradient
        colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <Text style={styles.headerTitle}>Team Games</Text>
        <Text style={styles.headerSub}>AI divides your crew into 2 teams</Text>
      </LinearGradient>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionLabel, { color: c.textSecondary }]}>Active Games</Text>

        {DUMMY_GAMES.map(game => (
          <GlassCard key={game.id} style={styles.gameCard}>
            <View style={styles.gameHeader}>
              <Text style={[styles.gameTitle, { color: c.text }]}>{game.title}</Text>
              <View style={[
                styles.gameStatus,
                { backgroundColor: game.status === 'active' ? '#D1FAE5' : '#FEF3C7' },
              ]}>
                <Text style={[
                  styles.gameStatusText,
                  { color: game.status === 'active' ? '#065F46' : '#92400E' },
                ]}>
                  {game.status === 'active' ? 'Live' : 'Completed'}
                </Text>
              </View>
            </View>
            <Text style={[styles.gameDesc, { color: c.textSecondary }]}>{game.description}</Text>

            <View style={styles.teams}>
              <View style={styles.team}>
                <Text style={[styles.teamName, { color: c.primary }]}>🔥 {game.teamA.name}</Text>
                <View style={styles.teamMembers}>
                  {game.teamA.members.map((m, i) => (
                    <Text key={i} style={[styles.member, { color: c.textSecondary }]}>{m}</Text>
                  ))}
                </View>
                <Text style={[styles.score, { color: c.text }]}>{game.teamA.score} pts</Text>
              </View>
              <Text style={[styles.vs, { color: c.textTertiary }]}>VS</Text>
              <View style={styles.team}>
                <Text style={[styles.teamName, { color: c.accent }]}>💧 {game.teamB.name}</Text>
                <View style={styles.teamMembers}>
                  {game.teamB.members.map((m, i) => (
                    <Text key={i} style={[styles.member, { color: c.textSecondary }]}>{m}</Text>
                  ))}
                </View>
                <Text style={[styles.score, { color: c.text }]}>{game.teamB.score} pts</Text>
              </View>
            </View>

            {game.status === 'active' && (
              <Button title="Join Game" onPress={() => {}} size="sm" style={{ marginTop: 12 }} />
            )}
          </GlassCard>
        ))}

        <Text style={[styles.sectionLabel, { color: c.textSecondary, marginTop: 20 }]}>
          Start a New Game
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingBottom: 8 }}
        >
          {GAME_TYPES.map(game => (
            <TouchableOpacity key={game.id} style={[styles.gameTypeCard, { backgroundColor: c.card, borderColor: c.border }]}>
              <Text style={styles.gameTypeIcon}>{game.icon}</Text>
              <Text style={[styles.gameTypeTitle, { color: c.text }]}>{game.title}</Text>
              <Text style={[styles.gameTypeDesc, { color: c.textSecondary }]}>{game.desc}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={[styles.sectionLabel, { color: c.textSecondary, marginTop: 20 }]}>
          🟢 Players Online
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16 }}>
          {DUMMY_ACTIVE_FRIENDS.map(f => (
            <TouchableOpacity key={f.id} style={styles.playerCard}>
              <Avatar source={f.avatar} size={60} isOnline name={f.name} />
              <Text style={[styles.playerName, { color: c.text }]} numberOfLines={1}>
                {f.name.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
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
  body: { padding: 16, flex: 1 },
  sectionLabel: { fontSize: 14, fontWeight: '700', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 },
  gameCard: { marginBottom: 16 },
  gameHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  gameTitle: { fontSize: 18, fontWeight: '800' },
  gameStatus: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  gameStatusText: { fontSize: 11, fontWeight: '700' },
  gameDesc: { fontSize: 13, marginBottom: 14 },
  teams: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  team: { flex: 1 },
  teamName: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  teamMembers: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  member: { fontSize: 12 },
  vs: { fontSize: 16, fontWeight: '900' },
  score: { fontSize: 16, fontWeight: '800', marginTop: 4 },
  gameTypeCard: {
    width: 140,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
  },
  gameTypeIcon: { fontSize: 28, marginBottom: 8 },
  gameTypeTitle: { fontSize: 13, fontWeight: '700', textAlign: 'center' },
  gameTypeDesc: { fontSize: 11, textAlign: 'center', marginTop: 4 },
  playerCard: { alignItems: 'center', width: 72 },
  playerName: { fontSize: 12, fontWeight: '600', marginTop: 6, textAlign: 'center' },
});
