import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import StudentCard from './StudentCard';

const Task3 = () => {

  const students = [
    {
      id: '101',
      name: 'Miheer Singh',
      department: 'Computer Engineering',
    },
    {
      id: '102',
      name: 'Tipu Hussain',
      department: 'Information Technology',
    },
    {
      id: '103',
      name: 'Amarjyot Mehra',
      department: 'Electronics',
    },
    {
      id: '104',
      name: 'Ahefaz Shaikh',
      department: 'Mechanical',
    },
    {
      id: '105',
      name: 'Rohan Tayade',
      department: 'Civil',
    },
    {
      id: '106',
      name: 'Ziyad Patel',
      department: 'Electrical',
    },
  ];

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Student Information Grid
      </Text>

      <StudentCard students={students} />

    </View>
  );
};

export default Task3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    padding: 15,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0D47A1',
    marginBottom: 20,
  },
});