import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button, TextInput } from 'react-native';


const Users = [
  { id: "1", name: "Miheer" },
  { id: "2", name: "Ahefaz" },
  { id: "3", name: "ziyad" },
  { id: "4", name: "Tipu" },
  { id: "5", name: "Snehal" },
  { id: "6", name: "Amar" },
];

const Propsforlist = ({ item }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{item.id}</Text>
      <Text style={styles.text}>{item.name}</Text>
    </View>
  );
};

const List = ({ navigation }) => {

  const [name, setName] = useState('');

  return (
    <View style={styles.container}>
      <TextInput placeholder='Enter Name' onChangeText={(text) => setName(text)} />
      <FlatList
        data={Users}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Propsforlist item={item} />}
      />

      <Button
        title="Go to UseEffectt"
        onPress={() => navigation.navigate("UseEffectt", { Name: name })} />
    </View>
  );
};

export default List;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },
  card: {
    flex: 1,
    height: 100,
    margin: 5,
    backgroundColor: "red",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});