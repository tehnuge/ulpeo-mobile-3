import React, {useState} from 'react';
import { View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import { useRouter } from 'expo-router';
import Card from '../card/Card';
import styles from './welcome.style'


const Welcome = ({}) => {
  const router = useRouter();
  // const userName = router.query.userName || 'Guest'; //Default to 'Guest' if no name is provided
  return(
    <View style={styles.container}>
      <View style={styles.container}>
        <Text style={styles.userName}>Hello,</Text> 
        <Text style={styles.welcomeMessage}>What's Your Daily Journey Insight?</Text>
      </View>
      <Card />
      <TouchableOpacity onPress={() => router.push('DetailScreen')} style={btnStyle.button}>
        <Text style={btnStyle.buttonText}>REVEAL TODAY'S CARD</Text>
      </TouchableOpacity>
    </View>
    );
  };


/// button style
  const btnStyle = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
  button: {
    backgroundColor: '#000000', // Black color
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 }, // Shadow for iOS
    shadowOpacity: 0.25, // Shadow for iOS
    shadowRadius: 3.84, // Shadow for iOS
  },
  buttonText: {
    margin:10,
    textAlign: 'center',
    color: '#ffdd7c',
    fontSize: 16,
  },
});

export default Welcome