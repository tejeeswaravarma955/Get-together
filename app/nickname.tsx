import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_FRIENDS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';

const nicknames = [
  { id: 'n1', friendId: '2', suggested: 'Pri-Pri', status: 'pending' },
  { id: 'n2', friendId: '3', suggested: 'Sunny Boy', status: 'approved' },
  { id: 'n3', friendId: '7', suggested: 'Ro-Ro', status: 'rejected' },
];

export default function NicknameScreen() {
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
        <Text style={styles.headerTitle}>Nickname Settings</Text>
        <Text style={styles.headerSub}>Your nickname: @{DUMMY_FRIENDS[0].nickname}</Text>
      </LinearGradient>

      <View style={styles.body}>
        <GlassCard style={styles.yourNickname}>
          <Text style={[styles.sectionLabel, { color: c.textSecondary }]}>Your Current Nickname</Text>
          <View style={styles.nicknameRow}>
            <Avatar source={DUMMY_FRIENDS[0].avatar} size={52} name={DUMMY_FRIENDS[0].name} />
            <View style={styles.nicknameInfo}>
              <Text style={[styles.nicknameName, { color: c.text }]}>{DUMMY_FRIENDS[0].name}</Text>
              <View style={styles.nicknameBadgeRow}>
                <View style={[styles.nicknameBadge, { backgroundColor: c.badge }]}>
                  <Text style={[styles.nicknameBadgeText, { color: c.primary }]}>@{DUMMY_FRIENDS[0].nickname}</Text>
                </View>
                <Text style={[styles.nicknameStatus, { color: c.success }]}>Approved ✓</Text>
              </View>
            </View>
          </View>
        </GlassCard>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionLabel, { color: c.text }]}>Suggested Nicknames</Text>
          <TouchableOpacity style={[styles.suggestBtn, { backgroundColor: c.primary }]}>
            <Ionicons name="add" size={18} color="#FFFFFF" />
            <Text style={styles.suggestBtnText}>Suggest</Text>
          </TouchableOpacity>
        </View>

        {nicknames.map(item => {
          const friend = DUMMY_FRIENDS.find(f => f.id === item.friendId);
          if (!friend) return null;

          return (
            <GlassCard key={item.id} style={styles.nicknameCard}>
              <Avatar source={friend.avatar} size={44} name={friend.name} />
              <View style={styles.cardInfo}>
                <Text style={[styles.cardName, { color: c.text }]}>{friend.name}</Text>
                <Text style={[styles.cardSuggested, { color: c.textSecondary }]}>
                  Suggested: <Text style={{ fontWeight: '700', color: c.primary }}>{item.suggested}</Text>
                </Text>
              </View>
              <View style={styles.cardActions}>
                {item.status === 'pending' && (
                  <View style={styles.pendingActions}>
                    <TouchableOpacity style={[styles.actionIcon, { backgroundColor: '#D1FAE5' }]}>
                      <Ionicons name="checkmark" size={18} color="#065F46" />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionIcon, { backgroundColor: '#FEE2E2' }]}>
                      <Ionicons name="close" size={18} color="#DC2626" />
                    </TouchableOpacity>
                  </View>
                )}
                {item.status === 'approved' && (
                  <View style={[styles.statusBadge, { backgroundColor: '#D1FAE5' }]}>
                    <Text style={[styles.statusText, { color: '#065F46' }]}>✓ Approved</Text>
                  </View>
                )}
                {item.status === 'rejected' && (
                  <View style={[styles.statusBadge, { backgroundColor: '#FEE2E2' }]}>
                    <Text style={[styles.statusText, { color: '#DC2626' }]}>✕ Rejected</Text>
                  </View>
                )}
              </View>
            </GlassCard>
          );
        })}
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
  yourNickname: { marginBottom: 20 },
  sectionLabel: { fontSize: 13, fontWeight: '700', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  nicknameRow: { flexDirection: 'row', alignItems: 'center' },
  nicknameInfo: { marginLeft: 12 },
  nicknameName: { fontSize: 16, fontWeight: '700' },
  nicknameBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  nicknameBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  nicknameBadgeText: { fontSize: 12, fontWeight: '700' },
  nicknameStatus: { fontSize: 12, fontWeight: '600' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  suggestBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 },
  suggestBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  nicknameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardInfo: { flex: 1, marginLeft: 12 },
  cardName: { fontSize: 15, fontWeight: '600' },
  cardSuggested: { fontSize: 12, marginTop: 2 },
  cardActions: {},
  pendingActions: { flexDirection: 'row', gap: 6 },
  actionIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  statusText: { fontSize: 11, fontWeight: '700' },
});
