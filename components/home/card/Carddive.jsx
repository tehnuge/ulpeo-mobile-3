import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity } from "react-native";
import { useRouter } from 'expo-router';
import styles from "./Cardpic.style";
import imageMap from "../../../app/imageMap";
import useFetch from "../../../hook/useFetch";
import btnstyles from '../welcome/welcome.style';



const CardDive = ({cardName}) => {
    const router = useRouter();
    const { data, isLoading, error } = useFetch(cardName); 
    const cardImage = imageMap[cardName];

    return (<>
        { isLoading ? 
        (<View style={styles.readingWrapper}>
            <Text style={styles.readingInput}>Exploring the Hidden Realms of Your Card.....</Text>
        </View>)
    : (
    <View>
        <View style={imgstyles.container}>
            <Image source={{ uri: cardImage }} style={imgstyles.image}/>
        </View>
        <View style={styles.readingWrapper}>
            <Text style={styles.readingInput}>{data?.tarotCard?.reading}</Text>
        </View>
        <View style={btnstyles.btnContainer}>
            <TouchableOpacity onPress={() => router.push('home')} style={btnstyles.btnBox}>
                <Text style={btnstyles.btnText}>EXIT READING</Text>
            </TouchableOpacity>
        </View> 
    </View>
    )}</>);
}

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

  export default CardDive;
  