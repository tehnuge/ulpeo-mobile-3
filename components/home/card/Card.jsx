import { useState } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { useRouter } from 'expo-router';
import { icons, SIZES } from '../../../constants';
import styles from './Cardpic.style';

const Card = () => {
    const router = useRouter();
    return (
    <View style={styles.container}>
      <Image source={require('../../../assets/images/introCard.png')} />
    </View>
    );
};


export default Card;
