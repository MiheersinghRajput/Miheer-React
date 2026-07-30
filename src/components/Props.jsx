import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Props = () => {
    let Name = 'Miheer'
    let Name1 = 'Rajput'
    let Name2 = 'FreeFire'
    var Contact = 7
    return (
        <View>
            <Text>Parent</Text>
            <Text style={{ fontSize: 30, color: 'black', padding: '10', backgroundColor: 'yellow' }}>{Name}</Text>
            <Data1 name={Name} contact={Contact} />
            <Data2 name={Name1} contact={Contact} />
            <Data3 name={Name2} contact={Contact} />
        </View>
    )
}
const Data1 = (props) => {
    const Name = props.name
    const Contact = props.contact
    console.log(Name)
    return (
        <View style={{ padding: 5, backgroundColor: 'blue' }}>
            <Text style={{ fontSize: 24, color: 'yellow', fontWeight: "bold" }}>Winner</Text>
            <Text style={{ fontSize: 24, color: 'green', fontWeight: "bold" }}>{Name}={Contact}</Text>
        </View>
    )
}
const Data2 = (props) => {
    let Name1 = 'THK '
    const Name = props.name1
    const Contact = props.contact
    console.log(Name1)
    return (
        <View style={{ padding: 10, backgroundColor: 'black' }}>
            <Text style={{ fontSize: 34, color: 'white', fontWeight: "bold" }}>Actor</Text>
            <Text style={{ fontSize: 24, color: 'white', fontWeight: "bold" }}>{Name1}</Text>
        </View>
    )
}
const Data3 = (props) => {
    let Name2 = 'Miheer'
    const Name = props.name2
    const Contact = props.contact
    console.log(Name2)
    return (
        <View style={{ padding: 5, backgroundColor: 'blue' }}>
            <Text style={{ fontSize: 24, color: 'yellow', fontWeight: "bold" }}>singer</Text>
            <Text style={{ fontSize: 24, color: 'red', fontWeight: "bold" }}>{Name2}</Text>
        </View>
    )
}

export default Props;
const style = StyleSheet.create({});