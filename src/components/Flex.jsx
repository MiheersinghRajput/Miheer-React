import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
const Flexdesignpractice2 = () => {
    return (
        <View style={{ flex: 1, backgroundColor: 'red', padding: 10 }}>
            <View style={{ flex: 2, backgroundColor: 'yellow', padding: 10 }}>
                <View style={{ flex: 1, backgroundColor: 'blue', padding: 10,flexDirection: 'row' }}>
                    <View style={{ flex: 1, backgroundColor: 'orange', padding: 10 }}>
                    </View>
                    <View style={{ flex: 1, backgroundColor: 'green', padding: 10 }}>
                    </View>
                    <View style={{ flex: 1, backgroundColor: 'white', padding: 10 }}>
                    </View>
                </View>
                <View style={{ flex: 1, backgroundColor: 'blue', padding: 10,flexDirection: 'row' }}>
                    <View style={{ flex: 1, backgroundColor: 'blue'}}>
                    </View>
                    <View style={{ flex: 1, backgroundColor: 'white'}}>
                    </View>
                    <View style={{ flex: 1, backgroundColor: 'red' }}>
                    </View>
                    <View style={{ flex: 1, backgroundColor: 'yellow' }}>
                    </View>
                </View>
                <View style={{ flex: 1, backgroundColor: 'green', padding: 10,flexDirection: 'row',gap:20 }}>
                     <View style={{ flex: 1, backgroundColor: 'pink' }}>
                    </View>
                    <View style={{ flex: 1, backgroundColor: 'red'  }}>
                    </View>
                    <View style={{ flex: 1, backgroundColor: 'yellow' }}>
                    </View>
                </View>
            </View>
            <View style={{ flex: 1, backgroundColor: 'red', padding: 10,flexDirection: 'row',gap:20 }}>
                <View style={{ flex: 1, backgroundColor: 'pink' }}>
                    </View>
                    <View style={{ flex: 1, backgroundColor: 'green' }}>
                    </View> </View>
            <View style={{ flex: 1, backgroundColor: 'brown', padding: 10 }}> </View>
        </View>
    )
}


export default Flexdesignpractice2;