import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Platform,
  SafeAreaView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native'; // Importa useIsFocused

const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/recargas`;

const formatCurrency = (value) => {
  return `R$ ${parseFloat(value).toFixed(2).replace('.', ',')}`;
};

const formatDate = (dateString) => {
  const options = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' };
  return new Date(dateString).toLocaleDateString('pt-BR', options);
};

const RecargasScreen = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const isFocused = useIsFocused(); // Hook para saber se a tela está em foco

  const fetchRecargas = async () => {
    setIsLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        throw new Error('Token de autenticação não encontrado.');
      }

      const response = await fetch(API_URL, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Erro de rede: ' + response.statusText);
      }
      
      const json = await response.json();
      setData(json);
      setError(null);
    } catch (err) {
      console.error("Erro em fetchRecargas:", err.message);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Só roda o fetch se a tela estiver em foco
    if (isFocused) {
      fetchRecargas();
    }
  }, [isFocused]); // Recarrega sempre que o usuário voltar para esta aba

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardTextContainer}>
        {/* Assume que o backend agora manda o numero_cartao (conforme controller) */}
        <Text style={styles.cardTitle}>Cartão final {item.numero_cartao}</Text>
        <Text style={styles.cardValue}>{formatCurrency(item.valor)}</Text>
        <Text style={styles.cardSubtitle}>Data: {formatDate(item.data_recarga)}</Text>
      </View>
      <Text style={styles.statusText}>Aprovada</Text>
    </View>
  );

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#3F51B5" />
        <Text style={styles.loadingText}>Carregando recargas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Erro ao carregar dados: {error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>HISTÓRICO DE RECARGAS</Text>
      </View>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id_recarga.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#C5CAE9' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, fontSize: 16, color: '#3F51B5' },
  errorText: { fontSize: 16, color: '#D32F2F', textAlign: 'center', marginHorizontal: 20 },
  header: { backgroundColor: '#3F51B5', padding: 20, paddingTop: 40, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#303F9F' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 1.5 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 20, marginVertical: 8, marginHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  cardTextContainer: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '500', color: '#333' },
  cardValue: { fontSize: 18, fontWeight: 'bold', color: '#3F51B5', marginVertical: 4 },
  cardSubtitle: { fontSize: 14, color: '#666' },
  statusText: { fontSize: 14, fontWeight: 'bold', color: '#1B5E20' },
});

export default RecargasScreen;