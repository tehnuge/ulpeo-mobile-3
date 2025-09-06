import * as React from 'react';
import { View, ScrollView, SafeAreaView, Image } from 'react-native';
import { Stack, useRouter } from 'expo-router';

import { COLORS, SIZES, icons, images } from '../constants';
import {  ScreenHeaderBtn, Welcome, DetailScreen} from '../components';
import LoginForm from './Login/LoginForm';

// const router = useRouter();

const firstPage = () => {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite}}>
            <Stack.Screen 
            options={{
                headerStyle: {backgroundColor: COLORS.lightWhite},
                headerShadowVisible: false,
                headerLeft: () => (
                    <ScreenHeaderBtn iconUrl={icons.menu} dimension="60%" />
                ),
                // headerRight: () => (
                //     <ScreenHeaderBtn iconUrl={images.profile} dimension="100%" />
                // ),
                headerTitle: ""
            }}
            />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View
                    style={{
                        flex: 1,
                        padding: SIZES.medium
                    }}>
                    <LoginForm/>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default firstPage;