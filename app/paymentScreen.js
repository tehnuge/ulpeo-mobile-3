import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import btnstyles from '../components/home/welcome/welcome.style';


const PaymentModal = ({ isVisible, onClose }) => {
    const handlePayment = () => {
        const url = 'https://www.google.com/'
        Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
    };

    return (
        <Modal visible={isVisible} onRequestClose={onClose} animationType="slide" transparent={true}>
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <Text style={btnstyles.welcomeMessage}>Unlock Full Insights - Subscribe now for detailed readings</Text>
                    <TouchableOpacity
                        style={btnstyles.btnBox}
                        onPress={handlePayment}
                    >
                        <Text style={btnstyles.btnText}>Go to Payment</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={onClose}
                    >
                        <Text>Close</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22,
        backgroundColor: 'rgba(0, 0, 0, 0.5)'
    },
    modalView: {
        margin: 20,
        backgroundColor: "white",
        borderRadius: 20,
        padding: 35,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    button: {
        padding: 8,
        // backgroundColor: "#cccccc", // A more subtle color
        marginTop: 10,
        borderRadius: 10,
    },
    buttonText: {
        color: "#333333", // Darker text for better readability on a lighter background
        fontSize: 14,},
    modalText: {
        marginBottom: 15,
        textAlign: "center"
    },
    absolute: {
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0
    },
});


export default PaymentModal;

//erase

