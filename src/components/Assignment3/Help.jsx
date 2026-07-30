import React from 'react';
import { View, Text, Button } from 'react-native';

const Help = () => {
  return (
    <View>
      <Text>Help Component</Text>
      <Button
        title="Help Button"
        onPress={() => alert('Help Button Pressed')}
      />
    </View>
  );
};

export default Help;