import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Task1 = () => {
  return (
    <View style={styles.outerContainer}>

      <View style={styles.redBorder}>

        <View style={styles.blackContainer}>

          <Text style={styles.title}>
            Parent Container (Padding : 10)
          </Text>

          {/* Top Boxes */}
          <View style={styles.row}>

            <View style={[styles.topBox, { backgroundColor: '#FF6B35' }]}>
              <Text style={styles.whiteText}></Text>
            </View>

            <View style={[styles.topBox, { backgroundColor: '#FFFFFF' }]}>
              <Text style={styles.blackText}></Text>
            </View>

            <View style={[styles.topBox, { backgroundColor: '#000000', borderWidth:1,borderColor:'#fff' }]}>
              <Text style={styles.whiteText}></Text>
            </View>

            <View style={[styles.topBox, { backgroundColor: '#FF6B35' }]}>
              <Text style={styles.whiteText}></Text>
            </View>

          </View>

          {/* Bottom Boxes */}

          <View style={[styles.bottomBox,{backgroundColor:'#0097A7'}]}>
            <Text style={styles.whiteText}></Text>
          </View>

          <View style={[styles.bottomBox,{backgroundColor:'#8E24AA'}]}>
            <Text style={styles.whiteText}></Text>
          </View>

          <View style={[styles.bottomBox,{backgroundColor:'#FFFFFF'}]}>
            <Text style={styles.blackText}></Text>
          </View>

          <View style={[styles.bottomBox,{backgroundColor:'#7B1FA2'}]}>
            <Text style={styles.whiteText}></Text>
          </View>

        </View>

      </View>

      <Text style={styles.footer}>
        Flex Layout Output
      </Text>

    </View>
  );
};

export default Task1;

const styles = StyleSheet.create({

  outerContainer:{
    flex:1,
    backgroundColor:'#0A3D91',
    justifyContent:'center',
    alignItems:'center'
  },

  redBorder:{
    width:'92%',
    backgroundColor:'#D32F2F',
    padding:10,
    borderRadius:8
  },

  blackContainer:{
    backgroundColor:'#111',
    padding:10
  },

  title:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold',
    textAlign:'center',
    marginBottom:15
  },

  row:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginBottom:15
  },

  topBox:{
    width:'22%',
    height:220,
    justifyContent:'center',
    alignItems:'center'
  },

  bottomBox:{
    height:55,
    justifyContent:'center',
    alignItems:'center',
    marginBottom:12
  },

  whiteText:{
    color:'#fff',
    fontWeight:'bold',
    fontSize:16
  },

  blackText:{
    color:'#000',
    fontWeight:'bold',
    fontSize:16
  },

  footer:{
    marginTop:20,
    fontSize:24,
    fontWeight:'bold',
    color:'#fff'
  }

});