import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

const NumberCounter = () => {

  const [count, setCount] = useState(0);

  return (
    <View>

      <Text
        style={{
          fontSize: 22,
          textAlign: 'center',
          marginBottom: 20
        }}>
        Count : {count}
      </Text>

      <Button
        title="Increase"
        onPress={() => {
          if (count < 15) {
            setCount(count + 1);
          }
        }}
      />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Reset"
          onPress={() => setCount(0)}
        />
      </View>

    </View>
  );
};

export default NumberCounter;