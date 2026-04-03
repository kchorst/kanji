// app/screens/StrokeCountFilterScreen.tsx
// This screen allows users to filter Kanji by predefined stroke count ranges.

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

const StrokeCountFilterScreen: React.FC = () => {
  const router = useRouter();

  // Define stroke count ranges based on your kanjiData.ts analysis
  const strokeCountRanges = [
    { label: '1-4 Strokes', min: 1, max: 4 },
    { label: '5-8 Strokes', min: 5, max: 8 },
    { label: '9-12 Strokes', min: 9, max: 12 },
    { label: '13-16 Strokes', min: 13, max: 16 },
    // Add more ranges if your kanji data has higher stroke counts, e.g.,
    // { label: '17-20 Strokes', min: 17, max: 20 },
    // { label: '21+ Strokes', min: 21, max: 999 }, // Use a high max for "21 and up"
  ];

  const handleRangeSelect = (range: { label: string; min: number; max: number }) => {
    console.log(`StrokeCountFilterScreen: Selected range: ${range.label}`);
    router.push({
      pathname: "/screens/KanjiDisplayScreen",
      params: {
        filterType: 'strokeCount', // Indicate filtering by stroke count
        minStroke: range.min.toString(), // Pass min stroke count as string
        maxStroke: range.max.toString(), // Pass max stroke count as string
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>Stroke Count</Text>
          {strokeCountRanges.map((range, index) => (
            <TouchableOpacity
              key={index}
              style={styles.button}
              onPress={() => handleRangeSelect(range)}
            >
              <Text style={styles.buttonText}>{range.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingTop: StatusBar.currentHeight || 0,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  content: {
    width: '85%',
    maxWidth: 400,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#333333',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#00ffff',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center',
    borderWidth: 0,
  },
  buttonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default StrokeCountFilterScreen;