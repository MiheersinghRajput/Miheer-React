import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { StyleSheet, Text, View, FlatList, TextInput, Button } from 'react-native';

const List = () => {
  const [data, setData] = useState([])

  useEffect(() => {
    GetUsers()
  }, [])

  const GetUsers = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      console.log(response.data);
      setData(response.data)
    } catch (error) {
      console.error(error);
    }
  }

  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>User {item.userId}</Text>
          </View>

          <Text style={styles.postId}>Post #{item.id}</Text>
        </View>

        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.body}>{item.body}</Text>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Posts</Text>

      <TextInput
        placeholder="Search..."
        placeholderTextColor="#999"
        style={styles.search}
      />
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default List;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
    paddingHorizontal: 16,
    paddingTop: 50,
  },

  header: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 18,
  },

  search: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 48,
    marginBottom: 18,

    elevation: 3,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,

    elevation: 4,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  badge: {
    backgroundColor: '#2979FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },

  postId: {
    color: '#777',
    fontWeight: '600',
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
    textTransform: 'capitalize',
  },

  body: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
  },
});