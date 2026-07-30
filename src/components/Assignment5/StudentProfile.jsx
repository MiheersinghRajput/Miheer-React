import React from 'react';
import {View,Text,StyleSheet,} from 'react-native';

const StudentProfile = ({name,email,address,contact,gender,}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student Details</Text>

      <Text style={styles.text}>
        Name : {name}
      </Text>

      <Text style={styles.text}>
        Email : {email}
      </Text>

      <Text style={styles.text}>
        Address : {address}
      </Text>

      <Text style={styles.text}>
        Contact : {contact}
      </Text>

      <Text style={styles.text}>
        Gender : {gender}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
    padding: 15,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 5,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  text: {
    fontSize: 18,
    marginBottom: 8,
  },
});

export default StudentProfile;