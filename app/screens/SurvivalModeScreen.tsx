// app/screens/SurvivalModeScreen.tsx
// This screen allows users to browse Kanji by real-world survival categories.

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { kanjiList, SurvivalCategory } from '../../_data/kanjiData';

const SurvivalModeScreen: React.FC = () => {
  const router = useRouter();

  // Define survival categories with descriptions
  const survivalCategories = [
    {
      category: 'metro_street' as SurvivalCategory,
      title: 'Transportation',
      description: 'Trains, buses, navigation',
      color: '#ff00ff'
    },
    {
      category: 'supermarket_store' as SurvivalCategory,
      title: 'Shopping',
      description: 'Markets, stores, prices',
      color: '#00ff00'
    },
    {
      category: 'daily_signs' as SurvivalCategory,
      title: 'Daily Signs',
      description: 'Business hours, status',
      color: '#ffff00'
    },
    {
      category: 'restaurant_menu' as SurvivalCategory,
      title: 'Restaurant & Menu',
      description: 'Food, dining, orders',
      color: '#ff00aa'
    },
    {
      category: 'public_facilities' as SurvivalCategory,
      title: 'Public Facilities',
      description: 'Restrooms, reception',
      color: '#00ffff'
    },
    {
      category: 'emergency' as SurvivalCategory,
      title: 'Emergency',
      description: 'Warnings, safety, help',
      color: '#ff6600'
    }
  ];

  const handleCategorySelect = (category: SurvivalCategory) => {
    console.log(`SurvivalModeScreen: Selected category: ${category}`);
    router.push({
      pathname: "/screens/KanjiDisplayScreen",
      params: {
        filterType: 'category',
        filterValue: category,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <Text style={styles.headerText}>Common Kanji</Text>

        {survivalCategories.map((category, index) => (
          <View key={index} style={styles.categoryBlock}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: category.color }]}
              onPress={() => handleCategorySelect(category.category)}
            >
              <Text style={styles.buttonText}>{category.title}</Text>
            </TouchableOpacity>
            <Text style={styles.buttonDescription}>{category.description}</Text>
          </View>
        ))}

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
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
    textAlign: 'center',
    marginBottom: 30,
  },
  categoryBlock: {
    width: '100%',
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

export default SurvivalModeScreen;
