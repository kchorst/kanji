// app/screens/UsageListScreen.tsx
// Displays usage examples for a given Kanji ID.

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
// IMPORTANT: Adjust these paths if your _data folder is NOT directly in the project root.
import { kanjiUsageList } from '../../_data/usageData';
import { kanjiList } from '../../_data/kanjiData'; // Needed to get Kanji character for display

const UsageListScreen: React.FC = () => {
  const { kanjiId: paramKanjiId } = useLocalSearchParams();

  // Ensure kanjiId is parsed as an integer
  const currentKanjiId = paramKanjiId ? parseInt(paramKanjiId as string, 10) : undefined;

  const usageExamples = kanjiUsageList.filter(
    (item) => item.kanjiId === currentKanjiId
  );

  const currentKanji = kanjiList.find((k) => k.id === currentKanjiId);

  if (!currentKanjiId || !currentKanji) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No Kanji ID provided or Kanji data not found.</Text>
        <Text style={styles.errorDetails}>Is kanjiList loaded? {kanjiList.length > 0 ? 'Yes' : 'No'}</Text>
      </View>
    );
  }

  if (usageExamples.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.noExamplesText}>No usage examples found for {currentKanji.kanji}.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Usage Examples for {currentKanji.kanji} ({currentKanji.mainReadingRomaji})</Text>
      {usageExamples.map((usageItem) => (
        <View key={usageItem.id} style={styles.usageItemContainer}>
          {usageItem.usageExamples.map((example, index) => (
            <View key={index} style={styles.exampleDetail}>
              <Text style={styles.japaneseText}>{example.japanese}</Text>
              {example.furigana && <Text style={styles.furiganaText}>({example.furigana})</Text>}
              <Text style={styles.romajiText}>{example.romaji}</Text>
              <Text style={styles.englishText}>{example.english}</Text>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  usageItemContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exampleDetail: {
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  japaneseText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  furiganaText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  romajiText: {
    fontSize: 16,
    color: '#444',
  },
  englishText: {
    fontSize: 16,
    color: '#777',
  },
  noExamplesText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    color: '#888',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginTop: 50,
  },
  errorDetails: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginVertical: 5,
  },
});

export default UsageListScreen;