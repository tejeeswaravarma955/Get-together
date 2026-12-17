import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '@/components/ui/Avatar';
import GlassCard from '@/components/ui/GlassCard';

const DUMMY_GROUPS = [
  { id: 'g1', name: 'CS Batch 2020', members: 8, lastMsg: 'See you all at the reunion! 🎉', time: '2m ago', unread: 3, avatar: ['https://i.pravatar.cc/150?u=priya', 'https://i.pravatar.cc/150?u=amit'] },
  { id: 'g2', name: 'Weekend Trip Plans', members: 5, lastMsg: 'I\'ll book the tickets', time: '1h ago', unread: 0, avatar: ['https://i.pravatar.cc/150?u=vikram', 'https://i.pravatar.cc/150?u=neha'] },
  { id: 'g3', name: 'Game Squad', members: 6, lastMsg: 'Ready for the next match? ⚡', time: '3h ago', unread: 1, avatar: ['https://i.pravatar.cc/150?u=rohit', 'https://i.pravatar.cc/150?u=ananya'] },
];

export default function GroupChatScreen() {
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
        <Text style={styles.headerTitle}>Group Chats</Text>
        <Text style={styles.headerSub}>Stay connected with your circles</Text>
      </LinearGradient>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={[styles.createBtn, { borderColor: c.primary, backgroundColor: c.card }]}
        >
          <Ionicons name="add" size={22} color={c.primary} />
          <Text style={[styles.createText, { color: c.primary }]}>Create New Group</Text>
        </TouchableOpacity>

        {DUMMY_GROUPS.map(group => (
          <TouchableOpacity key={group.id} activeOpacity={0.7}>
            <GlassCard style={styles.groupCard}>
              <View style={styles.groupAvatars}>
                {group.avatar.map((url, i) => (
                  <View key={i} style={{ marginLeft: i > 0 ? -12 : 0 }}>
                    <Avatar source={url} size={40} />
                  </View>
                ))}
                <View style={[styles.memberCountBadge, { backgroundColor: c.primary }]}>
                  <Text style={styles.memberCountText}>+{group.members}</Text>
                </View>
              </View>
              <View style={styles.groupInfo}>
                <Text style={[styles.groupName, { color: c.text }]}>{group.name}</Text>
                <Text style={[styles.groupLastMsg, { color: c.textSecondary }]} numberOfLines={1}>
                  {group.lastMsg}
                </Text>
              </View>
              <View style={styles.groupMeta}>
                <Text style={[styles.groupTime, { color: c.textTertiary }]}>{group.time}</Text>
                {group.unread > 0 && (
                  <View style={[styles.unreadBadge, { backgroundColor: c.primary }]}>
                    <Text style={styles.unreadText}>{group.unread}</Text>
                  </View>
                )}
              </View>
            </GlassCard>
          </TouchableOpacity>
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
  body: { flex: 1 },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  createText: { fontSize: 15, fontWeight: '700' },
  groupCard: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  groupAvatars: { flexDirection: 'row', alignItems: 'center', marginRight: 12 },
  memberCountBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  memberCountText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  groupInfo: { flex: 1 },
  groupName: { fontSize: 16, fontWeight: '700' },
  groupLastMsg: { fontSize: 13, marginTop: 2 },
  groupMeta: { alignItems: 'flex-end', gap: 6 },
  groupTime: { fontSize: 11 },
  unreadBadge: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  unreadText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
});
