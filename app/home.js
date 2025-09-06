import * as React from 'react';
import { View, ScrollView, SafeAreaView, Image } from 'react-native';
import { Stack, useRouter } from 'expo-router';

import { COLORS, SIZES, icons, images } from '../constants';
import {  ScreenHeaderBtn, Welcome, DetailScreen} from '../components';

// const router = useRouter();

const Home = () => {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite}}>
            <Stack.Screen 
            // options={{
            //     headerStyle: {backgroundColor: COLORS.lightWhite},
            //     headerShadowVisible: false,
            //     // headerLeft: () => (
            //     //     <ScreenHeaderBtn iconUrl={icons.menu} dimension="100%" />
            //     // ),
            //     // headerRight: () => (
            //     //     <ScreenHeaderBtn iconUrl={images.profile} dimension="100%" />
            //     // ),
            //     headerTitle: ""
            // }}
            />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View
                    style={{
                        flex: 1,
                        padding: SIZES.medium
                    }}>
                    <Welcome/>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Home;