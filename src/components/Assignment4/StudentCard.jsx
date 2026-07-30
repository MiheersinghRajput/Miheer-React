import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StudentCard = ({ students }) => {
  return (
    <View style={styles.container}>
      {students.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.text}>
            Department: {item.department}
          </Text>
          <Text style={styles.text}>
            ID: {item.id}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default StudentCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 4,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 8,
  },

  text: {
    fontSize: 15,
    color: '#333',
    marginBottom: 4,
  },
});