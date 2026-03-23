// app/screens/KanjiDisplayScreen.tsx
// Displays details for a single Kanji, allowing navigation through filtered lists.
// This version updates filtering logic to support stroke count ranges AND sort by stroke count.

import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
// IMPORTANT: Adjust these paths if your _data folder is NOT directly in the project root.
import { kanjiList } from '../../_data/kanjiData';
import { kanjiUsageList } from '../../_data/usageData';

// Define the Kanji type as per your provided _data/kanjiData.ts structure
interface Kanji {
    id: number;
    symbol: string;
    onyomi: string[];
    kunyomi: string[];
    englishTranslation: string[];
    mainReadingRomaji: string;
    radical: string;
    strokeCount: number;
    type: string; // e.g., "Joyo", "Jinja", "Jinmeiyo"
    jlptLevel?: string; // Optional JLPT level, e.g., "N5", "N4"
}

const KanjiDisplayScreen: React.FC = () => {
    const router = useRouter();
    const params = useLocalSearchParams();

    // Use useMemo to stabilize the parsed parameters
    const memoizedParams = useMemo(() => {
        const paramKanjiId = Array.isArray(params.kanjiId) ? params.kanjiId[0] : params.kanjiId;
        const initialKanjiId = paramKanjiId ? parseInt(paramKanjiId as string, 10) : undefined;

        const filterType = Array.isArray(params.filterType) ? params.filterType[0] : params.filterType;
        const filterValue = Array.isArray(params.filterValue) ? params.filterValue[0] : params.filterValue;
        const startId = Array.isArray(params.startId) ? parseInt(params.startId[0] as string, 10) : (params.startId ? parseInt(params.startId as string, 10) : undefined);
        const endId = Array.isArray(params.endId) ? parseInt(params.endId[0] as string, 10) : (params.endId ? parseInt(params.endId as string, 10) : undefined);
        // Parameters for stroke count ranges
        const minStroke = Array.isArray(params.minStroke) ? parseInt(params.minStroke[0] as string, 10) : (params.minStroke ? parseInt(params.minStroke as string, 10) : undefined);
        const maxStroke = Array.isArray(params.maxStroke) ? parseInt(params.maxStroke[0] as string, 10) : (params.maxStroke ? parseInt(params.maxStroke as string, 10) : undefined);
        
        return { initialKanjiId, filterType, filterValue, startId, endId, minStroke, maxStroke };
    }, [params]);

    const [currentKanji, setCurrentKanji] = useState<Kanji | undefined>(undefined);
    const [filteredKanjiList, setFilteredKanjiList] = useState<Kanji[]>([]);
    const [currentKanjiIndex, setCurrentKanjiIndex] = useState<number>(-1);

    // Effect 1: Filter the Kanji list based on navigation parameters
    useEffect(() => {
        if (kanjiList.length === 0) {
            console.error('KanjiDisplayScreen: kanjiList is empty! Check import path and content of your _data/kanjiData.ts.');
            setFilteredKanjiList([]);
            return;
        }

        let newFilteredList: Kanji[] = [];

        if (memoizedParams.initialKanjiId !== undefined) {
            // If navigating directly to a Kanji ID, consider all for PREV/NEXT context,
            // then find the specific Kanji within that context.
            newFilteredList = kanjiList; 
        } else if (memoizedParams.filterType === 'group' && memoizedParams.startId !== undefined && memoizedParams.endId !== undefined) {
            // Filter by Kanji ID range (from GroupSelectionScreen)
            newFilteredList = kanjiList.filter(k => k.id >= memoizedParams.startId! && k.id <= memoizedParams.endId!);
        } else if (memoizedParams.filterType === 'strokeCount' && memoizedParams.minStroke !== undefined && memoizedParams.maxStroke !== undefined) {
            // Filter by Stroke Count Range AND sort by stroke count
            newFilteredList = kanjiList
                .filter(k => k.strokeCount >= memoizedParams.minStroke! && k.strokeCount <= memoizedParams.maxStroke!)
                .sort((a, b) => a.strokeCount - b.strokeCount); // Sort by strokeCount ascending
        } else if (memoizedParams.filterType && memoizedParams.filterValue) {
            switch (memoizedParams.filterType) {
                case 'radical':
                    newFilteredList = kanjiList.filter(k => k.radical === memoizedParams.filterValue);
                    break;
                case 'type': // This case now handles both 'type' property and 'jlptLevel'
                    newFilteredList = kanjiList.filter(k => k.type === memoizedParams.filterValue || k.jlptLevel === memoizedParams.filterValue);
                    break;
                default:
                    newFilteredList = kanjiList;
                    console.warn(`KanjiDisplayScreen: Unknown filterType: ${memoizedParams.filterType}. Displaying all kanji.`);
                    break;
            }
        } else {
            newFilteredList = kanjiList; // Default to all kanji if no specific filter
        }

        setFilteredKanjiList(prev => {
            // Only update if the list content or length has actually changed significantly
            if (prev.length !== newFilteredList.length || (prev.length > 0 && newFilteredList.length > 0 && prev[0].id !== newFilteredList[0].id)) {
                return newFilteredList;
            }
            return prev;
        });

    }, [memoizedParams]); // Ensure memoizedParams triggers this effect

    // Effect 2: Initialize currentKanji and currentKanjiIndex ONLY when filteredList changes
    // or if a direct initialKanjiId is provided via params (meaning a fresh start)
    useEffect(() => {
        if (filteredKanjiList.length > 0) {
            let initialKanji: Kanji | undefined;
            let initialIndex: number = -1;

            if (memoizedParams.initialKanjiId !== undefined) {
                initialKanji = filteredKanjiList.find(k => k.id === memoizedParams.initialKanjiId);
                initialIndex = filteredKanjiList.findIndex(k => k.id === memoizedParams.initialKanjiId);
            } else {
                initialKanji = filteredKanjiList[0];
                initialIndex = 0;
            }

            if (!currentKanji || currentKanji.id !== initialKanji?.id) {
                setCurrentKanji(initialKanji);
                setCurrentKanjiIndex(initialIndex);
            }

        } else {
            if (currentKanji !== undefined) {
                setCurrentKanji(undefined);
                setCurrentKanjiIndex(-1);
            }
        }
    }, [filteredKanjiList, memoizedParams.initialKanjiId]); // Removed currentKanji from dependencies

    if (!currentKanji) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Kanji not found or no matching kanji for filter.</Text>
                <Text style={styles.errorDetails}>This might be due to missing data or an invalid ID/filter criteria.</Text>
                <Text style={styles.errorDetails}>Is kanjiList loaded? {kanjiList.length > 0 ? `Yes (${kanjiList.length} items)` : 'No'}.</Text>
                {memoizedParams.filterType && memoizedParams.filterValue ? (
                    <Text style={styles.errorDetails}>Filter: {memoizedParams.filterType} = {memoizedParams.filterValue}</Text>
                ) : null}
                {memoizedParams.startId && memoizedParams.endId ? (
                    <Text style={styles.errorDetails}>Group Filter: {memoizedParams.startId} - {memoizedParams.endId}</Text>
                ) : null}
                {memoizedParams.minStroke && memoizedParams.maxStroke ? (
                    <Text style={styles.errorDetails}>Stroke Count Filter: {memoizedParams.minStroke} - {memoizedParams.maxStroke}</Text>
                ) : null}
            </View>
        );
    }

    const handleUsageList = () => {
        const hasUsageExamples = kanjiUsageList.some(item => item.kanjiId === currentKanji.id);
        if (hasUsageExamples) {
            router.push({
                pathname: "/screens/UsageListScreen",
                params: { kanjiId: currentKanji.id.toString() }
            });
        } else {
            alert('No usage examples found for this Kanji.');
        }
    };

    const handleNextKanji = () => {
        if (currentKanjiIndex !== -1 && currentKanjiIndex < filteredKanjiList.length - 1) {
            const nextKanji = filteredKanjiList[currentKanjiIndex + 1];
            setCurrentKanji(nextKanji);
            setCurrentKanjiIndex(prevIndex => prevIndex + 1);
        }
    };

    const handlePreviousKanji = () => {
        if (currentKanjiIndex > 0) {
            const prevKanji = filteredKanjiList[currentKanjiIndex - 1];
            setCurrentKanji(prevKanji);
            setCurrentKanjiIndex(prevIndex => prevIndex - 1);
        }
    };

    return (
        <ScrollView style={styles.container}>
            {/* Display Kanji symbol */}
            {currentKanji.symbol ? <Text style={styles.kanjiText}>{currentKanji.symbol}</Text> : null}

            {/* Display Primary Reading (Romaji) below Kanji symbol */}
            {currentKanji.mainReadingRomaji ? <Text style={styles.primaryReadingText}>[{currentKanji.mainReadingRomaji}]</Text> : null}

            {/* Display Meaning (centered, no "Meaning:" prefix) */}
            {currentKanji.englishTranslation && currentKanji.englishTranslation.length > 0 ? (
                <Text style={styles.centeredMeaningText}>{currentKanji.englishTranslation.join(', ')}</Text>
            ) : null}

            {/* Display other details */}
            {currentKanji.radical ? <Text style={styles.detailText}>Radical: {currentKanji.radical}</Text> : null}
            {currentKanji.strokeCount !== undefined ? <Text style={styles.detailText}>Stroke Count: {currentKanji.strokeCount}</Text> : null}
            {currentKanji.type ? <Text style={styles.detailText}>Kanji Type: {currentKanji.type}</Text> : null}
            {currentKanji.jlptLevel ? <Text style={styles.detailText}>JLPT: {currentKanji.jlptLevel}</Text> : null}

            {/* Display Readings (Kun-yomi and On-yomi) just above buttons */}
            {currentKanji.kunyomi && currentKanji.kunyomi.length > 0 ? <Text style={styles.smallReadingText}>Kun-yomi: {currentKanji.kunyomi.join(', ')}</Text> : null}
            {currentKanji.onyomi && currentKanji.onyomi.length > 0 ? <Text style={styles.smallReadingText}>On-yomi: {currentKanji.onyomi.join(', ')}</Text> : null}

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={[styles.button, currentKanjiIndex <= 0 && styles.buttonDisabled]}
                    onPress={handlePreviousKanji}
                    disabled={currentKanjiIndex <= 0}
                >
                    <Text style={styles.buttonText}>PREV</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={handleUsageList}>
                    <Text style={styles.buttonText}>USAGE</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.button, currentKanjiIndex >= filteredKanjiList.length - 1 && styles.buttonDisabled]}
                    onPress={handleNextKanji}
                    disabled={currentKanjiIndex >= filteredKanjiList.length - 1}
                >
                    <Text style={styles.buttonText}>NEXT</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    kanjiText: {
        fontSize: 100, // Increased from 80 to 100
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
        color: '#333',
    },
    primaryReadingText: {
        fontSize: 22, // Slightly larger than old romajiText
        fontStyle: 'italic',
        color: '#777',
        textAlign: 'center', // Centered
        marginBottom: 20,
    },
    centeredMeaningText: {
        fontSize: 22,
        marginTop: 10,
        marginBottom: 20,
        color: '#000',
        fontWeight: '600',
        textAlign: 'center', // Centered
    },
    smallReadingText: {
        fontSize: 14, // Much smaller font
        fontStyle: 'italic', // Italic
        marginBottom: 2, // Reduced margin
        color: '#555',
        textAlign: 'center', // Center these as well for better flow
    },
    detailText: {
        fontSize: 18,
        marginBottom: 5,
        color: '#666',
        textAlign: 'center', // Centered for consistency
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
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 30,
        marginBottom: 50,
        width: '100%',
    },
    button: {
        backgroundColor: '#007bff',
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderRadius: 8,
        elevation: 2,
        flex: 1,
        marginHorizontal: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#cccccc',
    },
});

export default KanjiDisplayScreen;