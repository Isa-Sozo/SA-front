import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

const CartoesScreen = () => {
  // No futuro, você fará o fetch para /cartoes aqui
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Meus Cartões</Text>
      {/* Aqui você pode adicionar uma FlatList para os cartões */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },
});

export default CartoesScreen;