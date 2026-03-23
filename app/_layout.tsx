// app/_layout.tsx
// This file defines the main navigation stack for your Expo Router app.

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';

const RootLayout: React.FC = () => {
  return (
    <>
      <Stack>
        {/* The index route serves as the app's starting point */}
        <Stack.Screen
          name="index"
          options={{
            headerShown: false, // Hide header for the initial splash/redirect screen
            title: 'Welcome',
          }}
        />
        {/* Define your custom screens within the stack */}
        <Stack.Screen
          name="screens/SelectionMethodScreen" // Path to your screen component
          options={{
            title: 'Browse Options',
            headerShown: true, // Show header for this screen
          }}
        />
        <Stack.Screen
          name="screens/FieldSelectionScreen"
          options={{
            title: 'Select Field',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="screens/GroupSelectionScreen"
          options={{
            title: 'Select Group',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="screens/KanjiDisplayScreen"
          options={{
            title: 'Kanji Details',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="screens/UsageListScreen"
          options={{
            title: 'Usage Examples',
            headerShown: true,
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
};

export default RootLayout;