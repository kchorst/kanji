import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import type { DailyTermCategory } from '../../_data/dailyTerms';

const DailyTermsCategoryScreen: React.FC = () => {
  const router = useRouter();

  const handleSelect = (category: DailyTermCategory) => {
    router.push({
      pathname: '/screens/DailyTermsListScreen',
      params: { category },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <Text style={styles.headerText}>Daily Terms</Text>

        <TouchableOpacity style={[styles.button, styles.drinksButton]} onPress={() => handleSelect('drinks')}>
          <Text style={styles.buttonText}>Drinks</Text>
        </TouchableOpacity>
        <Text style={styles.buttonDescription}>酒 · 焼酎 · ビール · サワー</Text>

        <TouchableOpacity style={[styles.button, styles.foodButton]} onPress={() => handleSelect('food')}>
          <Text style={styles.buttonText}>Food</Text>
        </TouchableOpacity>
        <Text style={styles.buttonDescription}>枝豆 · 唐揚げ · 刺身 · 天ぷら</Text>

        <TouchableOpacity style={[styles.button, styles.seatingButton]} onPress={() => handleSelect('seating')}>
          <Text style={styles.buttonText}>Seating</Text>
        </TouchableOpacity>
        <Text style={styles.buttonDescription}>座敷 · 掘りごたつ · カウンター席</Text>

        <TouchableOpacity style={[styles.button, styles.ramenButton]} onPress={() => handleSelect('ramen')}>
          <Text style={styles.buttonText}>Ramen</Text>
        </TouchableOpacity>
        <Text style={styles.buttonDescription}>ラーメン · つけ麺 · 味玉 · 大盛り</Text>

        <TouchableOpacity style={[styles.backButton]} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingTop: StatusBar.currentHeight || 0,
    justifyContent: 'center',
    alignItems: 'center',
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
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
    borderWidth: 0,
  },
  drinksButton: {
    backgroundColor: '#FFD700',
  },
  foodButton: {
    backgroundColor: '#3CB371',
  },
  seatingButton: {
    backgroundColor: '#4169E1',
  },
  ramenButton: {
    backgroundColor: '#BA55D3',
  },
  buttonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonDescription: {
    width: '100%',
    marginTop: 6,
    marginBottom: 14,
    color: '#ffffff',
    fontSize: 13,
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#333333',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DailyTermsCategoryScreen;
