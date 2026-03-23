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
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>Filter by Stroke Count</Text>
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
    backgroundColor: '#e0f7fa',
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
    backgroundColor: '#ffffff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#17a2b8',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 10,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default StrokeCountFilterScreen;