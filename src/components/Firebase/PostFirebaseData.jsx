import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, } from 'react-native';
import axios from 'axios';

const PostFirebaseData = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');

    const addStudent = async () => {
        try {
            const response = await axios.post(
                'https://firestore.googleapis.com/v1/projects/classic-2a7af/databases/(default)/documents/miheer0768/miheersingh0212',
                {
                    fields: {
                        name: {
                            stringValue: name,
                        },
                        age: {
                            integerValue: age,
                        },
                    },
                }
            );

            console.log('Data added:', response.data);

            setName('');
            setAge('');
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Add Student</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter name"
                value={name}
                onChangeText={setName}
            />

            <TextInput
                style={styles.input}
                placeholder="Enter age"
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
            />

            <Button title="Add Student" onPress={() => addStudent} />
        </View>
    );
};

export default PostFirebaseData;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },

    heading: {
        fontSize: 25,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    input: {
        borderWidth: 1,
        borderColor: '#999',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
    },
});