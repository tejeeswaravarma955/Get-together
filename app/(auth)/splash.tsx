import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const logoScale = useSharedValue(0.3);
  const logoOpacity = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);
  const taglineTranslate = useSharedValue(20);
  const subtitleOpacity = useSharedValue(0);

  useEffect(() => {
    logoScale.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.back(1.5)) });
    logoOpacity.value = withTiming(1, { duration: 600 });
    taglineOpacity.value = withDelay(600, withTiming(1, { duration: 600 }));
    taglineTranslate.value = withDelay(600, withTiming(0, { duration: 600 }));
    subtitleOpacity.value = withDelay(1000, withTiming(1, { duration: 500 }));

    const timer = setTimeout(() => {
      router.replace('/(auth)/login' as any);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineTranslate.value }],
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  return (
    <LinearGradient
      colors={['#7C3AED', '#3B82F6', '#EC4899']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.content}>
        <Animated.View style={[styles.logoContainer, logoStyle]}>
          <View style={styles.logoInner}>
            <Text style={styles.logoText}>GT</Text>
          </View>
        </Animated.View>

        <Animated.Text style={[styles.title, taglineStyle]}>
          Get Together
        </Animated.Text>

        <Animated.View style={[styles.taglineContainer, taglineStyle]}>
          <Text style={styles.taglineQuote}>&quot;</Text>
          <Text style={styles.tagline}>Not followers... real friends.</Text>
          <Text style={styles.taglineQuote}>&quot;</Text>
        </Animated.View>

        <Animated.Text style={[styles.subtitle, subtitleStyle]}>
          Reconnect. Remember. Reunite.
        </Animated.Text>
      </View>

      <Animated.Text style={[styles.footer, subtitleStyle]}>
        Made with ❤️ for real friendships
      </Animated.Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center' },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  logoInner: {
    width: 90,
    height: 90,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 36,
    fontWeight: '900',
    color: '#7C3AED',
    letterSpacing: 2,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 1,
    marginBottom: 12,
  },
  taglineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  tagline: {
    fontSize: 15,
    fontStyle: 'italic',
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: 0.5,
  },
  taglineQuote: {
    fontSize: 20,
    color: 'rgba(255,255,255,0.6)',
    fontFamily: 'Georgia',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 20,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
  },
});
