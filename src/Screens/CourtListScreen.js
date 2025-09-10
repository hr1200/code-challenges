import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import SearchBar from '../Components/SearchBar';
import CourtCard from '../Components/CourtCard';
import courts from '../Assets/mockData';

const CourtListScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourts = courts.filter(
    court =>
      court.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      court.location.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderItem = useCallback(
    ({ item }) => (
      <CourtCard
        court={item}
        onPress={() => navigation.navigate('CourtDetail', { court: item })}
      />
    ),
    [navigation],
  );

  return (
    <View style={styles.container}>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      <FlatList
        data={filteredCourts}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default CourtListScreen;
