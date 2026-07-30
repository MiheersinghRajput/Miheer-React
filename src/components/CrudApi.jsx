import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, Alert,} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CrudApi = () => {
  const [data, setData] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [documentId, setDocumentId] = useState('');

  useEffect(() => {
    getApi();
  }, []);


  // Save data to AsyncStorage
  const saveLocalData = async (students) => {
    try {
      await AsyncStorage.setItem('students', JSON.stringify(students));
      console.log('Data Saved to AsyncStorage');
    } catch (error) {
      console.log('Save Error:', error);
    }
  };


  // Get data from AsyncStorage
  const getLocalData = async () => {
    try {
      const localData = await AsyncStorage.getItem('students');

      if (localData !== null) {
        setData(JSON.parse(localData));
        console.log('Loaded from AsyncStorage');
      }
    } catch (error) {
      console.log('Read Error:', error);
    }
  };

  // GET API
  const getApi = async () => {
    try {
      const response = await axios.get(
        'https://firestore.googleapis.com/v1/projects/classic-2a7af/databases/(default)/documents/miheer0768'
      );

      const students = response.data.documents || [];

      setData(students);

      // Save API data locally
      await saveLocalData(students);
    } catch (error) {
      console.log('API Error:', error);

      // If API fails load local data
      getLocalData();
    }
  };


  // POST API
  const postApi = async () => {
    try {
      await axios.post(
        'https://firestore.googleapis.com/v1/projects/classic-2a7af/databases/(default)/documents/miheer0768',
        {
          fields: {
            name: {
              stringValue: name,
            },
            age: {
              integerValue: Number(age),
            },
          },
        }
      );

      setName('');
      setAge('');

      getApi();
    } catch (error) {
      console.log(error);
    }
  };


  // Edit Student
  const editStudent = (item) => {
    setName(item.fields.name.stringValue);
    setAge(item.fields.age.integerValue.toString());
    setDocumentId(item.name.split('/').pop());
  };


  // UPDATE API
  const updateApi = async () => {
    try {
      await axios.patch(
        `https://firestore.googleapis.com/v1/projects/classic-2a7af/databases/(default)/documents/miheer0768/${documentId}`,
        {
          fields: {
            name: {
              stringValue: name,
            },
            age: {
              integerValue: Number(age),
            },
          },
        }
      );

      setName('');
      setAge('');
      setDocumentId('');

      getApi();
    } catch (error) {
      console.log(error);
    }
  };


  // DELETE API
  const deleteApi = async (item) => {
    const id = item.name.split('/').pop();

    try {
      await axios.delete(
        `https://firestore.googleapis.com/v1/projects/classic-2a7af/databases/(default)/documents/miheer0768/${id}`
      );

      getApi();
    } catch (error) {
      console.log(error);
    }
  };


  // Clear AsyncStorage
  const clearStorage = async () => {
    try {
      await AsyncStorage.removeItem('students');
      setData([]);
      Alert.alert('Success', 'AsyncStorage Cleared');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>CRUD + AsyncStorage</Text>

      <TextInput
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
        style={styles.input}
      />

      {documentId ? (
        <Button title="Update Student" onPress={updateApi} />
      ) : (
        <Button title="Add Student" onPress={postApi} />
      )}

      <View style={{ marginTop: 10 }}>
        <Button title="Refresh API" onPress={getApi} />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button title="Load Local Data" onPress={getLocalData} />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button
          title="Clear AsyncStorage"
          color="red"
          onPress={clearStorage}
        />
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.name}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.text}>
              Name : {item.fields?.name?.stringValue}
            </Text>

            <Text style={styles.text}>
              Age : {item.fields?.age?.integerValue}
            </Text>

            <View style={styles.btn}>
              <Button
                title="Edit"
                onPress={() => editStudent(item)}
              />
            </View>

            <View style={styles.btn}>
              <Button
                title="Delete"
                color="red"
                onPress={() => deleteApi(item)}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default CrudApi;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    height: 45,
  },

  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    backgroundColor: '#f5f5f5',
  },

  text: {
    fontSize: 16,
    marginBottom: 5,
  },

  btn: {
    marginTop: 8,
  },
});