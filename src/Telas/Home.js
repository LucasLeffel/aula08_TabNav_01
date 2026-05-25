import React from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Página Home</Text>
        <Text style={styles.subtitle}>Bem-vindo(a)</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>COMPONENTE</Text>
        <Text style={styles.component}>Tab Navigation</Text>
      </View>

      <View style={styles.footer}> 
        <Text style={styles.footerText}>Luiz Corcini • dd/mm/yyyy</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e7eef7',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    minHeight: 520,
    backgroundColor: '#f2f6fb',
    borderRadius: 32,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#17233d',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#17233d',
    textAlign: 'center',
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 16,
    color: '#4a5572',
    textAlign: 'center',
    marginBottom: 32,
  },
  divider: {
    width: 68,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#7a94e3',
    marginBottom: 38,
  },
  label: {
    fontSize: 12,
    color: '#5c6b8f',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  component: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2f59fc',
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: '#17233d',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  footerText: {
    color: '#eef3ff',
    fontSize: 14,
    fontWeight: '500',
  },
});
