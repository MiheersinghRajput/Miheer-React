import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet,} from 'react-native';

const App = () => {
     const [name, setName] = useState('');
     const [mobile, setMobile] = useState('');
     const [email, setEmail] = useState('');
     const [showData, setShowData] = useState(false);

     return (
          <View style={styles.main}>
               <View style={styles.imageWrapper}>
                    <Image
                         source={require('./src/Assets/bmw.png')}
                         style={styles.image}/>
               </View>

               <Text style={styles.text}>Sign In</Text>
               <View style={styles.formWrapper}>
                    <View style={styles.innerFormContainer}>
                         <Text style={styles.subText}>Name</Text>
                         <TextInput
                              placeholder="Enter Your Name"
                              style={styles.textInput}
                              value={name}
                              onChangeText={setName} />

                         <Text style={styles.subText}>Mobile</Text>
                         <TextInput
                              placeholder="Enter Your Mobile Number"
                              keyboardType="numeric"
                              style={styles.textInput}
                              value={mobile}
                              onChangeText={setMobile}/>

                         <Text style={styles.subText}>Email</Text>
                         <TextInput
                              placeholder="Enter Your Email"
                              style={styles.textInput}
                              value={email}
                              onChangeText={setEmail}/></View>
                    <View style={styles.buttonWrapper}>
                         <TouchableOpacity
                              style={styles.button}
                              onPress={() => setShowData(true)} >
                              <Text style={styles.buttonText}>SUBMIT</Text>
                         </TouchableOpacity>
                    </View>
                    {
                         showData && (
                              <View style={styles.outputContainer}>
                                   <Text style={styles.outputText}>
                                        Name : {name}
                                   </Text>
                                   <Text style={styles.outputText}>
                                        Mobile : {mobile}
                                   </Text>
                                   <Text style={styles.outputText}>
                                        Email : {email}
                                   </Text>
                              </View>
                         )
                    }
               </View>
          </View>
     );
};

const styles = StyleSheet.create({
     main: {
          flex: 1,
          margin: 20,
     },

     imageWrapper: {
          alignItems: 'center',
          marginVertical: 20,
     },

     image: {
          height: 200,
          width: 160,
          resizeMode: 'contain',
     },

     formWrapper: {
          alignItems: 'center',
          marginTop: 20,
     },

     text: {
          fontSize: 27,
          fontWeight: '500',
          textAlign: 'center',
     },

     subText: {
          fontSize: 22,
          marginTop: 15,
          marginBottom: 5,
     },

     innerFormContainer: {
          width: '100%',
     },

     textInput: {
          borderWidth: 1,
          borderColor: '#000',
          borderRadius: 8,
          paddingHorizontal: 15,
          height: 45,
     },

     buttonWrapper: {
          marginTop: 30,
          alignItems: 'center',
     },

     button: {
          borderWidth: 1,
          borderColor: '#000',
          padding: 10,
          borderRadius: 20,
          width: 125,
          alignItems: 'center',
          backgroundColor: '#2986cc',
     },

     buttonText: {
          fontSize: 15,
          fontWeight: 'bold',
          color: '#fff',
     },

     outputContainer: {
          marginTop: 10,
          width: '100%',
     },

     outputText: {
          fontSize: 20,
          marginTop: 10,
          color: '#000',
     },
});

export default App;