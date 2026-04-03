// app/screens/GroupSelectionScreen.tsx
// This screen allows users to select a group of Kanji to browse.

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter

const GroupSelectionScreen: React.FC = () => {
  const router = useRouter();

  // Define your groups dynamically up to 200
  const groups = Array.from({ length: 10 }, (_, i) => {
    const startId = (i * 20) + 1;
    const endId = (i + 1) * 20;
    return { label: `Set ${i + 1}\n(${startId}-${endId})`, startId, endId };
  });

  const handleGroupSelect = (group: { label: string; startId: number; endId: number }) => {
    console.log(`GroupSelectionScreen: Selected group: ${group.label}`);
    // Navigate to KanjiDisplayScreen, passing filter parameters
    // KanjiDisplayScreen will then find the first Kanji in this range.
    router.push({
      pathname: "/screens/KanjiDisplayScreen",
      params: {
        filterType: 'group', // Indicate that this is a group-based filter
        startId: group.startId.toString(), // Convert numbers to strings for params
        endId: group.endId.toString(),
      },
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.header}>Select a Kanji Set</Text>
      <View style={styles.groupsContainer}>
        {groups.map((group, index) => (
          <TouchableOpacity
            key={index}
            style={styles.groupButton}
            onPress={() => handleGroupSelect(group)}
          >
            <Text style={styles.buttonText}>{group.label}</Text>
          </TouchableOpacity>
        ))}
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
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#ffffff',
  },
  groupsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  groupButton: {
    backgroundColor: '#00ffff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 0,
    width: '48%',
  },
  buttonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default GroupSelectionScreen;