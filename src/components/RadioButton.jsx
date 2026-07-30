import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Alert, Modal} from 'react-native';

const RadioButton = () => {
    const [select, setSelect] = useState(null);
    const options = [
  { id: 1, title: 'Option 1' },
  { id: 2, title: 'Option 2' },
  { id: 3, title: 'Option 3' },
  { id: 4, title: 'Option 4' },
];


    return (

       
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 }}>
             {options.map((option) => (
                <View style={{ flexDirection: 'row', gap: 10 }} key={option.id}>
                    <TouchableOpacity style={{ borderWidth: 1, padding: 5, borderRadius: 20, width: 40, height: 40 }}
                        onPress={() => setSelect(option.id)}>
                        {select === option.id ?
                            <View style={{ backgroundColor: 'black', width: '100%', height: '100%', borderRadius: 20 }} />
                            : null}
                    </TouchableOpacity>
                    <Text style={{ fontSize: 20, fontWeight: '500' }}>{option.title}</Text>
                </View>
            ))}
        </View>
    )}

export default RadioButton 