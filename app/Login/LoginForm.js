import {useState} from 'react';
import {View, TextInput, Button, StyleSheet, Text, TouchableOpacity, ScrollView, SafeAreaView, Image} from 'react-native';
import { useRouter } from 'expo-router';
import styles from '../../components/home/welcome/welcome.style';
import { authorize } from 'react-native-app-auth';

function LoginForm () {
    const [name, setName] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [email, setEmail] = useState('');
    const router = useRouter();

    const handleOAuthLogin = async () => {
        try {
            console.log('OAuth Login attempt:', process.env.EXPO_PUBLIC_GITHUB_ID);
            
            const config = {
                redirectUrl: 'com.jduong17.UlpeoApp://oauthredirect',
                clientId: process.env.EXPO_PUBLIC_GITHUB_ID,
                clientSecret: process.env.EXPO_PUBLIC_GITHUB_SECRET,
                scopes: ['identity'],
                additionalHeaders: { 'Accept': 'application/json' },
                serviceConfiguration: {
                  authorizationEndpoint: 'https://github.com/login/oauth/authorize',
                  tokenEndpoint: 'https://github.com/login/oauth/access_token',
                  revocationEndpoint:
                    `https://github.com/settings/connections/applications/${process.env.GITHUB_ID}`
                }
            };
            const authState = await authorize(config);
            console.log('Auth successful:', authState);
            router.push('/home');
        } catch (error) {
            console.error('OAuth error:', error);
        }
    };
    
    const handleSubmit = () => {
        return router.push('/home', {userName: name})
    };

    
    return(
        <SafeAreaView>
            <View style={imgstyles.container}>
                <Image source={require('../../assets/images/AppIcon.png')} />
            </View>
            <View style={styles.tabsContainer}>
                <Text style={styles.welcomeMessage}>Welcome to Ulpeo</Text>
                <Text style={styles.subMessage}>Let's discover your future with the cards</Text>
            </View>
            <TextInput
                style={loginStyles.input}
                placeholder="Enter Your Name"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={loginStyles.input}
                placeholder="Date of Birth (YYYY-MM-DD)"
                value={dateOfBirth}
                onChangeText={setDateOfBirth}
            />
            <TextInput
                style={loginStyles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
            />
            <View style={styles.btnContainer}>
                <TouchableOpacity onPress={() => router.push('home')} style={styles.btnBox}>
                    <Text style={styles.btnText}>GET STARTED</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
};
const loginStyles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    input: {
      width: '100%',
      height: 40,
      borderColor: 'gray',
      borderWidth: 1,
      marginTop: 10,
      padding: 10,
    },        
  });
  const imgstyles = StyleSheet.create({
    container: {
        flex: 1,
        height: 100,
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

export default LoginForm;



