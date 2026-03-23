// app/screens/SelectionMethodScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// Define the RootStackParamList for type-safe navigation
type RootStackParamList = {
  SelectionMethod: undefined;
  "screens/FieldSelectionScreen": undefined; // Use full path name
  "screens/GroupSelectionScreen": undefined; // Use full path name
  "screens/KanjiDisplayScreen": { kanjiId?: number };
  "screens/usageListScreen": { kanjiId: number }; // Match the corrected route name in _layout.tsx
};

type SelectionMethodScreenNavigationProp = StackNavigationProp<RootStackParamList, 'SelectionMethod'>;

const SelectionMethodScreen: React.FC = () => {
  const navigation = useNavigation<SelectionMethodScreenNavigationProp>();

  console.log('SelectionMethodScreen: Component mounted or re-rendered.');

  const handleBrowseByFields = () => {
    console.log('SelectionMethodScreen: "Browse by Fields" button pressed.');
    // Navigate using the full file system path as defined in _layout.tsx
    navigation.navigate('screens/FieldSelectionScreen');
  };

  const handleBrowseByGroups = () => {
    console.log('SelectionMethodScreen: "Browse by Groups" button pressed.');
    // Navigate using the full file system path as defined in _layout.tsx
    navigation.navigate('screens/GroupSelectionScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <Text style={styles.headerText}>Choose a Browse Method</Text>

        <TouchableOpacity style={styles.button} onPress={handleBrowseByFields}>
          <Text style={styles.buttonText}>Browse by Fields</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleBrowseByGroups}>
          <Text style={styles.buttonText}>Browse by Groups</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0f7fa',
    paddingTop: StatusBar.currentHeight || 0,
    justifyContent: 'center',
    alignItems: 'center',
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
    backgroundColor: '#28a745',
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

export default SelectionMethodScreen;