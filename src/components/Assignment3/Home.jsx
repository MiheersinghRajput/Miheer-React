import React from 'react';
import { View, Text, Button } from 'react-native';

const Home = () => {
  return (
    <View>
      <Text>Home Component</Text>
      <Button
        title="Home Button"
        onPress={() => alert('Home Button Pressed')}
      />
    </View>
  );
};

export default Home;