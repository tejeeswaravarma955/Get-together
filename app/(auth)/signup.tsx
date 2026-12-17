import {
  View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function SignupScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme ?? 'light'];
  const router = useRouter();
  const [step, setStep] = useState(1);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [branch, setBranch] = useState('');
  const [section, setSection] = useState('');
  const [passoutYear, setPassoutYear] = useState('');

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: c.background }]}
        contentContainerStyle={styles.content}
      >
        <LinearGradient
          colors={[c.gradientStart, c.gradientMid, c.gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Join Get Together</Text>
            <Text style={styles.subtitle}>Step {step} of 2</Text>
          </View>
          <View style={styles.steps}>
            <View style={[styles.step, step >= 1 && styles.stepActive]} />
            <View style={[styles.stepLine, { backgroundColor: 'rgba(255,255,255,0.3)' }]} />
            <View style={[styles.step, step >= 2 && styles.stepActive]} />
          </View>
        </LinearGradient>

        <View style={[styles.formContainer, { backgroundColor: c.surface }]}>
          {step === 1 ? (
            <>
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={name}
                onChangeText={setName}
                icon={<Ionicons name="person-outline" size={20} color={c.textSecondary} />}
              />
              <Input
                label="Phone Number"
                placeholder="Enter your phone number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                icon={<Ionicons name="call-outline" size={20} color={c.textSecondary} />}
              />
              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                icon={<Ionicons name="mail-outline" size={20} color={c.textSecondary} />}
              />
              <Button
                title="Next - College Details"
                onPress={() => setStep(2)}
                style={{ marginTop: 8 }}
              />
            </>
          ) : (
            <>
              <Input
                label="College Name"
                placeholder="Enter your college name"
                value={college}
                onChangeText={setCollege}
                icon={<Ionicons name="school-outline" size={20} color={c.textSecondary} />}
              />
              <Input
                label="Branch"
                placeholder="e.g. Computer Science"
                value={branch}
                onChangeText={setBranch}
                icon={<Ionicons name="code-outline" size={20} color={c.textSecondary} />}
              />
              <Input
                label="Section"
                placeholder="e.g. A, B, C"
                value={section}
                onChangeText={setSection}
              />
              <Input
                label="Passout Year"
                placeholder="e.g. 2020"
                value={passoutYear}
                onChangeText={setPassoutYear}
                keyboardType="number-pad"
              />

              <View style={styles.btnRow}>
                <Button
                  title="Back"
                  variant="outline"
                  onPress={() => setStep(1)}
                  style={{ flex: 1 }}
                />
                <Button
                  title="Create Account"
                    onPress={() => router.replace('/(tabs)/home' as any)}
                  style={{ flex: 1 }}
                />
              </View>
            </>
          )}

          <View style={styles.loginRow}>
            <Text style={[styles.loginText, { color: c.textSecondary }]}>
              Already have an account?
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login' as any)}>
              <Text style={[styles.loginLink, { color: c.primary }]}> Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flexGrow: 1 },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backBtn: { marginBottom: 16, width: 40 },
  headerContent: { alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '900', color: '#FFFFFF' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  steps: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  step: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  stepActive: { backgroundColor: '#FFFFFF', width: 32, borderRadius: 6 },
  stepLine: { width: 40, height: 2 },
  formContainer: {
    flex: 1,
    marginTop: -20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    gap: 8,
  },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  loginText: { fontSize: 14 },
  loginLink: { fontSize: 14, fontWeight: '700' },
});
