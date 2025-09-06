import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import styles from '../components/home/welcome/welcome.style';
import { useRouter } from 'expo-router';
import { PickCard } from '../components';
import { CardDive } from '../components';
import PaymentScreen from './paymentScreen';

const DetailScreen = () => {
    const isPaid = true // user.isPaid
    const router = useRouter();
    const [cardname, setCardName] = useState('');
    const [showDiveDeeper, setShowDiveDeeper] = useState(false);
    const [isUserPaid, setIsUserPaid] = useState(isPaid); // need to update on the authentication
    const [isLoading, setIsLoading] = useState(false);
    const [isPaymentModalVisible, setIsPaymentModalVisible] = useState(false);
    const showPaymentModal = () => setIsPaymentModalVisible(true);
    const hidePaymentModal = () => setIsPaymentModalVisible(false);
    const handleTellMeMore = () => {
        if (isUserPaid) {
            setShowDiveDeeper(true);
        } else {
            showPaymentModal();
        }
    };
    
    return(
        <ScrollView style={styles.container}>
            <Text style={styles.welcomeMessage}>Your Daily Journey Insight</Text>
            {!showDiveDeeper && <PickCard setCardName={setCardName} cardname={cardname} setIsLoading={setIsLoading} />}
            {!showDiveDeeper && !isLoading && (
                <View style={styles.btnContainer}>
                    <TouchableOpacity onPress={() => router.push('home')} style={styles.btnBox}>
                        <Text style={styles.btnText}>EXIT READING</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleTellMeMore} style={styles.btnBox}>
                        <Text style={styles.btnText}>TELL ME MORE</Text>
                    </TouchableOpacity>
                </View>
            )}
            

            {showDiveDeeper && <CardDive cardName={cardname} />} 
            <PaymentScreen isVisible={isPaymentModalVisible} onClose={hidePaymentModal} />
        </ScrollView>
    );
};

export default DetailScreen;






