import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function NewsItem({ title, summary, image }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.summary}>{summary}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center'
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8
  },
  textContainer: {
    marginLeft: 10,
    flex: 1
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  summary: {
    fontSize: 13,
    marginTop: 4
  }
});