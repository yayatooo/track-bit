import { View, Text, Pressable } from 'react-native';
import { Link, Stack, useRouter } from 'expo-router';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <View className="flex-1 items-center justify-center p-6">
        {/* glass card */}
        <View className="w-full max-w-md overflow-hidden rounded-3xl">
          <View className="border border-white/20 bg-white/70 p-7 dark:border-white/10 dark:bg-neutral-900/60">
            <Text className="text-6xl font-extrabold tracking-tight">404</Text>
            <Text className="mt-2 text-xl font-semibold">Page not found</Text>
            <Text className="mt-1 text-neutral-600 dark:text-neutral-300">
              The page you’re looking for doesn’t exist or was moved.
            </Text>

            <View className="mt-6 gap-3">
              {/* back (imperative) */}
              <Pressable
                onPress={() => router.back()}
                className="items-center rounded-2xl border border-black/10 bg-white/80 py-3 dark:border-white/10 dark:bg-neutral-900/70">
                <Text className="font-medium">Go Back</Text>
              </Pressable>

              {/* home (absolute path) */}
              <Link href="/" asChild>
                <Pressable className="items-center rounded-2xl bg-black py-3 dark:bg-white">
                  <Text className="font-semibold text-white dark:text-black">Go Home</Text>
                </Pressable>
              </Link>

              {/* login (auth group) */}
              <Link href="/login" asChild>
                <Pressable className="items-center rounded-2xl bg-black/80 py-3 dark:bg-white/80">
                  <Text className="font-medium text-white dark:text-black">Login</Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </View>
      </View>
    </>
  );
}
