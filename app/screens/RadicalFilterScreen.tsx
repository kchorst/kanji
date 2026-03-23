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
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>Filter by Radical</Text>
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
    backgroundColor: '#e0f7fa',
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
    marginBottom: 15,
    textAlign: 'center',
  },
  radicalsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start', // Align buttons to the start and wrap
  },
  radicalButton: {
    backgroundColor: '#17a2b8',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginVertical: 5,
    marginHorizontal: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  radicalButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default RadicalFilterScreen;