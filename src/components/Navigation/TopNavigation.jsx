import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Flex from '../Flex';
import Props from '../Props';

const TopNavigation = () => {
     const Tab = createMaterialTopTabNavigator();
  return (

      <Tab.Navigator>
        <Tab.Screen name="Props" component={Props} />
        <Tab.Screen name="Flex" component={Flex} />
      </Tab.Navigator>
  
  )
}

export default TopNavigation

const styles = StyleSheet.create({})