import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const HookExample = () => {

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component Mounted");

    return () => {
      console.log("Component Unmounted");
    };
  }, []);

  useEffect(() => {
    console.log("Count Updated :", count);
  }, [count]);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>React Native Hooks Example</Text>

      <Text style={styles.count}>Count : {count}</Text>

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

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  count: {
    fontSize: 22,
    marginBottom: 20,
  },
});

export default HookExample;