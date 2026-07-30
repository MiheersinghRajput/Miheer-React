import React from 'react';
import { View, Text } from 'react-native';

const SubChild = ({ info }) => {

  return (
    <View>
      <Text
        style={{
          fontSize: 22,
          textAlign: 'center'
        }}>
        {info}
      </Text>
    </View>
  );
};

export default SubChild;