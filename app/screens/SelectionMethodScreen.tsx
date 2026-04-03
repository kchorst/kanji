// app/screens/SelectionMethodScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

// Define the RootStackParamList for type-safe navigation
type RootStackParamList = {
  SelectionMethod: undefined;
  "screens/FieldSelectionScreen": undefined; // Use full path name
  "screens/GroupSelectionScreen": undefined; // Use full path name
  "screens/KanjiDisplayScreen": { kanjiId?: number };
  "screens/usageListScreen": { kanjiId: number }; // Match the corrected route name in _layout.tsx
  "screens/SurvivalModeScreen": undefined;
  "screens/DailyTermsCategoryScreen": undefined;
};

const SelectionMethodScreen: React.FC = () => {
  const router = useRouter();

  console.log('SelectionMethodScreen: Component mounted or re-rendered.');

  const handleBrowseByFields = () => {
    console.log('SelectionMethodScreen: "Browse by Fields" button pressed.');
    router.push('/screens/FieldSelectionScreen');
  };

  const handleBrowseByGroups = () => {
    console.log('SelectionMethodScreen: "Browse by Sets" button pressed.');
    router.push('/screens/GroupSelectionScreen');
  };

  const handleSurvivalMode = () => {
    console.log('SelectionMethodScreen: "Common Kanji" button pressed.');
    router.push('/screens/SurvivalModeScreen');
  };

  const handleDailyTerms = () => {
    console.log('SelectionMethodScreen: "Daily Terms" button pressed.');
    router.push('/screens/DailyTermsCategoryScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <Text style={styles.headerText}>Choose a Browse Method</Text>

        <TouchableOpacity style={[styles.button, styles.fieldsButton]} onPress={handleBrowseByFields}>
          <Text style={styles.buttonText}>Browse by Fields</Text>
        </TouchableOpacity>
        <Text style={styles.buttonDescription}>Radical · Stroke Count · Type/JLPT</Text>

        <TouchableOpacity style={[styles.button, styles.groupsButton]} onPress={handleBrowseByGroups}>
          <Text style={styles.buttonText}>Browse by Sets</Text>
        </TouchableOpacity>
        <Text style={styles.buttonDescription}>Fixed sets of 20 kanji (Set 1, Set 2, ...)</Text>

        <TouchableOpacity style={[styles.button, styles.survivalButton]} onPress={handleSurvivalMode}>
          <Text style={styles.buttonText}>Common Kanji</Text>
        </TouchableOpacity>
        <Text style={styles.buttonDescription}>Daily-life signs, menus, and public places</Text>

        <TouchableOpacity style={[styles.button, styles.dailyTermsButton]} onPress={handleDailyTerms}>
          <Text style={styles.buttonText}>Daily Terms</Text>
        </TouchableOpacity>
        <Text style={styles.buttonDescription}>Izakaya + ramen phrases (quick recognition)</Text>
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
  fieldsButton: {
    backgroundColor: '#ff00ff',
  },
  groupsButton: {
    backgroundColor: '#00ffff',
  },
  survivalButton: {
    backgroundColor: '#ffff00',
  },
  dailyTermsButton: {
    backgroundColor: '#4169E1',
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
});

export default SelectionMethodScreen;