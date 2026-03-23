// app/screens/TypeFilterScreen.tsx
// This screen allows users to filter Kanji by their type (e.g., Joyo) or JLPT level.

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
// IMPORTANT: Adjust this path if your _data folder is NOT directly in the project root.
import { kanjiList } from '../../_data/kanjiData'; // Import your kanji data

const TypeFilterScreen: React.FC = () => {
  const router = useRouter();

  // Extract and sort unique types and JLPT levels
  const uniqueTypesAndJlptLevels = useMemo(() => {
    const categories = new Set<string>();
    kanjiList.forEach(kanji => {
      if (kanji.type) {
        categories.add(kanji.type);
      }
      if (kanji.jlptLevel) {
        categories.add(kanji.jlptLevel);
      }
    });
    // Sort them for consistent display (e.g., N5, N4, N3, N1, Joyo)
    return Array.from(categories).sort((a, b) => {
      // Custom sort for JLPT levels and then alphabetical for others
      const jlptOrder: { [key: string]: number } = { 'N5': 1, 'N4': 2, 'N3': 3, 'N2': 4, 'N1': 5 };
      const aJlpt = jlptOrder[a];
      const bJlpt = jlptOrder[b];

      if (aJlpt && bJlpt) return aJlpt - bJlpt;
      if (aJlpt) return -1; // JLPT comes first
      if (bJlpt) return 1;  // JLPT comes first
      return a.localeCompare(b); // Alphabetical for non-JLPT
    });
  }, []); // Depend on kanjiList, though it's static in this context

  const handleTypeSelect = (typeValue: string) => {
    console.log(`TypeFilterScreen: Selected type/JLPT: ${typeValue}`);
    router.push({
      pathname: "/screens/KanjiDisplayScreen",
      params: {
        filterType: 'type', // Indicate filtering by type/JLPT
        filterValue: typeValue, // Pass the selected type/JLPT level as string
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>Filter by Type or JLPT Level</Text>
          <View style={styles.buttonsContainer}>
            {uniqueTypesAndJlptLevels.map((typeValue, index) => (
              <TouchableOpacity
                key={index}
                style={styles.button}
                onPress={() => handleTypeSelect(typeValue)}
              >
                <Text style={styles.buttonText}>{typeValue}</Text>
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
  buttonsContainer: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#17a2b8',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 8, // Slightly more space than radical buttons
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

export default TypeFilterScreen;