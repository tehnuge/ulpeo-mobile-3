import {useState} from 'react';
import { 
  View, 
  Text,
  ScrollView,
  StyleSheet,
  Button,
  TouchableOpacity
} from 'react-native';
import { useRouter } from 'expo-router';
import styles from '../components/home/welcome/welcome.style';
import { CardDive } from '../components';
import Home from '.';

const DiveDeeper = () => {
    const router = useRouter();
    console.log("router.query:", router.query);

    // const cardName = router.query ? decodeURIComponent(router.query.q) : null;
    const cardName = router.params ? router.params.cardName : null;
    console.log('router', router); 
    debugger
    console.log('cardName DiveDeeper', cardName);
    // const decodedCardName = cardName ? decodeURIComponent(cardName) : null;
    
    const getQuotedQueryParam = (query, param) => {
        const extractQueryParam = (query, param) => {
            const params = query.substring(1).split("&");
            for (let i = 0; i < params.length; i++) {
                const [key, value] = params[i].split("=");
                if (key === param) {
                    return value;
                }
            }
            return null;
        };
    
        const paramValue = extractQueryParam(query, param);
        if (paramValue) {
            const decodedValue = decodeURIComponent(paramValue);
            return `${decodedValue}`;
        }
        return null;
    };
    
    // Usage
    const queryString = cardName;
    const quotedString = getQuotedQueryParam(queryString, "q")
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.welcomeMessage}>Dive Deeper into Your Daily Card</Text>
            <CardDive/>
            <View style={styles.btnContainer}>
                <TouchableOpacity onPress={() => router.push('home')} style={styles.btnBox}>
                    <Text style={styles.btnText}>EXIT READING</Text>
                </TouchableOpacity>
            </View>

        </ScrollView>
    )
};

export default DiveDeeper;



