// app/screens/FieldSelectionScreen.tsx
// Allows users to select a field by which to browse Kanji.
// Corrected to use expo-router for navigation and to pass a filterValue.

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { useRouter } from 'expo-router'; // Correct import for expo-router

const FieldSelectionScreen: React.FC = () => {
  const router = useRouter(); // Use useRouter for expo-router navigation

  console.log('FieldSelectionScreen: Component mounted or re-rendered.');

  // This function now only handles navigating to the next appropriate filter screen
  const handleSelectField = (field: 'radical' | 'strokeCount' | 'type') => {
    console.log(`FieldSelectionScreen: Selected field: ${field}`);
    
    switch (field) {
      case 'radical':
        // Navigate to the RadicalFilterScreen (to be created next)
        router.push("/screens/RadicalFilterScreen");
        break;
      case 'strokeCount':
        // Navigate to the StrokeCountFilterScreen
        router.push("/screens/StrokeCountFilterScreen");
        break;
      case 'type':
        // Navigate to the TypeFilterScreen (to be created after Radical)
        router.push("/screens/TypeFilterScreen");
        break;
      default:
        console.warn('FieldSelectionScreen: Unhandled field selection:', field);
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>Browse Kanji by Field</Text>

          {/* Updated onPress to navigate to the dedicated filter screen */}
          <TouchableOpacity style={styles.button} onPress={() => handleSelectField('radical')}>
            <Text style={styles.buttonText}>By Radical</Text>
          </TouchableOpacity>

          {/* Updated onPress to navigate to the dedicated filter screen */}
          <TouchableOpacity style={styles.button} onPress={() => handleSelectField('strokeCount')}>
            <Text style={styles.buttonText}>By Stroke Count</Text>
          </TouchableOpacity>

          {/* Updated onPress to navigate to the dedicated filter screen */}
          <TouchableOpacity style={styles.button} onPress={() => handleSelectField('type')}>
            <Text style={styles.buttonText}>By Type</Text>
          </TouchableOpacity>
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
  button: {
    backgroundColor: '#17a2b8',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 10,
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

export default FieldSelectionScreen;