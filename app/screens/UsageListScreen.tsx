// app/screens/UsageListScreen.tsx
// Displays usage examples for a given Kanji ID.

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
// IMPORTANT: Adjust these paths if your _data folder is NOT directly in the project root.
import { kanjiUsageList } from '../../_data/usageData';
import { kanjiList } from '../../_data/kanjiData'; // Needed to get Kanji character for display
import { dailyTerms } from '../../_data/dailyTerms';

const UsageListScreen: React.FC = () => {
  const { kanjiId: paramKanjiId } = useLocalSearchParams();

  // Ensure kanjiId is parsed as an integer
  const currentKanjiId = paramKanjiId ? parseInt(paramKanjiId as string, 10) : undefined;

  const usageExamples = kanjiUsageList.filter(
    (item) => item.kanjiId === currentKanjiId
  );

  const currentKanji = kanjiList.find((k) => k.id === currentKanjiId);

  const menuExamples = currentKanji
    ? dailyTerms.filter(t => t.term.includes(currentKanji.symbol))
    : [];

  if (!currentKanjiId || !currentKanji) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No Kanji ID provided or Kanji data not found.</Text>
        <Text style={styles.errorDetails}>Is kanjiList loaded? {kanjiList.length > 0 ? 'Yes' : 'No'}</Text>
      </View>
    );
  }

  const hasUsageExamples = usageExamples.length > 0;
  const hasMenuExamples = menuExamples.length > 0;

  if (!hasUsageExamples && !hasMenuExamples) {
    return (
      <View style={styles.container}>
        <Text style={styles.noExamplesText}>No examples found for {currentKanji.symbol}.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Examples for {currentKanji.symbol} ({currentKanji.mainReadingRomaji})</Text>

      {hasMenuExamples ? (
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Menu Examples</Text>
          {menuExamples.map((t) => (
            <View key={t.id} style={styles.exampleDetail}>
              <Text style={styles.japaneseText}>{t.term}</Text>
              {t.readingKana ? <Text style={styles.furiganaText}>({t.readingKana})</Text> : null}
              {t.readingRomaji ? <Text style={styles.romajiText}>{t.readingRomaji}</Text> : null}
              {t.english ? <Text style={styles.englishText}>{t.english}</Text> : null}
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Usage</Text>
        {hasUsageExamples ? (
          usageExamples.map((usageItem) => (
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
          ))
        ) : (
          <Text style={styles.noExamplesText}>No usage examples yet.</Text>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#000000',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#ffffff',
  },
  sectionContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333333',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  usageItemContainer: {
    backgroundColor: '#0f0f0f',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  exampleDetail: {
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
    paddingBottom: 10,
  },
  japaneseText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  furiganaText: {
    fontSize: 14,
    color: '#aaaaaa',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  romajiText: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
  },
  englishText: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
  },
  noExamplesText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    color: '#aaaaaa',
  },
  errorText: {
    fontSize: 18,
    color: '#ff4757',
    textAlign: 'center',
    marginTop: 50,
  },
  errorDetails: {
    fontSize: 14,
    color: '#aaaaaa',
    textAlign: 'center',
    marginVertical: 5,
  },
});

export default UsageListScreen;