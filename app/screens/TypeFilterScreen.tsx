// app/screens/TypeFilterScreen.tsx
// This screen allows users to filter Kanji by their type (e.g., Joyo) or JLPT level.

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
// IMPORTANT: Adjust this path if your _data folder is NOT directly in the project root.
import { kanjiList } from '../../_data/kanjiData'; // Import your kanji data

const TypeFilterScreen: React.FC = () => {
  const router = useRouter();

  const uniqueTypesAndJlptLevelsWithCounts = useMemo(() => {
    const counts = new Map<string, number>();

    kanjiList.forEach(kanji => {
      if (kanji.type) {
        counts.set(kanji.type, (counts.get(kanji.type) ?? 0) + 1);
      }
      if (kanji.jlptLevel) {
        counts.set(kanji.jlptLevel, (counts.get(kanji.jlptLevel) ?? 0) + 1);
      }
    });

    const values = Array.from(counts.keys()).sort((a, b) => {
      const jlptOrder: { [key: string]: number } = { 'N5': 1, 'N4': 2, 'N3': 3, 'N2': 4, 'N1': 5 };
      const aJlpt = jlptOrder[a];
      const bJlpt = jlptOrder[b];

      if (aJlpt && bJlpt) return aJlpt - bJlpt;
      if (aJlpt) return -1;
      if (bJlpt) return 1;
      return a.localeCompare(b);
    });

    return values.map((value) => ({ value, count: counts.get(value) ?? 0 }));
  }, []);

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
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>By Type / JLPT Level</Text>
          <View style={styles.buttonsContainer}>
            {uniqueTypesAndJlptLevelsWithCounts.map(({ value, count }, index) => (
              <TouchableOpacity
                key={index}
                style={styles.button}
                onPress={() => handleTypeSelect(value)}
              >
                <Text style={styles.buttonText}>{value}</Text>
                <Text style={styles.buttonSubText}>{count} kanji</Text>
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
  buttonsContainer: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#ffff00',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 8, // Slightly more space than radical buttons
    width: '100%',
    alignItems: 'center',
    borderWidth: 0,
  },
  buttonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonSubText: {
    marginTop: 4,
    color: '#000000',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default TypeFilterScreen;