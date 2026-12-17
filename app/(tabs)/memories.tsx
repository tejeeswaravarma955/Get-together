import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Image } from 'expo-image';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_MEMORIES } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '@/components/ui/GlassCard';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 44) / 2;

export default function MemoriesScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <LinearGradient
        colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Memory Timeline</Text>
          <TouchableOpacity>
            <Ionicons name="add-circle" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerSub}>47 memories together</Text>
      </LinearGradient>

      <ScrollView
        style={styles.body}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryRow}
          contentContainerStyle={{ gap: 10 }}
        >
          {['All', 'Photos', 'Videos', 'Trips', 'Farewell', 'Events'].map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryChip, { backgroundColor: c.inputBg, borderColor: c.border }]}
            >
              <Text style={[styles.categoryText, { color: c.text }]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.masonry}>
          {DUMMY_MEMORIES.map((memory, index) => (
            <TouchableOpacity key={memory.id} style={styles.memoryCard}>
              <Image
                source={{ uri: memory.image }}
                style={[
                  styles.memoryImage,
                  { height: index % 2 === 0 ? 240 : 180 },
                ]}
                contentFit="cover"
              />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.memoryOverlay}
              >
                <Text style={styles.memoryTitle}>{memory.title}</Text>
                <Text style={styles.memoryDate}>{memory.date}</Text>
                <Text style={styles.memoryFriends}>
                  with {memory.friends.join(', ')}
                </Text>
              </LinearGradient>
              {memory.liked && (
                <View style={styles.likedBadge}>
                  <Ionicons name="heart" size={14} color="#EF4444" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#FFFFFF' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  body: { padding: 16, flex: 1 },
  categoryRow: { marginBottom: 16 },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  categoryText: { fontSize: 13, fontWeight: '600' },
  masonry: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  memoryCard: {
    width: COLUMN_WIDTH,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  memoryImage: { width: '100%', borderRadius: 16 },
  memoryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  memoryTitle: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  memoryDate: { color: 'rgba(255,255,255,0.8)', fontSize: 11, marginTop: 2 },
  memoryFriends: { color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 2 },
  likedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
  },
});
