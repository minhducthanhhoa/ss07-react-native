import React, { useState } from 'react'
import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native';

export default function Bai1() {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    }

    const handleDecrement = () => {
        setCount(count - 1);
    }
  return (
    <View style={styles.container}>
        <View style={styles.counterDisplay}>
            <Text style={styles.counterText}>{count}</Text>
        </View>

        <View style={styles.buttonContainer}>
            <TouchableOpacity
                style={[styles.button, styles.decrementButton]}
                onPress={handleDecrement}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>Giảm (-)</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, styles.incrementButton]}
                onPress={handleIncrement}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>Tăng (+)</Text>
            </TouchableOpacity>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f8f8', 
  },
  
  counterDisplay: {
    marginBottom: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    fontSize: 120, 
    fontWeight: 'normal',
    color: '#333',
  },
  
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    maxWidth: 350,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
    marginHorizontal: 10,
  },
  decrementButton: {
    backgroundColor: '#3498db', 
  },
  incrementButton: {
    backgroundColor: '#007AFF', 
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});