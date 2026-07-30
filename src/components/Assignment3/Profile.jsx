import React from 'react';
import { View, Text, Button } from 'react-native';

const Profile = () => {
  return (
    <View>
      <Text>Profile Component</Text>
      <Button
        title="Profile Button"
        onPress={() => alert('Profile Button Pressed')}
      />
    </View>
  );
};

export default Profile;