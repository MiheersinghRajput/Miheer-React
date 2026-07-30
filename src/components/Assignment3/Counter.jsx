import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

const Counter = () => {
  const [count, setCount] = useState(15);

  return (
    <View>
      <Text>Counter Value: {count}</Text>

      <Button
        title="Increase"
        onPress={() => setCount(count + 1)}
      />

      <Button
        title="Decrease"
        onPress={() => setCount(count - 1)}
      />

      <Button
        title="Reset"
        onPress={() => setCount(15)}
      />
    </View>
  );
};

export default Counter;