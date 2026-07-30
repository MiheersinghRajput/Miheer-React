import React from 'react';
import { View } from 'react-native';
import styles from '../../Styles/Assignment6Styles';

const FlexBox = () => {
  return (
    <View style={styles.parentContainer}>

      <View style={[styles.childBox, { backgroundColor: 'red' }]} />

      <View style={[styles.childBox, { backgroundColor: 'green' }]} />

      <View style={[styles.childBox, { backgroundColor: 'blue' }]} />

      <View style={[styles.childBox, { backgroundColor: 'orange' }]} />

    </View>
  );
};

export default FlexBox;