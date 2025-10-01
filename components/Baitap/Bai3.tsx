import React, { useRef } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Bai3() {
    const inputRef = useRef<TextInput | null>(null);

    const handleFocusInput = () => {
        if(inputRef.current){
            inputRef.current.focus();
        }
    }
  return (
    <View style={styles.container}>
        <Text style={styles.titleText}>Ô nhập liệu</Text>

        <TextInput 
            style={styles.textInput}
            ref={inputRef}
            placeholder='Nhập gì đó...'
            placeholderTextColor="#999"
        />

        <TouchableOpacity
            style={styles.focusButton}
            onPress={handleFocusInput}
            activeOpacity={0.8}
        >
            <Text style={styles.buttonText}>FOCUS VÀO Ô NHẬP LIỆU</Text>
        </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
    justifyContent:"center",
    alignItems:"center"
  },
  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },

  textInput: {
    height: 50,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 16,
    marginBottom: 30,
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  

  focusButton: {
    backgroundColor: '#007AFF', 
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});