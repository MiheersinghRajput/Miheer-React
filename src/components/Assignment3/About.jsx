import React from 'react';
import { View, Text, Button } from 'react-native';

const About = () => {
  return (
    <View>
      <Text>About Component</Text>
      <Button
        title="About Button"
        onPress={() => alert('About Button Pressed')}
      />
    </View>
  );
};

export default About;