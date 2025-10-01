import React, { useEffect, useState } from 'react'
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  ActivityIndicator 
} from 'react-native';

import { useDebounce } from './useDebounce'; 

const mockResults = ['React Native', 'Custom Hook', 'useDebounce Tutorial', 'React Native Performance'];

export default function Bai8() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 500); 

  useEffect(() => {
    if (!debouncedSearchTerm) {
      return; 
    }
    
    setIsLoading(true);
    
    const apiCallTimer = setTimeout(() => {
      console.log(`[API Call] Searching for: "${debouncedSearchTerm}"`);
      setIsLoading(false);
    }, 1000); 

    return () => {
      clearTimeout(apiCallTimer);
    };
  }, [debouncedSearchTerm]); 
  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.headerText}>Tìm kiếm với Debounce</Text>

        <TextInput
          style={styles.textInput}
          placeholder="Bắt đầu gõ để tìm kiếm..."
          onChangeText={setSearchTerm}
          value={searchTerm}
        />

        <View style={styles.infoBox}>
            <Text style={styles.infoText}>Giá trị Tức thì: {searchTerm || '-'}</Text>
            <Text style={styles.infoTextDebounce}>Giá trị Debounce: {debouncedSearchTerm || '-'}</Text>
        </View>

        <View style={styles.resultsContainer}>
            <Text style={styles.resultsHeader}>Trạng thái API:</Text>
            {isLoading 
              ? <ActivityIndicator size="small" color="#007AFF" /> 
              : <Text style={styles.resultsText}>Sẵn sàng (API gọi lần cuối cho &quot;{debouncedSearchTerm}&quot;)</Text>
            }
        </View>
        
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  container: {
    padding: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  textInput: {
    height: 50,
    paddingHorizontal: 15,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 16,
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#e0f7fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#00bcd4',
  },
  infoText: {
    fontSize: 14,
    color: '#555',
  },
  infoTextDebounce: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 5,
  },
  resultsContainer: {
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
    minHeight: 80,
    justifyContent: 'center',
  },
  resultsHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  resultsText: {
    color: '#2ecc71',
  },
});