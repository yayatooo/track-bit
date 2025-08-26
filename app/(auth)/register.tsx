import { KeyboardAvoidingView, Platform, Text, TextInput, View, Pressable } from 'react-native';
import { Container } from 'components/Container';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { GlassBlurBg } from 'components/glass-blurbg';
import { Image } from 'expo-image';

export default function RegisterScreen() {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.select({ ios: 64, android: 0 })}
      className="flex-1">
      <View className="flex-1">
        {/* background gradient */}
        <GlassBlurBg />
        <Container>
          <View className="flex-1 justify-center">
            <View className="mb-8 items-center pb-4">
              <Image
                source={require('../../assets/logo.png')}
                style={{ width: 120, height: 120, resizeMode: 'contain' }}
              />
              <Text className="mb-1 text-center text-3xl font-bold text-white/80">Trackbit</Text>
            </View>

            {/* glass card */}
            <BlurView
              intensity={40}
              tint={Platform.OS === 'ios' ? 'light' : 'default'}
              className="overflow-hidden rounded-3xl">
              <View className="border border-white/30 bg-white/70 p-6 dark:border-white/10 dark:bg-neutral-900/60">
                <Text className="mb-6 text-center text-2xl font-bold">Sign-up to Continue</Text>

                <View className="mb-4">
                  <View className="flex-row items-center rounded-2xl border border-white/40 bg-white/70 px-4 dark:border-white/10 dark:bg-neutral-900/60">
                    <Ionicons name="person" size={18} style={{ marginRight: 10, opacity: 0.7 }} />
                    <TextInput
                      className="flex-1 py-3 text-base"
                      placeholder="John Doe"
                      placeholderTextColor="#9CA3AF"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                </View>

                {/* EMAIL */}
                <View className="mb-4">
                  <View className="flex-row items-center rounded-2xl border border-white/40 bg-white/70 px-4 dark:border-white/10 dark:bg-neutral-900/60">
                    <Ionicons name="mail" size={18} style={{ marginRight: 10, opacity: 0.7 }} />
                    <TextInput
                      className="flex-1 py-3 text-base"
                      placeholder="your@email.com"
                      placeholderTextColor="#9CA3AF"
                      autoCapitalize="none"
                      autoCorrect={false}
                      keyboardType="email-address"
                    />
                  </View>
                </View>

                {/* PASSWORD (style only; functionality later) */}
                <View className="mb-6">
                  <View className="flex-row items-center rounded-2xl border border-white/40 bg-white/70 px-4 dark:border-white/10 dark:bg-neutral-900/60">
                    <Ionicons
                      name="lock-closed"
                      size={18}
                      style={{ marginRight: 10, opacity: 0.7 }}
                    />
                    <TextInput
                      className="flex-1 py-3 text-base"
                      placeholder="Password"
                      placeholderTextColor="#9CA3AF"
                      autoCapitalize="none"
                      autoCorrect={false}
                      // we'll wire secureTextEntry & toggle later
                    />
                  </View>
                </View>

                {/* BUTTON (presentational) */}
                <Pressable
                  onPress={() => {}}
                  className="bg-base-color items-center rounded-2xl py-3 dark:bg-white/90">
                  <Text className="font-semibold text-white dark:text-black">Log In</Text>
                </Pressable>

                {/* helper link */}
                <View className="mt-4 items-center">
                  <Link href="/login" asChild>
                    <Pressable hitSlop={10}>
                      <Text className="text-sm underline opacity-80">Already have an account?</Text>
                    </Pressable>
                  </Link>
                  <Link href="/login" asChild>
                    <Pressable hitSlop={10}>
                      <Text className="text-sm underline opacity-80">Go To Home</Text>
                    </Pressable>
                  </Link>
                </View>
              </View>
            </BlurView>
          </View>
        </Container>
      </View>
    </KeyboardAvoidingView>
  );
}
