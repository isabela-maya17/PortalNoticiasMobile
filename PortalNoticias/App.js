import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import Header from './src/components/Header';
import MainNews from './src/components/MainNews';
import NewsItem from './src/components/NewsItem';
import Footer from './src/components/Footer';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Header />
      <MainNews />

      <NewsItem
        title="Sustentabilidade em alta"
        summary="Empresas investem em soluções ecológicas."
        image="https://picsum.photos/200/200"
      />

      <NewsItem
        title="Avanços na Medicina"
        summary="Pesquisas prometem novos tratamentos."
        image="https://picsum.photos/201/200"
      />

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f2f2'
  }
});