import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function MainNews() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://picsum.photos/600/300' }}
        style={styles.image}
      />
      <Text style={styles.title}>
        Tecnologia transforma o mercado
      </Text>
      <Text style={styles.summary}>
        Especialistas apontam novas oportunidades na era digital.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10
  },
  summary: {
    fontSize: 14,
    marginTop: 5
  }
});