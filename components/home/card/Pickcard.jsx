import { useState, useEffect } from "react";
import { View, Text, StyleSheet, Image, Dimensions } from "react-native";
import { useRouter } from 'expo-router';
import { icons, SIZES } from '../../../constants';
import styles from './Cardpic.style';
import imageMap from "../../../app/imageMap";
import useFetch from "../../../hook/useFetch";


const PickCard = ({setCardName, cardname}) => {

    const { data, isLoading, error, refetch } = useFetch();
    const cardToShow = data?.tarotCard; 
    useEffect(() => {
        setCardName(cardToShow?.name);
      }, [cardToShow]);
    const cardImage = imageMap[cardToShow?.name];

    return (<>
        { isLoading ? 
        (<View style={styles.readingWrapper}>
            <Text style={styles.readingInput}>Pulling your card from the mystical deck... Please wait.</Text>
        </View>)
    : (
    <View>
        <View style={imgstyles.container}>
            <Image source={{ uri: cardImage }} style={imgstyles.image}/>
        </View>
        <View style={styles.readingWrapper}>
            <Text style={styles.readingInput}>{cardToShow?.reading}</Text>
        </View>
    </View>
    )}</>);
};


const imgstyles = StyleSheet.create({
    container: {
        flex: 1,
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
        // marginLeft: 100,
        // overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 5, 
    },
    image: {
        width: '100%',  // Image will scale in width
        height: '100%', // Image will scale in height
        resizeMode: 'contain'
    },
  });

export default PickCard;


