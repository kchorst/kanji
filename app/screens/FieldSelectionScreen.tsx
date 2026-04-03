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
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>Browse Kanji by Field</Text>

          {/* Updated onPress to navigate to the dedicated filter screen */}
          <TouchableOpacity style={[styles.button, styles.radicalButton]} onPress={() => handleSelectField('radical')}>
            <Text style={styles.buttonText}>By Radical</Text>
          </TouchableOpacity>
          <Text style={styles.buttonDescription}>Pick a component to narrow down kanji quickly</Text>

          {/* Updated onPress to navigate to the dedicated filter screen */}
          <TouchableOpacity style={[styles.button, styles.strokeButton]} onPress={() => handleSelectField('strokeCount')}>
            <Text style={styles.buttonText}>By Stroke Count</Text>
          </TouchableOpacity>
          <Text style={styles.buttonDescription}>Study easy-first (fewer strokes) or challenge yourself</Text>

          {/* Updated onPress to navigate to the dedicated filter screen */}
          <TouchableOpacity style={[styles.button, styles.typeButton]} onPress={() => handleSelectField('type')}>
            <Text style={styles.buttonText}>By Type</Text>
          </TouchableOpacity>
          <Text style={styles.buttonDescription}>Filter by JLPT level (N5–N1) or kanji type</Text>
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
  button: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
    borderWidth: 0,
  },
  radicalButton: {
    backgroundColor: '#ff00ff',
  },
  strokeButton: {
    backgroundColor: '#00ffff',
  },
  typeButton: {
    backgroundColor: '#ffff00',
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

export default FieldSelectionScreen;