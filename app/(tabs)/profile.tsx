import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image } from 'expo-image';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_USER, DUMMY_RANKINGS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';

export default function ProfileScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();
  const [isDark, setIsDark] = useState(scheme === 'dark');

  const toggleDark = (val: boolean) => {
    setIsDark(val);
  };

  const menuItems = [
    { icon: 'trophy-outline', label: 'Friendship Score', route: '/friend-score' },
    { icon: 'happy-outline', label: 'Happy Line', route: '/happy-line' },
    { icon: 'heart-circle-outline', label: 'Help Circle', route: '/help-circle' },
    { icon: 'chatbubbles-outline', label: 'AI Sunday Chat', route: '/ai-sunday-chat' },
    { icon: 'calendar-outline', label: 'Reunion Planner', route: '/reunion-planner' },
    { icon: 'locate-outline', label: 'Gang Radar', route: '/gang-radar' },
    { icon: 'at-outline', label: 'Nickname Settings', route: '/nickname' },
    { icon: 'chatbox-outline', label: 'Group Chat', route: '/group-chat' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: c.background }]}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <LinearGradient
        colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <View style={styles.profileHeader}>
          <View style={styles.avatarWrapper}>
            <Avatar source={DUMMY_USER.avatar} size={88} name={DUMMY_USER.name} />
            <TouchableOpacity style={styles.editBtn}>
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>{DUMMY_USER.name}</Text>
          <Text style={styles.nickname}>@{DUMMY_USER.nickname}</Text>
          <View style={styles.badges}>
            <Badge label={`${DUMMY_USER.streak} 🔥 Streak`} variant="warning" />
            <Badge label={`#${DUMMY_USER.groupRank} in Group`} variant="primary" />
          </View>
        </View>
      </LinearGradient>

      <View style={styles.body}>
        <GlassCard style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: c.primary }]}>{DUMMY_USER.friendshipScore}</Text>
              <Text style={[styles.statLabel, { color: c.textSecondary }]}>Score</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: c.border }]} />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: c.secondary }]}>{DUMMY_USER.friendsCount}</Text>
              <Text style={[styles.statLabel, { color: c.textSecondary }]}>Friends</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: c.border }]} />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: c.accent }]}>{DUMMY_USER.memoriesCount}</Text>
              <Text style={[styles.statLabel, { color: c.textSecondary }]}>Memories</Text>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="school-outline" size={20} color={c.primary} />
            <Text style={[styles.infoText, { color: c.text }]}>
              {DUMMY_USER.college} • {DUMMY_USER.branch} • Section {DUMMY_USER.section}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color={c.secondary} />
            <Text style={[styles.infoText, { color: c.text }]}>Batch of {DUMMY_USER.passoutYear}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color={c.accent} />
            <Text style={[styles.infoText, { color: c.text }]}>{DUMMY_USER.city}</Text>
          </View>
        </GlassCard>

        {menuItems.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.menuItem, { borderBottomColor: c.border }]}
            onPress={() => router.push(item.route as unknown as any)}
          >
            <View style={styles.menuLeft}>
              <Ionicons name={item.icon as any} size={22} color={c.primary} />
              <Text style={[styles.menuLabel, { color: c.text }]}>{item.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={c.textTertiary} />
          </TouchableOpacity>
        ))}

        <View style={[styles.menuItem, { borderBottomColor: c.border }]}>
          <View style={styles.menuLeft}>
            <Ionicons name="moon-outline" size={22} color={c.primary} />
            <Text style={[styles.menuLabel, { color: c.text }]}>Dark Mode</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleDark}
            trackColor={{ false: '#CBD5E1', true: c.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        <TouchableOpacity
          style={[styles.logoutBtn, { borderColor: c.error }]}
          onPress={() => router.replace('/(auth)/login' as any)}
        >
          <Ionicons name="log-out-outline" size={20} color={c.error} />
          <Text style={[styles.logoutText, { color: c.error }]}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileHeader: { alignItems: 'center' },
  avatarWrapper: { position: 'relative', marginBottom: 12 },
  editBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#7C3AED',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  name: { fontSize: 24, fontWeight: '900', color: '#FFFFFF' },
  nickname: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  badges: { flexDirection: 'row', gap: 8, marginTop: 10 },
  body: { padding: 16 },
  statsCard: { marginBottom: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  stat: { alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '900' },
  statLabel: { fontSize: 12, marginTop: 2 },
  statDivider: { width: 1, height: 40 },
  infoCard: { marginBottom: 16, gap: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  infoText: { fontSize: 14, fontWeight: '500' },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  menuLabel: { fontSize: 15, fontWeight: '600' },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 2,
    borderRadius: 16,
    padding: 14,
    marginTop: 20,
  },
  logoutText: { fontSize: 15, fontWeight: '700' },
});
