import React from 'react'
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList,
  useWindowDimensions 
} from 'react-native';

const data = [
  { id: '1', name: 'Item 1' },
  { id: '2', name: 'Item 2' },
  { id: '3', name: 'Item 3' },
  { id: '4', name: 'Item 4' },
  { id: '5', name: 'Item 5' },
  { id: '6', name: 'Item 6' },
  { id: '7', name: 'Item 7' },
];

function ListItem({ name }: { name: string }) {
  return (
    <View style={styles.itemCard}>
      <Text style={styles.itemText}>{name}</Text>
    </View>
  );
}
export default function Bai7() {
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;

  const numColumns = isLandscape ? 2 : 1;
  const orientationText = isLandscape ? 'Ngang (Landscape)' : 'Dọc (Portrait)';
  
  const flatListStyle = isLandscape ? styles.flatListLandscape : styles.flatListPortrait;
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Chế độ hiển thị: {orientationText}</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        key={numColumns.toString()} 
        renderItem={({ item }) => <ListItem name={item.name} />}
        numColumns={numColumns}
        contentContainerStyle={[styles.listContent, flatListStyle]}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  headerContainer: {
    padding: 15,
    alignItems: 'center',
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  
  listContent: {
    padding: 10,
  },
  flatListPortrait: {
  },
  flatListLandscape: {
    justifyContent: 'space-between', 
  },
  
  itemCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    
    flexGrow: 1,
    marginHorizontal: 5, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  itemText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
