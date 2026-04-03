// app/screens/RadicalFilterScreen.tsx
// This screen allows users to filter Kanji by selecting a radical.

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
// IMPORTANT: Adjust this path if your _data folder is NOT directly in the project root.
import { kanjiList } from '../../_data/kanjiData'; // Import your kanji data

const RadicalFilterScreen: React.FC = () => {
  const router = useRouter();

  // Extract and sort unique radicals from kanjiList
  const uniqueRadicals = useMemo(() => {
    const radicals = new Set<string>();
    kanjiList.forEach(kanji => {
      if (kanji.radical) {
        radicals.add(kanji.radical);
      }
    });
    return Array.from(radicals).sort(); // Sort alphabetically for consistent display
  }, []); // Depend on kanjiList, though it's static in this context

  const handleRadicalSelect = (radical: string) => {
    console.log(`RadicalFilterScreen: Selected radical: ${radical}`);
    router.push({
      pathname: "/screens/KanjiDisplayScreen",
      params: {
        filterType: 'radical', // Indicate filtering by radical
        filterValue: radical, // Pass the selected radical as string
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>By Radical</Text>
          <View style={styles.radicalsContainer}>
            {uniqueRadicals.map((radical, index) => (
              <TouchableOpacity
                key={index}
                style={styles.radicalButton}
                onPress={() => handleRadicalSelect(radical)}
              >
                <Text style={styles.radicalButtonText}>{radical}</Text>
              </TouchableOpacity>
            ))}
          </View>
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
    alignItems: 'center',
    paddingVertical: 10,
  },
  content: {
    width: '95%', // Allow more width for buttons
    maxWidth: 600,
    padding: 15,
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#333333',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
    textAlign: 'center',
  },
  radicalsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start', // Align buttons to the start and wrap
  },
  radicalButton: {
    backgroundColor: '#ff00ff',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginVertical: 5,
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 0,
  },
  radicalButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default RadicalFilterScreen;