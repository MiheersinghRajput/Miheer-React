import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const MyComponent = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>React Native Assignment</Text>

      <Text style={styles.text}>
        Welcome to React Native
      </Text>

      <Text style={styles.text}>
        This is an External Component created using Text and Button.
      </Text>

      <Text style={styles.text}>
        The component is imported into App.jsx for code reusability.
      </Text>

      <Button title="SUBMIT" onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
    textAlign: 'center',
  },
});

export default MyComponent;