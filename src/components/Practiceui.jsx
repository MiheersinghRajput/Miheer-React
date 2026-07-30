import React from 'react';
import {View,Text,StyleSheet,SafeAreaView,TouchableOpacity,Image,} from 'react-native';

const Practiceui = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View>
            <Text style={styles.headerTitle}>Smart</Text>
            <Text style={styles.headerTitle}>Pantry</Text>
          </View>
        </View>

        <TouchableOpacity>
          <Text style={styles.menu}>☰</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <Text style={styles.tagline}>
          Smart storage today Better meals tomorrow
        </Text>

        <Text style={styles.heading}>Features</Text>
        <Text style={styles.item}>Add Pantry</Text>
        <Text style={styles.item}>Add Used</Text>
        <Text style={styles.item}>View Pantry</Text>
        <Text style={styles.item}>Storage History</Text>
        <Text style={styles.item}>Recipe Suggestion</Text>
        <Text style={styles.item}>Food Consumption</Text>
        <Text style={styles.contact}>Contact US</Text>
        <Text style={styles.info}>
          Email:support@smartpantry@gmail.com
        </Text>

        <Text style={styles.info}>
          Contact No: +91 1234567890
        </Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>
           Smart Pantry System | All Rights Reserved
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Practiceui;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf3f3ea',
  },

  header: {
    height: 70,
    backgroundColor:'#c21a1a',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    paddingHorizontal:10,
    borderBottomWidth:1,
    borderBottomColor:'#f7f6f8',
  },

  headerTitle: {
    color: '#252825',
    fontSize: 20,
    fontWeight: 'bold',
  },

  menu: {
    fontSize: 30,
    color: '#555',
  },

  body: {
    flex: 1,
    backgroundColor: '#2f3531',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  tagline: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 35,
  },

  heading: {
    fontSize: 34,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 20,
  },

  item: {
    color: '#fff',
    fontSize: 22,
    marginVertical: 8,
  },

  contact: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 45,
    marginBottom: 20,
  },

  info: {
    color: '#e3dbdb',
    fontSize: 20,
    marginVertical: 8,
    textAlign: 'center',
  },

  footer: {
    height: 55,
    backgroundColor: '#e8650e',
    justifyContent: 'center',
    alignItems: 'center',
  },

  footerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});