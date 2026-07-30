import React, { useState } from 'react';
import {View,Text,TextInput,Button,StyleSheet,} from 'react-native';

import StudentProfile from './StudentProfile';

const StudentRegistration = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');
  const [gender, setGender] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student Registration Form</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}/>

      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Address"
        value={address}
        onChangeText={setAddress}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Contact Number"
        keyboardType="numeric"
        value={contact}
        onChangeText={setContact}
      />

      <Text style={styles.gender}>Select Gender</Text>

      <View style={styles.button}>
        <Button title="Male" onPress={() => setGender('Male')} />
      </View>

      <View style={styles.button}>
        <Button title="Female" onPress={() => setGender('Female')} />
      </View>

      <View style={styles.button}>
        <Button title="Other" onPress={() => setGender('Other')} />
      </View>

      <Button
        title="Submit"
        onPress={() => setSubmitted(true)}
      />

      {submitted && (
        <StudentProfile
          name={name}
          email={email}
          address={address}
          contact={contact}
          gender={gender}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },

  gender: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  button: {
    marginBottom: 10,
  },
});

export default StudentRegistration;