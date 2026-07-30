import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import CrudApi from './src/components/CrudApi';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <CrudApi />
    </SafeAreaView>
  );
};

export default App;           

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});