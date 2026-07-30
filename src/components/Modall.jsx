import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, } from 'react-native';

const Modall = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username === '' || password === '') {
      alert('Please fill all details');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      if (username === 'admin' && password === '1234') {
        alert('Login Successful!');
        setShowModal(false);
        setUsername('');
        setPassword('');
      } else {
        alert('Invalid Username or Password');
      }
    }, 3000);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowModal(true)}>
        <Text style={styles.buttonText}>Miheer's Form</Text>
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowModal(false)}>

        <View style={styles.modalContainer}>
          <View style={styles.modalView}>

            <Text style={styles.title}>Tournament Login</Text>

            <TextInput
              placeholder="Enter Username"
              style={styles.input}
              value={username}
              onChangeText={setUsername} />

            <TextInput
              placeholder="Enter Password"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true} />

            {loading ? (
              <ActivityIndicator
                size="large"
                color="#2196F3"
                style={{ marginVertical: 20 }} />
            ) : (
              <>
                <TouchableOpacity
                  style={styles.loginButton}
                  onPress={handleLogin}>
                  <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowModal(false)}>
                  <Text style={styles.loginText}>Close</Text>
                </TouchableOpacity>
              </>
            )}

          </View>
        </View>

      </Modal>
    </View>
  );
};

export default Modall;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#5e979d',
  },

  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  modalView: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  loginButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },

  closeButton: {
    backgroundColor: '#f44336',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});