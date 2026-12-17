import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_ACTIVE_FRIENDS, DUMMY_FRIENDS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';
import FriendCard from '@/components/ui/FriendCard';

const cityGroups = [
  { city: 'Mumbai', friends: DUMMY_FRIENDS.filter(f => f.city === 'Mumbai') },
  { city: 'Pune', friends: DUMMY_FRIENDS.filter(f => f.city === 'Pune') },
  { city: 'Bangalore', friends: DUMMY_FRIENDS.filter(f => f.city === 'Bangalore') },
  { city: 'Delhi', friends: DUMMY_FRIENDS.filter(f => f.city === 'Delhi') },
  { city: 'Hyderabad', friends: DUMMY_FRIENDS.filter(f => f.city === 'Hyderabad') },
  { city: 'Kolkata', friends: DUMMY_FRIENDS.filter(f => f.city === 'Kolkata') },
];

export default function GangRadarScreen() {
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
        <Text style={styles.headerTitle}>Gang Radar</Text>
        <Text style={styles.headerSub}>See where your crew is at 📍</Text>
      </LinearGradient>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <GlassCard style={styles.mapCard}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map-outline" size={48} color={c.textTertiary} />
            <Text style={[styles.mapText, { color: c.textSecondary }]}>Map View</Text>
            <Text style={[styles.mapSub, { color: c.textTertiary }]}>
              {DUMMY_ACTIVE_FRIENDS.length} friends nearby
            </Text>
          </View>
        </GlassCard>

        {DUMMY_ACTIVE_FRIENDS.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: c.text }]}>🟢 Active Nearby</Text>
            {DUMMY_ACTIVE_FRIENDS.map(f => (
              <FriendCard key={f.id} friend={f} variant="nearby" />
            ))}
          </>
        )}

        <Text style={[styles.sectionTitle, { color: c.text, marginTop: 16 }]}>🌍 Friends by City</Text>
        {cityGroups.filter(g => g.friends.length > 0).map(group => (
          <GlassCard key={group.city} style={styles.cityCard}>
            <View style={styles.cityHeader}>
              <Text style={[styles.cityName, { color: c.text }]}>📍 {group.city}</Text>
              <Text style={[styles.cityCount, { color: c.textSecondary }]}>{group.friends.length} friends</Text>
            </View>
            <View style={styles.cityFriends}>
              {group.friends.map(f => (
                <TouchableOpacity key={f.id} style={styles.cityFriend}>
                  <View
                    style={[
                      styles.cityAvatar,
                      { backgroundColor: c.primary },
                    ]}
                  >
                    <Text style={styles.cityAvatarText}>
                      {f.name.split(' ').map(n => n[0]).join('')}
                    </Text>
                  </View>
                  <Text style={[styles.cityFriendName, { color: c.text }]} numberOfLines={1}>
                    {f.name.split(' ')[0]}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={[styles.meetupAllBtn, { borderColor: c.primary }]}>
              <Ionicons name="people-outline" size={16} color={c.primary} />
              <Text style={[styles.meetupAllText, { color: c.primary }]}>Suggest Group Meetup</Text>
            </TouchableOpacity>
          </GlassCard>
        ))}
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
  mapCard: { marginBottom: 20, padding: 0, overflow: 'hidden' },
  mapPlaceholder: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  mapText: { fontSize: 16, fontWeight: '700' },
  mapSub: { fontSize: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '800', marginBottom: 12 },
  cityCard: { marginBottom: 12 },
  cityHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cityName: { fontSize: 16, fontWeight: '700' },
  cityCount: { fontSize: 12 },
  cityFriends: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  cityFriend: { alignItems: 'center', width: 56 },
  cityAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  cityAvatarText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  cityFriendName: { fontSize: 11, marginTop: 4, textAlign: 'center' },
  meetupAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 10,
    marginTop: 14,
  },
  meetupAllText: { fontSize: 13, fontWeight: '700' },
});
