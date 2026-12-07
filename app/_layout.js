import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DemoProvider } from '../context/DemoContext';
import { colors } from '../components/theme';

export default function RootLayout() {
  return <DemoProvider><StatusBar style="dark" />
    <Stack screenOptions={{ headerTintColor: colors.ink, headerStyle: { backgroundColor: colors.white }, headerShadowVisible: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="drivers" options={{ title: 'Haazir / Drivers' }} />
      <Stack.Screen name="book" options={{ title: 'New booking' }} />
      <Stack.Screen name="booking/[id]" options={{ title: 'Booking detail' }} />
      <Stack.Screen name="history" options={{ title: 'Booking history' }} />
      <Stack.Screen name="admin" options={{ title: 'Admin review' }} />
    </Stack>
  </DemoProvider>;
}
