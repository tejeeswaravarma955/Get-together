import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_HELP_REQUESTS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';

const HELP_TYPES = [
  { id: 'blood', label: 'Blood Donation', icon: '🩸', color: '#EF4444' },
  { id: 'emergency', label: 'Emergency', icon: '🆘', color: '#F59E0B' },
  { id: 'job', label: 'Job Referral', icon: '💼', color: '#3B82F6' },
  { id: 'hospital', label: 'Hospital', icon: '🏥', color: '#10B981' },
];

export default function HelpCircleScreen() {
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
        <Text style={styles.headerTitle}>Help Circle</Text>
        <Text style={styles.headerSub}>Friends helping friends ❤️</Text>
      </LinearGradient>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesRow}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}
      >
        {HELP_TYPES.map(type => (
          <TouchableOpacity
            key={type.id}
            style={[styles.categoryChip, { backgroundColor: c.card, borderColor: c.border }]}
          >
            <Text style={styles.categoryIcon}>{type.icon}</Text>
            <Text style={[styles.categoryLabel, { color: c.text }]}>{type.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.body}>
        <TouchableOpacity style={[styles.requestBtn, { backgroundColor: c.primary }]}>
          <Ionicons name="add" size={22} color="#FFFFFF" />
          <Text style={styles.requestBtnText}>Request Help</Text>
        </TouchableOpacity>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120, gap: 12, marginTop: 16 }}
        >
          {DUMMY_HELP_REQUESTS.map(req => (
            <GlassCard key={req.id}>
              <View style={styles.reqHeader}>
                <Avatar source={req.avatar} size={40} name={req.user} />
                <View style={styles.reqInfo}>
                  <Text style={[styles.reqUser, { color: c.text }]}>{req.user}</Text>
                  <Text style={[styles.reqTime, { color: c.textTertiary }]}>{req.time}</Text>
                </View>
                <View style={[styles.urgencyBadge, { backgroundColor: req.urgency === 'urgent' ? '#FEE2E2' : '#DBEAFE' }]}>
                  <Text style={[styles.urgencyText, { color: req.urgency === 'urgent' ? '#DC2626' : '#2563EB' }]}>
                    {req.urgency === 'urgent' ? 'Urgent' : 'Normal'}
                  </Text>
                </View>
              </View>

              <View style={styles.reqTypeRow}>
                <Text style={styles.reqTypeIcon}>
                  {req.type === 'Blood Donation' ? '🩸' : req.type === 'Job Referral' ? '💼' : req.type === 'Emergency Help' ? '🆘' : '🏥'}
                </Text>
                <Text style={[styles.reqType, { color: c.primary }]}>{req.type}</Text>
              </View>

              <Text style={[styles.reqDesc, { color: c.text }]}>{req.description}</Text>
              <Text style={[styles.reqLocation, { color: c.textSecondary }]}>📍 {req.location}</Text>

              <View style={styles.reqActions}>
                <View style={[styles.responderBadge, { backgroundColor: c.badge }]}>
                  <Ionicons name="people" size={14} color={c.primary} />
                  <Text style={[styles.responderText, { color: c.primary }]}>{req.responders} responding</Text>
                </View>
                <Button
                  title="I Can Help"
                  onPress={() => {}}
                  size="sm"
                  variant={req.urgency === 'urgent' ? 'primary' : 'outline'}
                />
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
  backBtn: { marginBottom: 12, width: 40 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', textAlign: 'center' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginTop: 4 },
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
  body: { padding: 16, flex: 1 },
  requestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 16,
  },
  requestBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  reqHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  reqInfo: { flex: 1, marginLeft: 10 },
  reqUser: { fontSize: 15, fontWeight: '700' },
  reqTime: { fontSize: 11, marginTop: 1 },
  urgencyBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  urgencyText: { fontSize: 11, fontWeight: '700' },
  reqTypeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  reqTypeIcon: { fontSize: 18 },
  reqType: { fontSize: 14, fontWeight: '700' },
  reqDesc: { fontSize: 13, lineHeight: 18, marginBottom: 8 },
  reqLocation: { fontSize: 12, marginBottom: 12 },
  reqActions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  responderBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  responderText: { fontSize: 12, fontWeight: '600' },
});
