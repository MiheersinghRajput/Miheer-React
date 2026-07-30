import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const Animal = () => {

  const [animal, setAnimal] = useState('Lion');

  return (
    <View>

      <Text style={{ fontSize: 20, marginBottom: 10 }}>
        Animal Name : {animal}
      </Text>

      <TextInput
        placeholder="Enter Animal Name"
        onChangeText={(text) => setAnimal(text)}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderRadius: 5
        }}
      />

      <Button
        title="Reset"
        onPress={() => setAnimal('Lion')}
      />

    </View>
  );
};

export default Animal;