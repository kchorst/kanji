import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { dailyTerms, DailyTermCategory } from '../../_data/dailyTerms';

const DailyTermsListScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const category = useMemo(() => {
    const raw = Array.isArray(params.category) ? params.category[0] : params.category;
    return (raw as DailyTermCategory) || 'ramen';
  }, [params.category]);

  const filtered = useMemo(() => {
    return dailyTerms.filter(t => t.category === category);
  }, [category]);

  const title = useMemo(() => {
    switch (category) {
      case 'drinks':
        return 'Drinks';
      case 'food':
        return 'Food';
      case 'seating':
        return 'Seating';
      case 'ramen':
      default:
        return 'Ramen';
    }
  }, [category]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>{title}</Text>

          {filtered.map((t) => (
            <View key={t.id} style={styles.termCard}>
              <Text style={styles.termText}>{t.term}</Text>
              {t.readingKana ? <Text style={styles.readingKanaText}>({t.readingKana})</Text> : null}
              {t.readingRomaji ? <Text style={styles.readingRomajiText}>{t.readingRomaji}</Text> : null}
              {t.english ? <Text style={styles.englishText}>{t.english}</Text> : null}
            </View>
          ))}

          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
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
    maxWidth: 450,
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
    marginBottom: 16,
    textAlign: 'center',
  },
  termCard: {
    backgroundColor: '#0f0f0f',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  termText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  readingKanaText: {
    color: '#aaaaaa',
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 4,
  },
  readingRomajiText: {
    color: '#cccccc',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
  englishText: {
    color: '#cccccc',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 2,
  },
  backButton: {
    backgroundColor: '#333333',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    marginTop: 10,
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DailyTermsListScreen;
