import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DUMMY_FRIENDS } from '@/constants/data';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '@/components/ui/Avatar';

const MESSAGES = [
  { id: 'm1', text: 'Hey! How have you been?', sender: 'me', time: '10:30 AM' },
  { id: 'm2', text: 'I\'m good! Long time no see. When are we meeting?', sender: 'other', time: '10:32 AM' },
  { id: 'm3', text: 'This weekend? Let\'s plan something!', sender: 'me', time: '10:33 AM' },
  { id: 'm4', text: 'Sounds great! I\'ll call the others too 🎉', sender: 'other', time: '10:35 AM' },
];

export default function ChatScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const [message, setMessage] = useState('');

  const friend = DUMMY_FRIENDS.find(f => f.id === userId);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: c.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <View style={[styles.header, { backgroundColor: c.surface, borderBottomColor: c.border }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={c.text} />
        </TouchableOpacity>
        {friend && (
          <View style={styles.headerInfo}>
            <Avatar source={friend.avatar} size={36} isOnline={friend.isOnline} name={friend.name} />
            <View>
              <Text style={[styles.headerName, { color: c.text }]}>{friend.name}</Text>
              <Text style={[styles.headerStatus, { color: friend.isOnline ? c.success : c.textTertiary }]}>
                {friend.isOnline ? 'Online' : 'Offline'}
              </Text>
            </View>
          </View>
        )}
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={22} color={c.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.messages}
        contentContainerStyle={{ padding: 16, gap: 12 }}
      >
        {MESSAGES.map(msg => (
          <View
            key={msg.id}
            style={[
              styles.messageRow,
              msg.sender === 'me' ? styles.myMessage : styles.otherMessage,
            ]}
          >
            <View
              style={[
                styles.messageBubble,
                msg.sender === 'me'
                  ? { backgroundColor: c.primary, borderBottomRightRadius: 4 }
                  : { backgroundColor: c.card, borderBottomLeftRadius: 4 },
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  { color: msg.sender === 'me' ? '#FFFFFF' : c.text },
                ]}
              >
                {msg.text}
              </Text>
            </View>
            <Text
              style={[
                styles.messageTime,
                { color: c.textTertiary },
                msg.sender === 'me' && { textAlign: 'right' },
              ]}
            >
              {msg.time}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.inputBar, { backgroundColor: c.surface, borderTopColor: c.border }]}>
        <TouchableOpacity style={styles.attachBtn}>
          <Ionicons name="add-circle-outline" size={28} color={c.textSecondary} />
        </TouchableOpacity>
        <View style={[styles.inputContainer, { backgroundColor: c.inputBg }]}>
          <TextInput
            style={[styles.input, { color: c.text }]}
            placeholder="Type a message..."
            placeholderTextColor={c.textTertiary}
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity style={styles.micBtn}>
            <Ionicons name="mic-outline" size={22} color={c.textSecondary} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={[styles.sendBtn, { backgroundColor: c.primary }]}>
          <Ionicons name="send" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  headerInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerName: { fontSize: 16, fontWeight: '700' },
  headerStatus: { fontSize: 12 },
  messages: { flex: 1 },
  messageRow: { marginBottom: 4, maxWidth: '80%' },
  myMessage: { alignSelf: 'flex-end' },
  otherMessage: { alignSelf: 'flex-start' },
  messageBubble: { padding: 12, borderRadius: 16 },
  messageText: { fontSize: 14, lineHeight: 20 },
  messageTime: { fontSize: 11, marginTop: 4, marginHorizontal: 4 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  attachBtn: { padding: 4 },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 22,
    paddingHorizontal: 14,
  },
  input: { flex: 1, fontSize: 14, maxHeight: 80, paddingVertical: 8 },
  micBtn: { padding: 4 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
});
