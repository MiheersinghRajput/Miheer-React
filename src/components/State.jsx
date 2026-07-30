import {Stylesheet,Text,View,Button} from 'react-native';
import React,{useState} from 'react';

const State=()=>{
	const[Name,setName]=useState('Miheer')
	return(
		<View>
			<Text>{Name}</Text>
			<Button Title='add' onPress={()=> setName('Rajput')} />
		</View>
	)
}

export default State
const Style=StyleSheet.create({});