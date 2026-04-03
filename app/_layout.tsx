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
            title: 'Browse',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/FieldSelectionScreen"
          options={{
            title: 'Fields',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/GroupSelectionScreen"
          options={{
            title: 'Sets',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/RadicalFilterScreen"
          options={{
            title: 'By Radical',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/StrokeCountFilterScreen"
          options={{
            title: 'Stroke Count',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/TypeFilterScreen"
          options={{
            title: 'By Type / JLPT',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/KanjiDisplayScreen"
          options={{
            title: 'Kanji',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/UsageListScreen"
          options={{
            title: 'Examples',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/SurvivalModeScreen"
          options={{
            title: 'Common Kanji',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/DailyTermsCategoryScreen"
          options={{
            title: 'Daily Terms',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Stack.Screen
          name="screens/DailyTermsListScreen"
          options={{
            title: 'Daily Terms',
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
};

export default RootLayout;