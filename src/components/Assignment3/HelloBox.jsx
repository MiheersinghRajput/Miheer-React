import React from 'react';
import { View, Text } from 'react-native';

const HelloBox = () => {
  return (
    <View
      style={{
        borderWidth: 2,
        borderColor: 'black',
        padding: 30,
        borderRadius: 20,
        marginTop: 50,
      }}>

      <Text
        style={{
          textAlign: 'center',
          color: 'red',
          fontSize: 40,
        }}>
        Hello
      </Text>

    </View>
  );
};

export default HelloBox;