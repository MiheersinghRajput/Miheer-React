import React from 'react';
import { View, Text, Button } from 'react-native';

const Contact = () => {
  return (
    <View>
      <Text>Contact Component</Text>
      <Button
        title="Contact Button"
        onPress={() => alert('Contact Button Pressed')}
      />
    </View>
  );
};

export default Contact;