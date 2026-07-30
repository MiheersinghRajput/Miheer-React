import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import axios from 'axios';

const GetFirebaseData = () => {

    const [data, setData] = useState([]);

    useEffect(() => {
        ListData();
    }, []);

    const ListData = async () => {
        try {
            const response = await axios.get(
                "https://firestore.googleapis.com/v1/projects/classic-2a7af/databases/(default)/documents/miheer0768/miheersingh0212"
            );

            console.log(response.data);

            setData(response.data.documents)

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <View style={styles.container}>

            <Text style={{ textAlign: 'center', marginVertical: 20, fontSize: 18 }}>Student List</Text>

            <FlatList
                data={data}
                keyExtractor={(item) => item.name}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (

                    <View style={styles.card}>
                        <Text style={styles.text}>
                            Name : {item.fields?.name?.stringValue}
                        </Text>

                        <Text style={styles.text}>
                            Age : {item.fields?.age?.integerValue}
                        </Text>

                    </View>

                )}
            />

        </View>
    );
};

export default GetFirebaseData;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#fff',
    },

    card: {
        backgroundColor: '#f2f2f2',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
    },

    text: {
        fontSize: 18,
        marginBottom: 5,
    },
});