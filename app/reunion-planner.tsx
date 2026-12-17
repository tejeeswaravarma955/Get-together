import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_REUNIONS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';

export default function ReunionPlannerScreen() {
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
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Reunion Planner</Text>
          <View style={{ width: 24 }} />
        </View>
        <Text style={styles.headerSub}>Plan your next get-together 🎉</Text>
      </LinearGradient>

      <View style={styles.body}>
        <Button
          title="Create New Reunion"
          onPress={() => {}}
          icon={<Ionicons name="add" size={20} color="#FFFFFF" />}
          style={{ marginBottom: 20 }}
        />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          {DUMMY_REUNIONS.map(reunion => (
            <GlassCard key={reunion.id} style={styles.reunionCard}>
              <View style={styles.reunionHeader}>
                <View style={[styles.reunionIcon, { backgroundColor: c.badge }]}>
                  <Ionicons name="calendar" size={24} color={c.primary} />
                </View>
                <View style={styles.reunionInfo}>
                  <Text style={[styles.reunionTitle, { color: c.text }]}>{reunion.title}</Text>
                  <Text style={[styles.reunionDate, { color: c.textSecondary }]}>{reunion.date}</Text>
                </View>
              </View>

              <View style={styles.reunionDetails}>
                <View style={styles.detailItem}>
                  <Ionicons name="location-outline" size={16} color={c.textSecondary} />
                  <Text style={[styles.detailText, { color: c.textSecondary }]}>{reunion.location}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="people-outline" size={16} color={c.textSecondary} />
                  <Text style={[styles.detailText, { color: c.textSecondary }]}>
                    {reunion.attendees}/{reunion.totalInvited} attending
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="cash-outline" size={16} color={c.textSecondary} />
                  <Text style={[styles.detailText, { color: c.textSecondary }]}>
                    ₹{reunion.expenses.toLocaleString()} budget
                  </Text>
                </View>
              </View>

              <View style={styles.reunionActions}>
                <View style={styles.pollSection}>
                  <View style={[styles.pollBadge, { backgroundColor: c.badge }]}>
                    <Ionicons name="bar-chart-outline" size={14} color={c.primary} />
                    <Text style={[styles.pollText, { color: c.primary }]}>Poll ends {reunion.pollEndDate}</Text>
                  </View>
                </View>
                <View style={styles.actionBtns}>
                  <TouchableOpacity style={[styles.actionBtn, { backgroundColor: c.inputBg }]}>
                    <Ionicons name="pizza-outline" size={18} color={c.text} />
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.actionBtn, { backgroundColor: c.inputBg }]}>
                    <Ionicons name="wallet-outline" size={18} color={c.text} />
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.actionBtn, { backgroundColor: c.inputBg }]}>
                    <Ionicons name="chatbubble-outline" size={18} color={c.text} />
                  </TouchableOpacity>
                </View>
              </View>
            </GlassCard>
          ))}
        </ScrollView>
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
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#FFFFFF' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginTop: 6 },
  body: { padding: 16, flex: 1 },
  reunionCard: { marginBottom: 16 },
  reunionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  reunionIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  reunionInfo: { marginLeft: 12, flex: 1 },
  reunionTitle: { fontSize: 17, fontWeight: '700' },
  reunionDate: { fontSize: 12, marginTop: 2 },
  reunionDetails: { gap: 8, marginBottom: 14 },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  detailText: { fontSize: 13 },
  reunionActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pollSection: { flex: 1 },
  pollBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, alignSelf: 'flex-start' },
  pollText: { fontSize: 11, fontWeight: '600' },
  actionBtns: { flexDirection: 'row', gap: 8 },
  actionBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
