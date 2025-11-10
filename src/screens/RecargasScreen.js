import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

const RecargasScreen = () => {
  // No futuro, você fará o fetch para /recargas aqui
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Histórico de Recargas</Text>
      {/* Aqui você pode adicionar uma FlatList para as recargas */}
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

export default RecargasScreen;