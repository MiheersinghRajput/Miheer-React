import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const LifeCycleExample = () => {

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component Mounted");

    return () => {
      console.log("Component Unmounted");
    };
  }, []);

  useEffect(() => {
    console.log("Component Updated");
    console.log("Current Count:", count);
  }, [count]);

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        React Native Lifecycle using useEffect
      </Text>

      <Text style={styles.text}>
        Count : {count}
      </Text>

      <Button
        title="Increase Count"
        onPress={() => setCount(count + 1)}/>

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
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  text: {
    fontSize: 20,
    marginBottom: 20,
  },
});

export default LifeCycleExample;