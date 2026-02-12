import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>© 2026 Portal Jovem News</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 20,
    padding: 15,
    alignItems: 'center'
  },
  text: {
    fontSize: 12,
    color: '#777'
  }
});
