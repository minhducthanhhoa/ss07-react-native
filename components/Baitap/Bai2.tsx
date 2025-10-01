import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native';

const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    const pad = (num: number) => num.toString().padStart(2, "0");
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
export default function Bai2() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timeId = setInterval(() => {
            setTime(new Date());
        }, 1000);
    
        return () => {
            clearInterval(timeId);
        }
    }, []);
  return (
    <View style={styles.container}>
        <Text style={styles.timeText}>{formatTime(time)}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 70, 
    fontWeight: '300', 
    color: 'white',
  },
});