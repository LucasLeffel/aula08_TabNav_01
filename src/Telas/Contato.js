import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function Contato() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Entre em Contato</Text>

        <View style={styles.card}>
          <Text style={styles.cardHeader}>Informações de Contato</Text>
          <Text style={styles.infoText}>Celular: (41) 99999-9999</Text>
          <Text style={styles.infoText}>Email: professor@email.com</Text>
          <Text style={styles.infoText}>LinkedIn: linkedin.com/in/professor</Text>
          <Text style={styles.infoText}>Instagram: @professor.dev</Text>
          <Text style={styles.infoText}>YouTube: youtube.com/@canaldev</Text>
          <Text style={styles.infoText}>Curitiba - PR</Text>
        </View>

        <Text style={styles.sectionTitle}>Enviar Mensagem</Text>

        <TextInput
          placeholder="Digite seu nome"
          placeholderTextColor="#8d96a7"
          style={styles.input}
        />

        <TextInput
          placeholder="Digite sua mensagem"
          placeholderTextColor="#8d96a7"
          style={[styles.input, styles.textArea]}
          multiline
          numberOfLines={5}
        />

        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Enviar</Text>
        </TouchableOpacity>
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
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#17233d',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#13306f',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  cardHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: '#17233d',
    marginBottom: 14,
  },
  infoText: {
    fontSize: 14,
    color: '#4a5572',
    marginBottom: 10,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#17233d',
    marginBottom: 14,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1e2740',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  textArea: {
    minHeight: 140,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#2f59fc',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#2f59fc',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
});
