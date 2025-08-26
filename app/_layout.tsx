import { Stack, useRouter, useSegments } from 'expo-router';
import '../global.css';
import { View } from 'react-native';
import { useEffect, useState } from 'react';

export default function RootLayout() {
  return (
    // <RouteGuard>
    <View className="flex-1">
      {/* <GlassBlurBg /> */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </View>
    // </RouteGuard>
  );
}
