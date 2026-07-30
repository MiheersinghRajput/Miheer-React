import React from 'react';
import { StyleSheet, Text, View, SectionList,} from 'react-native';

const SectionListt = () => {

  const Data = [
    {
      id: 1,
      name: 'MIHEER',
      data: ['Math', 'C++', 'Java'],
    },
    {
      id: 2,
      name: 'AHEFAZ',
      data: ['Python', 'C++', 'DSA'],
    },
    {
      id: 3,
      name: 'TIPU',
      data: ['DTE', 'C', 'OOP'],
    },
    {
      id: 4,
      name: 'AMAR',
      data: ['Maths', 'C++', 'C#'],
    },
    {
      id: 5,
      name: 'ZIYAD',
      data: ['MIC', 'MSCIT', 'DCCN'],
    },
  ];
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 50 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 10 }}>
        SectionList
      </Text>

      <View>
        <SectionList
          sections={Data}

          renderItem={({ item }) => (
            <View
              style={{
                borderWidth: 1,
                padding: 5,
                paddingHorizontal: 10,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text>{item}</Text>
            </View>
          )}renderSectionHeader={({ section: { name } }) => (
            <View
              style={{
                borderWidth: 1,
                padding: 5,
                paddingHorizontal: 10,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'black',
                marginTop: 5,}}>
              <Text
                style={{
                  fontSize: 23,
                  fontWeight: '500',
                  textTransform: 'uppercase',
                  textDecorationLine: 'underline',
                  color: 'white',}}>
                {name}
              </Text>
            </View>)}
          keyExtractor={(item, index) => index.toString()} />
      </View>
    </View>
  );
};

export default SectionListt;

const styles = StyleSheet.create({});