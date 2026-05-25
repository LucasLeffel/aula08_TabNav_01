import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from 'react-native';

export default function Portfolio() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.avatar} />
          <Text style={styles.title}>Meu Portfólio</Text>
        </View>

        <Text style={styles.sectionTitle}>Acadêmicos</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Engenharia Eletrônica</Text>
          <Text style={styles.cardText}>- UTFPR (Graduação)</Text>
          <Text style={styles.cardText}>- 10/03/2000</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Administração de TI</Text>
          <Text style={styles.cardText}>- FAF Business School (Especialização)</Text>
          <Text style={styles.cardText}>- 30/04/2005</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Educação e Novas Tecnologias</Text>
          <Text style={styles.cardText}>- UNINTER (Mestrado)</Text>
          <Text style={styles.cardText}>- 11/06/2016</Text>
        </View>

        <Text style={styles.sectionTitle}>Projetos Web</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Landing Page Institucional</Text>
          <Text style={styles.cardText}>- Design responsivo e otimizado para conversão</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e7eef7',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#dbe8fd',
    marginBottom: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#17233d',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2041a5',
    marginBottom: 14,
    marginTop: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#13306f',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1b2336',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#4a5572',
    lineHeight: 22,
  },
});
