import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, } from 'react-native';

const InstagramUI = () => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.logo}>Instagram</Text>
            </View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.storyContainer}>
                <View style={styles.story}>
                    <View style={styles.storyCircle}></View>
                    <Text>You</Text>
                </View>

                <View style={styles.story}>
                    <View style={styles.storyCircle}></View>
                    <Text>Dq Tipu</Text>
                </View>

                <View style={styles.story}>
                    <View style={styles.storyCircle}></View>
                    <Text>Miheer</Text>
                </View>

                <View style={styles.story}>
                    <View style={styles.storyCircle}></View>
                    <Text>ziyad</Text>
                </View>

                <View style={styles.story}>
                    <View style={styles.storyCircle}></View>
                    <Text>Ahefaz</Text>
                </View>
            </ScrollView>
            <View style={styles.post}>
                <Text style={styles.userName}>Dq Tipu</Text>
                <Image
                    source={{ uri: 'https://picsum.photos/400/300?1' }}
                    style={styles.postImage} />

                <View style={styles.actionRow}>
                    <Text>Like</Text>
                    <Text>Comment</Text>
                    <Text>Share</Text>
                </View>

                <Text style={styles.likes}>120 Likes</Text>
                <Text>Enjoying my vacation!</Text>
            </View>
            <View style={styles.post}>
                <Text style={styles.userName}>Miheer</Text>

                <Image
                    source={{ uri: 'https://picsum.photos/400/300?2' }}
                    style={styles.postImage} />

                <View style={styles.actionRow}>
                    <Text>Like</Text>
                    <Text>Comment</Text>
                    <Text>Share</Text>
                </View>

                <Text style={styles.likes}>85 Likes</Text>
                <Text>College memories ❤️</Text>
            </View>
            <View style={styles.post}>
                <Text style={styles.userName}>Ahefaz</Text>

                <Image
                    source={{ uri: 'https://picsum.photos/400/300?3' }}
                    style={styles.postImage} />

                <View style={styles.actionRow}>
                    <Text>Like</Text>
                    <Text>Comment</Text>
                    <Text>Share</Text>
                </View>

                <Text style={styles.likes}>240 Likes</Text>
                <Text>Weekend vibes 😎</Text>
            </View>
        </ScrollView>
    );
};

export default InstagramUI;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },

    header: {
        padding: 15,
        borderBottomWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
    },

    logo: {
        fontSize: 24,
        fontWeight: 'bold',
    },

    storyContainer: {
        paddingVertical: 10,
        paddingLeft: 10,
    },

    story: {
        alignItems: 'center',
        marginRight: 18,
    },

    storyCircle: {
        width: 65,
        height: 65,
        borderRadius: 35,
        backgroundColor: '#d3d3d3',
        marginBottom: 5,
    },

    post: {
        marginTop: 15,
        borderTopWidth: 1,
        borderColor: '#ddd',
        padding: 10,
    },

    userName: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 10,
    },

    postImage: {
        width: '100%',
        height: 250,
        borderRadius: 8,
    },

    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 10,
    },

    likes: {
        fontWeight: 'bold',
        marginBottom: 5,
    },
});