import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';

const UseEffectt = ({route}) => {
    const { Name } = route.params;

    const [hide, setHide] = useState(false);
    useEffect(() => { }, [hide]);
    return (
        <View >
        <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: 300 }}></View>
            {hide == true ? null : <UserData />}
            <Button title="hide" onPress={() => setHide(!hide)}/>

            <Text>{Name}</Text>
        </View>
    );
};

const UserData = () => {
    const [user, setUser] = useState(null);
    useEffect(() => {
        console.log('UserData component mounted');
        const timer = setInterval(() => {
            console.log('Fetching user data...');
        }, 3000);
        return () => {
            clearInterval(timer);
            console.log('UserData component unmounted');
        }
    }, []);

    return (
        <View>
            <Text>User Data</Text>
        </View>
    )
}

export default UseEffectt